import { supabase } from "@/lib/supabase/client";
import { useState, createContext, useContext , ReactNode, useEffect} from "react";
import { Alert } from "react-native";

export interface User{
    id: string,
    name: string,
    email: string,
    username: string,
    profileImage?: string,
    onboardingCompleted?: boolean

}

interface AuthContextType{
    user: User | null,
    isLoading: boolean,
    signUp: (email: string, password: string) => Promise<void>,
    signIn: (email: string, password: string) => Promise<void>,
    updateUser: (userData: Partial<User>) => Promise<void>,
    signOut: () => Promise<void>;
}

const AuthContext = createContext<AuthContextType | undefined> (undefined)


export const AuthProvider = ({children} : {children: ReactNode}) => {
    const [user, setuser] = useState<User | null>(null)
    const [isLoading, setIsLoading] = useState(true);

   useEffect(() => {
        checkSession();

        const { data: listener } = supabase.auth.onAuthStateChange(
            async (event, session) => {
            console.log("AUTH EVENT:", event);

            if (event !== "SIGNED_IN" && event !== "INITIAL_SESSION") {
                return 
            }
                if (session?.user) {
                const profile = await fetchUserProfile(session.user.id);

                if (!profile) {
                    setuser(null);
                    setIsLoading(false);
                    return;
                }

                setuser(prev => {
                    if (
                    prev?.id === profile?.id &&
                    prev?.onboardingCompleted === profile?.onboardingCompleted
                    ) {
                    return prev;
                    }
                    return profile;
                });
                }
            
                // ✅ ONLY HERE
                setIsLoading(false);
            }
        );

        return () => {
            listener.subscription.unsubscribe();
        };
    }, []);

    const checkSession = async () => {
        setIsLoading(true);
        try {
            const {
                data: { session },
            } = await supabase.auth.getSession();

            if(!session){
                setuser(null)
            }
        } catch (error) {
            console.error("Error checking session:", error);
            setuser(null);
        } 
    };
    
    const signOut = async()=> {
        await supabase.auth.signOut()
        setuser(null)
    }

    const signIn = async(email: string , password: string) => {
        const {data,error} = await supabase.auth.signInWithPassword({
            email,
            password
        })

        if(error){
            throw error
        }

    }

    const fetchUserProfile = async(userId: string) : Promise<User | null> => {
        try {
            const {data , error} = await supabase
            .from('profiles')
            .select('*')
            .eq('id',userId)
            .maybeSingle()

            if(error){
                console.error('Error fetching the profile: ' , error);
                return null
            }

            if (!data) {
                console.log("User exists in session but not in DB → cleaning up");

                await supabase.auth.signOut(); // ✅ clear broken session
                setuser(null);

                return null;
            }

            const {data: authData} = await supabase.auth.getUser()

            if(!authData){
                console.error('No auth user found');
                return null
            }

            return {
                id: data.id,
                name: data.name,
                username: data.username,
                email: authData.user.email || '',
                profileImage: data.profile_image_url,
                onboardingCompleted: data.onboarding_completed
            }
        } catch (error) {
            Alert.alert('Error',"Failed to fetch the user profile")
            console.error((error));
            return null
        }
    }
    const signUp = async(email: string , password: string) => {
        const {data , error} = await supabase.auth.signUp({
            email,
            password
        })

        if(error) throw error

        
    }

    const updateUser = async(userData: Partial<User>) => {
        if(!user) return

        try {
            const updateData : any= {}

            if(userData.name !== undefined) updateData.name = userData.name
            if(userData.username !== undefined) updateData.username = userData.username
            if(userData.profileImage !== undefined) updateData.profile_image_url = userData.profileImage
            if(userData.onboardingCompleted !== undefined) updateData.onboarding_completed = userData.onboardingCompleted

            const {error} = await supabase.from('profiles').update(updateData).eq('id', user.id)

            if(error) throw error

            // ✅ SAFE STATE UPDATE (NO LOOP)
            setuser((prev) => {
                if (!prev) return prev;

                // prevent unnecessary updates (IMPORTANT)
                const isSame =
                    prev.name === userData.name &&
                    prev.username === userData.username &&
                    prev.profileImage === userData.profileImage &&
                    prev.onboardingCompleted === userData.onboardingCompleted;

                if (isSame) return prev;

                return {
                    ...prev,
                    ...userData,
                };
            });
        } catch (error) {
         console.error("Error updating the user : ", error);
         throw error
            
        }
    }
    return <AuthContext.Provider value={{user, signUp , signIn, signOut , updateUser , isLoading}}>
        {children}
    </AuthContext.Provider>
}


export const useAuth = () => {
    const context = useContext(AuthContext)

    if(context === undefined){
        throw new Error('must be inside provider')
    }

    return context
}
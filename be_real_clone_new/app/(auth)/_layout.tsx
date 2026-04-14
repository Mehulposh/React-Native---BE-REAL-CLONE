import { Redirect, Stack } from "expo-router";
import {Ionicons} from '@expo/vector-icons'
import { useAuth } from "@/context/AtuhContext";

export default function AuthLayout() {
  const {user , isLoading} = useAuth()

  if(isLoading) return null

  //not logged in -> stay in auth
  if(!user){
    return(
      <Stack screenOptions={{
        headerShown: false
      }}>
        <Stack.Screen name="login"  options={{title: 'Login'}}/>
        <Stack.Screen name="signup"  options={{title: 'Signup'}}/>
      </Stack>
    );

  }

  //logged in but not onboared
  if(!user.onboardingCompleted){
    return <Redirect href='/(auth)/onBoarding'/>
  }

  //fully ready
  return <Redirect href='/(tabs)' />
}

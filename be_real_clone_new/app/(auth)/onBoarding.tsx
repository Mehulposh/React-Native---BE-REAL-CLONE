import { useAuth } from "@/context/AtuhContext";
import { useRouter } from "expo-router";
import { useState } from "react";
import { View , Text, TextInput, TouchableOpacity , StyleSheet, Alert, ActivityIndicator , Image} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import * as ImagePicker from 'expo-image-picker'
import { supabase } from "@/lib/supabase/client";
import { uploadProfileImage } from "@/lib/supabase/storage";


function SignupScreen(){
  const [name, setName] = useState('')
  const [username, setUsername] = useState('')
  const [isLoading, setIsLoading] = useState(false)
  const [profileImage, setProfileImage] = useState<string | null>()
  const {user, updateUser} = useAuth()
  
  
  const hanldeComplete = async () => {
    if(!name || !username){
      Alert.alert('Error', "Please fill in all the fields")
      return
    }

    if(username.length < 3){
      Alert.alert('Error', "Username must be at least 3 characters")
      return
    }

    setIsLoading(true)
    try {
      if(!user){
        throw new Error('User not authenticated')
      }
        //check if the username exists
      const {data: existingUser} = await supabase
      .from('profiles')
      .select('id')
      .eq('username', username)
      .neq('id', user.id)
      .maybeSingle()

      if(existingUser){
        Alert.alert(
        'Error', 
        'This username is already taken. Please choose another name')

        setIsLoading(false)
        return
      }

      //Upload profile image
      let profileImageUrl: string | undefined
      if(profileImage){
        try{
           profileImageUrl =  await uploadProfileImage(user.id , profileImage)
        }catch(error){
            console.error('Error uploading the profile image:' , error);
            
            Alert.alert(
                'Warning', 
                'Failed to upload the profile image . Continue without the image'
            )
        }
      }

      //Update profile
      await updateUser({
        name,
        username,
        profileImage: profileImageUrl,
        onboardingCompleted: true
      })

      console.log("USER BEFORE NAV:", user);
      
    } catch (error) {      
        Alert.alert(
            'Error', 
            'Failed to complete the onbaording . Please try again')
        console.error('FULL ERROR:', error);
    }finally{
      setIsLoading(false)
    }
  }

  const pickImage = async () => {
    const {status} = await ImagePicker.requestMediaLibraryPermissionsAsync()

    if(status !== 'granted'){
        Alert.alert(
            'Permission needed',
            'We need camera roll permission to select profile image'
        )

        return
    }

    const result = await ImagePicker.launchImageLibraryAsync({
        mediaTypes: ['images'],
        allowsEditing: true,
        aspect: [1,1],
        quality: 0.8
    })

    if(!result.canceled && result.assets[0]){
        setProfileImage(result.assets[0].uri)
    }
  }

  const takePhoto = async ( )=> {
    const {status} = await ImagePicker.requestCameraPermissionsAsync()

    if(status !== 'granted'){
        Alert.alert(
            'Permission needed',
            'We need camera permission to take a photo'
        )

        return
    }

    const result = await ImagePicker.launchCameraAsync({
        allowsEditing: true,
        aspect: [1,1],
        quality: 0.8
    })

    if(!result.canceled && result.assets[0]){
        setProfileImage(result.assets[0].uri)
    }
  }

  const showImagePicker= () => {
    Alert.alert(
        'Select Profile Image', 'Choose an option', [
            {text: 'Camera', onPress: takePhoto},
            {text: 'Gallery', onPress: pickImage},
            {text: 'Cancel', style: 'cancel'}
        ]
    )
  }
  return (
        <SafeAreaView edges={['top','bottom']} style={styles.container}>
        <View style={styles.content}>
           <View style={styles.header}>
                <Text style={styles.title}>
                    Complete Your Profile
                </Text>
                <Text style={styles.subtitle}>
                    Add your information to get started
                </Text>
           </View>
            <View style={styles.form}>
                <TouchableOpacity style={styles.imageContainer} onPress={showImagePicker}>
                    {profileImage? (
                        <Image 
                            source={{uri: profileImage}}
                            style={styles.profileImage}    
                        />
                    ) : (
                        <View style={styles.placeholderImage}>
                            <Text style={styles.placeholderText}>+</Text>
                        </View>
                    )
                    }
                    <View style={styles.editBadge}>
                        <Text style={styles.editText}>Edit</Text>
                    </View>
                </TouchableOpacity>

                <TextInput 
                    style={styles.input} 
                    placeholder="Full Name" 
                    placeholderTextColor={'#999'}
                    autoCapitalize="words"
                    onChangeText={setName}
                    value={name}
                />
                <TextInput 
                    style={styles.input} 
                    placeholder="UserName"
                    placeholderTextColor={'#999'} 
                    autoComplete="username" 
                     
                    autoCapitalize="none"
                    onChangeText={setUsername}
                    value={username}
                />

                <TouchableOpacity style={styles.button} onPress={hanldeComplete}>
                    {isLoading ? (
                            <ActivityIndicator size={24} color={'#fff'}/>
                        ) : (
                            <Text style={styles.buttonText}>
                               Complete Setup
                            </Text>
                        )
                    }
                </TouchableOpacity>
            </View>
                
        </View>
        </SafeAreaView>
    )
}


export default SignupScreen


const styles = StyleSheet.create({
  container: {
      flex: 1,    
      
  },
  header: {
    marginBottom: 30
  },
  profileImage: {
    width: 120,
    height: 120,
    borderRadius: 60,
    backgroundColor: '#f5f5f5',
    
  },
  placeholderImage: {
    position: 'relative',
    width: 120,
    height: 120,
    backgroundColor: '#f5f5f5',
    borderRadius: 60,
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 2,
    borderColor: '#e0e0e0',
    borderStyle: 'dashed'
  },
  imageContainer: {
    marginBottom: 32,
    position: 'relative'
  },
  placeholderText: {
    fontSize: 48,
    color: '#999'
  },
  editBadge: {
    position: 'absolute',
    bottom: 0,
    right: 0,
    backgroundColor: '#000',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 16
  },
  editText: {
     color: '#fff',
     fontSize: 12,
     fontWeight: '600'
  },
  content: {
    flex: 1,
    justifyContent: 'center',
    padding: 24
  },
  title: {
    fontSize: 30,
    fontWeight: 'bold',
    marginBottom: 8
  },
  subtitle: {
    fontSize: 16,
    color: '#666',
    marginBottom: 32
  },
  form: {
    width: '100%',
    alignItems: 'center'
  },
  input: {
    backgroundColor: '#f5f5f5',
    borderRadius: 12,
    fontSize: 16,
    padding: 16,
    marginBottom: 16,
    borderWidth: 1,
    borderColor: '#E0E0E0',
    width: '100%'
  },
  button: {
    backgroundColor: '#000',
    borderRadius: 12,
    padding: 16,
    alignItems: 'center',
    width: '100%'
  },
  buttonText:{
    color: '#fff',
    fontSize: 16,
    fontWeight: '600'
  },
  link_btn: {
    marginTop: 24,
    alignItems: 'center'
  },
 link_btnText: {
    color: '#666',
    fontSize: 14
 },
 signup: {
    fontWeight: '600',
    color: '#000'
 }
})
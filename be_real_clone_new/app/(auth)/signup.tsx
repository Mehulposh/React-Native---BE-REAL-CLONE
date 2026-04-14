import { useAuth } from "@/context/AtuhContext";
import { useRouter } from "expo-router";
import {  useState } from "react";
import { View , Text, TextInput, TouchableOpacity , StyleSheet, Alert, ActivityIndicator} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

function SignupScreen(){
  const[email,setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [isLoading, setIsLoading] = useState(false)
  const{signUp} = useAuth()
  const router = useRouter()
  
  const handleSignUp = async() => {
    if(!email || !password){
      Alert.alert('Error', "Please fill in all the fields")
      return
    }

    if(password.length < 3){
      Alert.alert('Error', "Password must be at least 3 characters")
      return
    }

    setIsLoading(true)
    try {
      await signUp(email,password)
     
    } catch (error) {
      Alert.alert('Error', 'Failed to signup . Please try again')
      console.error('Failed to signup :', error);
      
    }finally{
      setIsLoading(false)
    }
  }


  return (
      <SafeAreaView edges={['top','bottom']} style={styles.container}>
        <View style={styles.content}>
            <Text style={styles.title}>
                Create Account      
            </Text>
            <Text style={styles.subtitle}>
                Sign Up to Get Started
            </Text>
            <View style={styles.form}>
                <TextInput 
                  style={styles.input} 
                  placeholder="Email" 
                  placeholderTextColor={'#999'}
                  keyboardType="email-address" 
                  autoComplete="email"
                  onChangeText={setEmail}
                  value={email}
                />
                <TextInput 
                  style={styles.input} 
                  placeholder="Password"
                  placeholderTextColor={'#999'} 
                  autoComplete="password" 
                  secureTextEntry 
                  autoCapitalize="none"
                  onChangeText={setPassword}
                  value={password}
                />

                <TouchableOpacity style={styles.button} onPress={handleSignUp}>
                    {isLoading ? (
                      <ActivityIndicator size={24} color={'#fff'}/>
                      ) : (
                      <Text style={styles.buttonText}>
                        Sign up
                      </Text>
                      )
                    }
                </TouchableOpacity>

                <TouchableOpacity style={styles.link_btn} onPress={()=> router.push('/(auth)/login')}>
                    <Text style={styles.link_btnText}>
                        Already have an account ? <Text style={styles.signup}>Sign In</Text>
                    </Text>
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

  content: {
    flex: 1,
    justifyContent: 'center',
    padding: 24
  },
  title: {
    fontSize: 32,
    fontWeight: 'bold',
    marginBottom: 8
  },
  subtitle: {
    fontSize: 16,
    color: '#666',
    marginBottom: 32
  },
  form: {
    width: '100%'
  },
  input: {
    backgroundColor: '#f5f5f5',
    borderRadius: 12,
    fontSize: 16,
    padding: 16,
    marginBottom: 16,
    borderWidth: 1,
    borderColor: '#E0E0E0'
  },
  button: {
    backgroundColor: '#000',
    borderRadius: 12,
    padding: 16,
    alignItems: 'center'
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
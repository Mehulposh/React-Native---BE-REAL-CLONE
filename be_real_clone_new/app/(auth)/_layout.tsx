import { Stack } from "expo-router";
import {Ionicons} from '@expo/vector-icons'

export default function AuthLayout() {
  return(
    <Stack screenOptions={{
      headerShown: false
    }}>
      <Stack.Screen name="login"  options={{title: 'Login'}}/>
      <Stack.Screen name="signup"  options={{title: 'Signup'}}/>
    </Stack>
  );
}

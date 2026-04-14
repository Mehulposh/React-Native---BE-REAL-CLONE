import { AuthProvider } from "@/context/AtuhContext";
import { Stack } from "expo-router";

export default function RootLayout() {

  return(
    <AuthProvider>
      <Stack screenOptions={{
        headerShown:false
      }}>
        <Stack.Screen name="(tabs)"  />
        <Stack.Screen name="(auth)"  />
      </Stack>
    </AuthProvider>
  );
}

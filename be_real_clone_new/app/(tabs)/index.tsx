import { useAuth } from "@/context/AtuhContext";
import { Link } from "expo-router";
import { Text, View , StyleSheet, TouchableOpacity} from "react-native";

export default function Index() {
  const {signOut} = useAuth()
  return (
    <View
      style={styles.container}
    >
      <Text style={styles.test}>Edit  to edit this screen.</Text>
      <TouchableOpacity onPress={signOut} style={styles.button}>
        <Text>
          SignOut
        </Text>
      </TouchableOpacity>
      <Link href={'/about'}>Go to the about Page</Link>
    </View>
  );
}


const styles = StyleSheet.create({
  container: {
      flex: 1,
      justifyContent: "center",
      alignItems: "center",
     
  },
  button: {
    backgroundColor: '#000',
    borderRadius: 12,
    padding: 16,
    alignItems: 'center'
  },
  test: {
    color: "red",
  }
})
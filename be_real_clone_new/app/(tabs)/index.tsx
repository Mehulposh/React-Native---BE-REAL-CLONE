import { Link } from "expo-router";
import { Text, View , StyleSheet} from "react-native";

export default function Index() {

  return (
    <View
      style={styles.container}
    >
      <Text style={styles.test}>Edit  to edit this screen.</Text>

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

  test: {
    color: "red",
  }
})
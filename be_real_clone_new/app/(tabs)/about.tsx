import { Text, View , StyleSheet} from "react-native";
import {Image} from 'expo-image'
export default function About() {
  return (
    <View
      style={styles.container}
    >
      <Text style={styles.test}>This is the about page </Text>
      <Image 
        source={{
            uri: "https://thumbs.dreamstime.com/b/angry-lion-roaring-against-stormy-sky-32089422.jpg"
        }}
        style= {styles.image}
      />
    </View>
  );
}


const styles = StyleSheet.create({
  container: {
      flex: 1,
      justifyContent: "center",
      alignItems: "center",
      
  },
  image: {
    height: 400,
    width: 400
  },
  test: {
    color: "red",
  }
})
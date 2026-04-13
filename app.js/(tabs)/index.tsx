import { StyleSheet, Text, View } from 'react-native';

export default function HomeScreen() {
  return (
    <View style={styles.container}>
    <Text style={styles.text}>Tristan Jacob Robin, 2nd year, 2A</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: 'black', 
    alignItems: 'center',
    justifyContent: 'center',
  },
  text: {
    color: '#FFFFFF', // White font color
    fontSize: 30,     // Font size 30
    fontWeight: 'bold',
  },
});
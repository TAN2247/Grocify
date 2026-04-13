import { StyleSheet, Text, View } from 'react-native';

export default function HomeScreen() {
  return (
    <View style={styles.container}>
      {/* CHANGE THIS TEXT TO YOUR DETAILS */}
      <Text style={styles.text}>Tristan Jacob Robin, 2, 2A</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#000000', // Black background
    alignItems: 'center',
    justifyContent: 'center',
  },
  text: {
    color: '#FFFFFF', // White font color
    fontSize: 30,     // Font size 30
    fontWeight: 'bold',
  },
});
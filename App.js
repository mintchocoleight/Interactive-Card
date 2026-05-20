import { useState } from 'react';
import { View, Text, TextInput, Image, StyleSheet } from 'react-native';

export default function App() {
  const [name, setName] = useState('');

  return (
    <View style={styles.screen}>

      <Image
        source={require('./assets/images/profile-card-pic.jpg')}
        style={styles.photo}
      />

      <TextInput
        placeholder="Type your name..."
        value={name}
        onChangeText={setName}
        style={styles.input}
      />

      <Text style={styles.name}>
        Hello, {name}!
      </Text>

    </View>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#eee'
  },

  photo: {
    width: 120,
    height: 120,
    borderRadius: 60,
    marginBottom: 20
  },

  input: {
    height: 40,
    width: 200,
    borderWidth: 1,
    padding: 10,
    marginBottom: 20,
    backgroundColor: '#fff'
  },

  name: {
    fontSize: 20,
    fontWeight: 'bold'
  }
});
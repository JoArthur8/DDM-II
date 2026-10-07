import { StatusBar } from 'expo-status-bar';
import { StyleSheet, Text, View, ScrollView, TextInput, Button, Image } from 'react-native';

export default function App() {
  return (
    <View style={styles.container}>
      <ScrollView style={styles.scrstyle}>
        <Text>
        Posters:
        </Text>
        <Image 
          source={require('./assets/THERMAUTOMATA.png')} 
          style={styles.imagemLocal} 
        />
      </ScrollView>

      <Text>AAAAAAAAAAAAA!</Text>
      <TextInput placeholder="teste"></TextInput>
      <Button onPress={""} title="butão"/>
      <StatusBar style="auto" />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    maxHeight: 500,
    
    flex: 1,
    backgroundColor: '#5a5959',
    alignItems: 'center',
    justifyContent: 'center',
  },
  scrstyle: {
    
    backgroundColor: '#1a1919',
  },
  imagemLocal: {
    backgroundColor: '#1a1919',
    maxHeight: 400,
    maxWidth: 300,
  }
});

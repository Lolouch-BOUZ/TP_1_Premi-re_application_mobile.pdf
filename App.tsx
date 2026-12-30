import { StyleSheet,View,Text,Pressable,Alert} from 'react-native';

export default function App() {
  return (
    <View style={styles.container}>
      <Text style={styles.textePage}>Bonjour Campus !</Text>
      <Text style={styles.textePage}> IAIL S5 - Developpement mobile </Text>
      <Pressable style={styles.bouton} onPress={()=> Alert.alert('Bienvenue','Votre premiere application IAIL S5 fonctionne !')}>
        <Text style={styles.texteBouton}>Bienvenue</Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#ffffff',
    alignItems: 'center',
    justifyContent: 'center',
  },
  bouton: {
    marginTop: 24,
    backgroundColor: '#003796',
    paddingVertical: 13,
    paddingHorizontal: 28,
    borderRadius: 9,
  },
  texteBouton: {
    color: '#FFFFFF',
    fontWeight: 'bold',
    textAlign: 'center',
  },
  textePage:{
    fontWeight:'bold',
  }
});

import { StatusBar } from 'expo-status-bar';
import { StyleSheet, Text, View } from 'react-native';
import CartaoSanguineo from './components/tipo.js'

export default function App() {
  return (
    <View style={styles.container}>
        <CartaoSanguineo tipo={'A'} celebridades={'Britney Spears'}/>
        <CartaoSanguineo tipo={'B'} celebridades={'Leonardo DiCaprio'}/>
        <CartaoSanguineo tipo={'AB'} celebridades={'Marilyn Monroe'}/>
        <CartaoSanguineo tipo={'O'} celebridades={'Elvis Presley'}/>
        {/* adicionar imagens */}
      <StatusBar style="auto" />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    alignItems: 'center',
    justifyContent: 'center',
  },
});

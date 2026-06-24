import { Modal, View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { useState } from 'react';

export default function CartaoSanguineo({ tipo, celebridades }) {
  const [modalVisivel, setModalVisivel] = useState(false);

  return (
    <View>
      {/* Card clicável */}
      <TouchableOpacity onPress={() => setModalVisivel(true)}>
        <Text>{tipo}</Text>
      </TouchableOpacity>

      {/* Pop-up */}
      <Modal
  visible={modalVisivel}
  transparent={true}
  animationType="fade"
  onRequestClose={() => setModalVisivel(false)}
>
  {/* Fundo escuro - fecha ao clicar fora */}
  <TouchableOpacity 
    style={styles.overlay} 
    onPress={() => setModalVisivel(false)}
    activeOpacity={1}
  >
    {/* Impede que clique no popup feche o modal */}
    <TouchableOpacity activeOpacity={1} onPress={() => {}}>
      <View style={styles.popup}>
        <Text style={styles.titulo}>Tipo {tipo}</Text>
        <Text style={styles.subtitulo}>Celebridades:</Text>
        <Text>{celebridades}</Text>

        <TouchableOpacity onPress={() => setModalVisivel(false)}>
          <Text style={styles.fechar}>Fechar</Text>
        </TouchableOpacity>
      </View>
    </TouchableOpacity>
  </TouchableOpacity>
</Modal>
    </View>
  );
}

const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.5)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  popup: {
    backgroundColor: '#fff',
    borderRadius: 12,
    padding: 24,
    width: 300,
    gap: 8,
  },
  titulo: {
    fontSize: 22,
    fontWeight: 'bold',
  },
  subtitulo: {
    fontSize: 16,
    fontWeight: 'bold',
  },
  fechar: {
    color: 'red',
    marginTop: 12,
    textAlign: 'center',
  },
});
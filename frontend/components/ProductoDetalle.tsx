import React from 'react';
import { View, Text, Image, Button, Alert, StyleSheet } from 'react-native';
import axios from 'axios';

export default function ProductoDetalle({ item, navigation, onDeleted }: any) {
  const eliminar = async () => {
    try {
      await axios.delete(`http://localhost:3000/items/${item.id}`);
      if (onDeleted) onDeleted();
      navigation.goBack();
    } catch (error) {
      Alert.alert('Error', 'No se pudo eliminar el item');
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Detalle</Text>
      <Text style={styles.label}>{item.nombre}</Text>
      <Text style={styles.label}>{item.precio}</Text>
      <Text style={styles.description}>{item.descripcion}</Text>
      {item.url ? <Image source={{ uri: item.url }} style={styles.image} /> : null}
      <View style={styles.button}>
        <Button title="Eliminar" onPress={eliminar} />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 16,
    alignItems: 'center'
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    marginBottom: 12
  },
  label: {
    fontSize: 18,
    marginBottom: 6
  },
  description: {
    fontSize: 16,
    marginBottom: 12,
    textAlign: 'center'
  },
  image: {
    width: 220,
    height: 220,
    marginBottom: 12
  },
  button: {
    width: '60%',
    marginTop: 8
  }
});

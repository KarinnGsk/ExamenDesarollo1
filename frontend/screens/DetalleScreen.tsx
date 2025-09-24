import React from 'react';
import { View, Text, Image, Button } from 'react-native';
import axios from 'axios';

export default function DetalleScreen({ route, navigation }: any) {
  const { item } = route.params;
  const eliminar = async () => {
    await axios.delete(`http://localhost:3000/items/${item.id}`);
    navigation.goBack();
  };

  return (
    <View>
      <Text>{item.nombre}</Text>
      <Text>{item.descripcion}</Text>
      <Text>{item.precio}</Text>
      <Image source={{ uri: item.url }} style={{ width: 200, height: 200 }} />
      <Button title="Eliminar" onPress={eliminar} />
    </View>
  );
}

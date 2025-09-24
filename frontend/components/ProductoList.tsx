import React from 'react';
import { View, Text, Button, FlatList } from 'react-native';
import axios from 'axios';

export default function ProductoList({ data, onView, onDeleted }: any) {
  const eliminar = async (id: number) => {
    await axios.delete(`http://localhost:3000/items/${id}`);
    onDeleted();
  };

  return (
    <FlatList
      data={data}
      keyExtractor={(item) => item.id.toString()}
      renderItem={({ item }) => (
        <View style={{ flexDirection: 'row', justifyContent: 'space-between' }}>
          <Text>{item.nombre}</Text>
          <Text>{item.precio}</Text>
          <Button title="Ver" onPress={() => onView(item)} />
          <Button title="Eliminar" onPress={() => eliminar(item.id)} />
        </View>
      )}
    />
  );
}

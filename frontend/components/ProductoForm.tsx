import React, { useState } from 'react';
import { View, TextInput, Button, Image } from 'react-native';
import * as ImagePicker from 'expo-image-picker';
import axios from 'axios';

export default function ProductoForm({ onAdded }: any) {
  const [nombre, setNombre] = useState('');
  const [descripcion, setDescripcion] = useState('');
  const [precio, setPrecio] = useState('');
  const [estado, setEstado] = useState('');
  const [categoria, setCategoria] = useState('');
  const [url, setUrl] = useState('');

  const pickImage = async () => {
    const result = await ImagePicker.launchImageLibraryAsync();
    if (!result.canceled) setUrl(result.assets[0].uri);
  };

  const save = async () => {
    await axios.post('http://localhost:3000/productos', { nombre, descripcion, precio, estado, categoria, url });
    setNombre(''); setDescripcion(''); setPrecio(''); setEstado(''); setCategoria(''); setUrl('');
    onAdded();
  };

  return (
    <View>
      <TextInput placeholder="Nombre" value={nombre} onChangeText={setNombre} />
      <TextInput placeholder="Descripcion" value={descripcion} onChangeText={setDescripcion} />
      <TextInput placeholder="Estado" value={estado} onChangeText={setEstado} />
      <TextInput placeholder="Categoria" value={categoria} onChangeText={setCategoria} />
      <TextInput placeholder="Precio" value={precio} onChangeText={setPrecio} keyboardType="numeric" />
      <Button title="Fotografía Item" onPress={pickImage} />
      {url ? <Image source={{ uri: url }} style={{ width: 100, height: 100 }} /> : null}
      <Button title="Guardar" onPress={save} />
    </View>
  );
}

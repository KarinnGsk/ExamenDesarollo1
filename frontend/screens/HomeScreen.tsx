import React, { useEffect, useState } from 'react';
import { View } from 'react-native';
import axios from 'axios';
import ProductoForm from '../components/ProductoForm';
import ProductoList from '../components/ProductoList';

// Definimos la interfaz para Producto
export interface Producto {
  id: number;
  nombre: string;
  precio: number;
  descripcion?: string;
}

export default function HomeScreen({ navigation }: any) {
  const [productos, setProductos] = useState<Producto[]>([]);

  const fetchProductos = async () => {
    try {
      const res = await axios.get<Producto[]>('http://localhost:3000/productos');
      setProductos(res.data);
    } catch (err) {
      console.error('Error al obtener productos:', err);
    }
  };

  useEffect(() => {
    fetchProductos();
  }, []);

  const handleView = (item: Producto) => {
    navigation.navigate('Detalle', { item });
  };

  return (
    <View style={{ flex: 1 }}>
      <ProductoForm onAdded={fetchProductos} />
      <ProductoList
        data={productos}
        onView={handleView}
        onDeleted={fetchProductos}
      />
    </View>
  );
}


import React, { useState, useEffect } from 'react';
import { View, Text, TextInput, Button, FlatList, StyleSheet, Alert, TouchableOpacity, ScrollView } from 'react-native';

const ProductsCrud = () => {
  const [products, setProducts] = useState([]);
  const [name, setName] = useState('');
  const [price, setPrice] = useState('');
  const [description, setDescription] = useState('');
  const [editingId, setEditingId] = useState(null);


  const API_URL = 'http://192.168.1.5:3000/products';

  useEffect(() => {
    loadProducts();
  }, []);

  const loadProducts = async () => {
    try {
      const response = await fetch(API_URL);
      const data = await response.json();
      setProducts(data);
    } catch (error) {
      Alert.alert('Erro', 'Não foi possível carregar os produtos');
      console.error(error);
    }
  };

  const saveProduct = async () => {
    if (!name || !price) {
      Alert.alert('Erro', 'Preencha nome e preço');
      return;
    }

    const productData = {
      name,
      price: parseFloat(price),
      description,
    };

    try {
      if (editingId) {
        await fetch(`${API_URL}/${editingId}`, {
          method: 'PUT',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify(productData),
        });
        Alert.alert('Sucesso', 'Produto atualizado!');
      } else {
        await fetch(API_URL, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify(productData),
        });
        Alert.alert('Sucesso', 'Produto criado!');
      }

      clearForm();
      loadProducts();
    } catch (error) {
      Alert.alert('Erro', 'Não foi possível salvar o produto');
      console.error(error);
    }
  };

  const deleteProduct = async (id) => {
    try {
      await fetch(`${API_URL}/${id}`, {
        method: 'DELETE',
      });
      Alert.alert('Sucesso', 'Produto excluído!');
      loadProducts();
    } catch (error) {
      Alert.alert('Erro', 'Não foi possível excluir o produto');
      console.error(error);
    }
  };

  const editProduct = (product) => {
    setName(product.name);
    setPrice(product.price.toString());
    setDescription(product.description);
    setEditingId(product.id);
  };

  const clearForm = () => {
    setName('');
    setPrice('');
    setDescription('');
    setEditingId(null);
  };

  const renderProductItem = ({ item }) => (
    <View style={styles.productItem}>
      <View style={styles.productInfo}>
        <Text style={styles.productName}>{item.name}</Text>
        <Text style={styles.productPrice}>R$ {item.price}</Text>
        <Text style={styles.productDescription}>{item.description}</Text>
      </View>
      <View style={styles.productActions}>
        <TouchableOpacity onPress={() => editProduct(item)} style={styles.editButton}>
          <Text style={styles.buttonText}>Editar</Text>
        </TouchableOpacity>
        <TouchableOpacity onPress={() => deleteProduct(item.id)} style={styles.deleteButton}>
          <Text style={styles.buttonText}>Excluir</Text>
        </TouchableOpacity>
      </View>
    </View>
  );

  return (
    <View style={styles.container}>
      <Text style={styles.title}>CRUD de Produtos (FETCH)</Text>
      
      <ScrollView style={styles.form}>
        <TextInput
          style={styles.input}
          placeholder="Nome do produto"
          value={name}
          onChangeText={setName}
        />
        
        <TextInput
          style={styles.input}
          placeholder="Preço"
          value={price}
          onChangeText={setPrice}
          keyboardType="numeric"
        />
        
        <TextInput
          style={[styles.input, styles.textArea]}
          placeholder="Descrição"
          value={description}
          onChangeText={setDescription}
          multiline
          numberOfLines={3}
        />
        
        <View style={styles.buttonGroup}>
          <Button title={editingId ? "Atualizar" : "Salvar"} onPress={saveProduct} color="#007AFF" />
          {editingId && <Button title="Cancelar" onPress={clearForm} color="#FF3B30" />}
        </View>
      </ScrollView>

      <FlatList
        data={products}
        keyExtractor={(item) => item.id.toString()}
        renderItem={renderProductItem}
        style={styles.list}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    backgroundColor: '#f5f5f5',
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 20,
    textAlign: 'center',
    color: '#333',
  },
  form: {
    marginBottom: 20,
  },
  input: {
    height: 50,
    borderWidth: 1,
    borderColor: '#ddd',
    borderRadius: 8,
    paddingHorizontal: 15,
    marginBottom: 15,
    backgroundColor: '#fff',
    fontSize: 16,
  },
  textArea: {
    height: 100,
    textAlignVertical: 'top',
    paddingTop: 15,
  },
  buttonGroup: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    marginBottom: 20,
  },
  list: {
    flex: 1,
  },
  productItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 15,
    borderBottomWidth: 1,
    borderBottomColor: '#ddd',
    backgroundColor: '#fff',
    marginBottom: 10,
    borderRadius: 8,
  },
  productInfo: {
    flex: 1,
  },
  productName: {
    fontWeight: 'bold',
    fontSize: 16,
    color: '#333',
  },
  productPrice: {
    fontSize: 14,
    color: '#666',
  },
  productDescription: {
    fontSize: 12,
    color: '#999',
  },
  productActions: {
    flexDirection: 'row',
  },
  editButton: {
    backgroundColor: '#007AFF',
    padding: 8,
    borderRadius: 4,
    marginRight: 5,
  },
  deleteButton: {
    backgroundColor: '#FF3B30',
    padding: 8,
    borderRadius: 4,
  },
  buttonText: {
    color: '#fff',
    fontSize: 12,
  },
});

export default ProductsCrud;
import React, { useState, useEffect } from 'react';
import { View, Text, TextInput, Button, FlatList, StyleSheet, Alert, TouchableOpacity, ScrollView } from 'react-native';
import axios from 'axios';

const UsersCrud = () => {
  const [users, setUsers] = useState([]);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [editingId, setEditingId] = useState(null);


  const API_URL = 'http://192.168.1.5:3000/users';

  useEffect(() => {
    loadUsers();
  }, []);

  const loadUsers = async () => {
    try {
      const response = await axios.get(API_URL);
      setUsers(response.data);
    } catch (error) {
      Alert.alert('Erro', 'Não foi possível carregar os usuários');
      console.error(error);
    }
  };

  const saveUser = async () => {
    if (!name || !email) {
      Alert.alert('Erro', 'Preencha nome e email');
      return;
    }

    const userData = {
      name,
      email,
      phone,
    };

    try {
      if (editingId) {
        await axios.put(`${API_URL}/${editingId}`, userData);
        Alert.alert('Sucesso', 'Usuário atualizado!');
      } else {
        await axios.post(API_URL, userData);
        Alert.alert('Sucesso', 'Usuário criado!');
      }

      clearForm();
      loadUsers();
    } catch (error) {
      Alert.alert('Erro', 'Não foi possível salvar o usuário');
      console.error(error);
    }
  };

  const deleteUser = async (id) => {
    try {
      await axios.delete(`${API_URL}/${id}`);
      Alert.alert('Sucesso', 'Usuário excluído!');
      loadUsers();
    } catch (error) {
      Alert.alert('Erro', 'Não foi possível excluir o usuário');
      console.error(error);
    }
  };

  const editUser = (user) => {
    setName(user.name);
    setEmail(user.email);
    setPhone(user.phone);
    setEditingId(user.id);
  };

  const clearForm = () => {
    setName('');
    setEmail('');
    setPhone('');
    setEditingId(null);
  };

  const renderUserItem = ({ item }) => (
    <View style={styles.userItem}>
      <View style={styles.userInfo}>
        <Text style={styles.userName}>{item.name}</Text>
        <Text style={styles.userEmail}>{item.email}</Text>
        <Text style={styles.userPhone}>{item.phone}</Text>
      </View>
      <View style={styles.userActions}>
        <TouchableOpacity onPress={() => editUser(item)} style={styles.editButton}>
          <Text style={styles.buttonText}>Editar</Text>
        </TouchableOpacity>
        <TouchableOpacity onPress={() => deleteUser(item.id)} style={styles.deleteButton}>
          <Text style={styles.buttonText}>Excluir</Text>
        </TouchableOpacity>
      </View>
    </View>
  );

  return (
    <View style={styles.container}>
      <Text style={styles.title}>CRUD de Usuários (AXIOS)</Text>
      
      <ScrollView style={styles.form}>
        <TextInput
          style={styles.input}
          placeholder="Nome completo"
          value={name}
          onChangeText={setName}
        />
        
        <TextInput
          style={styles.input}
          placeholder="Email"
          value={email}
          onChangeText={setEmail}
          keyboardType="email-address"
          autoCapitalize="none"
        />
        
        <TextInput
          style={styles.input}
          placeholder="Telefone"
          value={phone}
          onChangeText={setPhone}
          keyboardType="phone-pad"
        />
        
        <View style={styles.buttonGroup}>
          <Button title={editingId ? "Atualizar" : "Salvar"} onPress={saveUser} color="#007AFF" />
          {editingId && <Button title="Cancelar" onPress={clearForm} color="#FF3B30" />}
        </View>
      </ScrollView>

      <FlatList
        data={users}
        keyExtractor={(item) => item.id.toString()}
        renderItem={renderUserItem}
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
  buttonGroup: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    marginBottom: 20,
  },
  list: {
    flex: 1,
  },
  userItem: {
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
  userInfo: {
    flex: 1,
  },
  userName: {
    fontWeight: 'bold',
    fontSize: 16,
    color: '#333',
  },
  userEmail: {
    fontSize: 14,
    color: '#666',
  },
  userPhone: {
    fontSize: 12,
    color: '#999',
  },
  userActions: {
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

export default UsersCrud;
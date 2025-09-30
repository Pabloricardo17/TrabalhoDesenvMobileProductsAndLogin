import React, { useState } from 'react';
import { View, Text, Button, StyleSheet, Alert, TouchableOpacity } from 'react-native';
import * as Location from 'expo-location';

const LocationCapture = () => {
  const [location, setLocation] = useState(null);
  const [address, setAddress] = useState(null);
  const [loading, setLoading] = useState(false);

  const getLocation = async () => {
    setLoading(true);
    try {
      let { status } = await Location.requestForegroundPermissionsAsync();
      
      if (status !== 'granted') {
        Alert.alert('Permissão de localização negada');
        setLoading(false);
        return;
      }

      let location = await Location.getCurrentPositionAsync({});
      setLocation(location);
      
      // Reverse geocoding para obter endereço
      let [geocode] = await Location.reverseGeocodeAsync({
        latitude: location.coords.latitude,
        longitude: location.coords.longitude
      });
      
      setAddress(geocode);
    } catch (error) {
      Alert.alert('Erro ao obter localização', error.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Localização</Text>
      
      <TouchableOpacity style={styles.button} onPress={getLocation} disabled={loading}>
        <Text style={styles.buttonText}>
          {loading ? 'Obtendo localização...' : 'Obter Localização'}
        </Text>
      </TouchableOpacity>
      
      {location && (
        <View style={styles.infoContainer}>
          <Text style={styles.infoTitle}>Coordenadas:</Text>
          <Text>Latitude: {location.coords.latitude}</Text>
          <Text>Longitude: {location.coords.longitude}</Text>
          <Text>Precisão: {location.coords.accuracy}m</Text>
        </View>
      )}
      
      {address && (
        <View style={styles.infoContainer}>
          <Text style={styles.infoTitle}>Endereço:</Text>
          <Text>{address.street}, {address.streetNumber}</Text>
          <Text>{address.city} - {address.region}</Text>
          <Text>{address.postalCode}</Text>
          <Text>{address.country}</Text>
        </View>
      )}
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
  button: {
    backgroundColor: '#007AFF',
    padding: 15,
    borderRadius: 8,
    alignItems: 'center',
    marginBottom: 20,
  },
  buttonText: {
    color: '#fff',
    fontSize: 18,
    fontWeight: 'bold',
  },
  infoContainer: {
    backgroundColor: '#fff',
    padding: 15,
    borderRadius: 8,
    marginBottom: 15,
  },
  infoTitle: {
    fontWeight: 'bold',
    fontSize: 16,
    marginBottom: 5,
    color: '#333',
  },
});

export default LocationCapture;
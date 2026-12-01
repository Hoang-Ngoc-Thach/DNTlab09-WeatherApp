import React, { useState } from 'react';
import {
  SafeAreaView,
  View,
  Text,
  TextInput,
  Pressable,
  Image,
  StyleSheet,
} from 'react-native';

import { getWeatherByCity } from '../services/weatherService';

import { WeatherModel } from '../models/WeatherModel';

function WeatherScreen() {
  const [city, setCity] = useState('');
  const [weather, setWeather] = useState<WeatherModel | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const searchWeather = async () => {
    if (!city.trim()) {
      return;
    }

    try {
      setLoading(true);
      setError('');

      const result = await getWeatherByCity(city);

      setWeather(result);
    } catch (error) {
      setError('Không tìm thấy thành phố.');
      setWeather(null);
    } finally {
      setLoading(false);
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <Text style={styles.title}>WEATHER APP</Text>

      {/* Search */}
      <View style={styles.searchContainer}>
        <TextInput
          style={styles.input}
          placeholder="Nhập tên thành phố"
          placeholderTextColor="#999"
          value={city}
          onChangeText={setCity}
        />

        <Pressable style={styles.searchButton} onPress={searchWeather}>
          <Text style={styles.searchText}>SEARCH</Text>
        </Pressable>
      </View>

      {/* Loading */}
      {loading && <Text style={styles.message}>Đang tải dữ liệu...</Text>}

      {/* Error */}
      {error !== '' && <Text style={styles.error}>{error}</Text>}

      {/* Weather */}
      {weather && !loading && (
        <View style={styles.weatherContainer}>
          <Text style={styles.cityName}>{weather.cityName}</Text>

          <Image
            source={{
              uri: `https://openweathermap.org/img/wn/${weather.icon}@2x.png`,
            }}
            style={styles.weatherIcon}
          />

          <Text style={styles.temperature}>
            {Math.round(weather.temperature)}°C
          </Text>

          <Text style={styles.description}>{weather.description}</Text>
        </View>
      )}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#E3F2FD',
    padding: 20,
  },

  title: {
    fontSize: 30,
    fontWeight: 'bold',
    textAlign: 'center',
    color: '#1565C0',
    marginVertical: 30,
  },

  searchContainer: {
    flexDirection: 'row',
    gap: 10,
  },

  input: {
    flex: 1,
    height: 50,
    backgroundColor: '#FFFFFF',
    borderRadius: 10,
    paddingHorizontal: 15,
    fontSize: 16,
    color: '#333333',
  },

  searchButton: {
    backgroundColor: '#1565C0',
    paddingHorizontal: 15,
    borderRadius: 10,
    justifyContent: 'center',
    alignItems: 'center',
  },

  searchText: {
    color: '#FFFFFF',
    fontWeight: 'bold',
  },

  weatherContainer: {
    alignItems: 'center',
    marginTop: 60,
  },

  cityName: {
    fontSize: 30,
    fontWeight: 'bold',
    color: '#1565C0',
  },

  weatherIcon: {
    width: 120,
    height: 120,
  },

  temperature: {
    fontSize: 60,
    fontWeight: 'bold',
    color: '#222222',
  },

  description: {
    fontSize: 22,
    color: '#555555',
    textTransform: 'capitalize',
  },

  message: {
    textAlign: 'center',
    marginTop: 30,
    fontSize: 18,
    color: '#555555',
  },

  error: {
    textAlign: 'center',
    marginTop: 30,
    fontSize: 18,
    color: '#D32F2F',
  },
});

export default WeatherScreen;

import { NavigationContainer } from '@react-navigation/native';
import { StatusBar } from 'expo-status-bar';
import React from 'react';
import { Provider } from 'react-redux';
import { AppNavigator } from './src/navigation/AppNavigator';
import { store } from './src/store/store';
import { View, StyleSheet } from 'react-native';

export default function App() {
  return (
    <Provider store={store}>
      <NavigationContainer>
        <View style={styles.heading}>  </View>
        <AppNavigator />
      </NavigationContainer>
    </Provider>
  );
} 

const styles = StyleSheet.create({
  heading: {
    marginTop: 20,
  },
});

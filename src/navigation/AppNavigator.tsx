import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import HomeScreen from '../screens/HomeScreen';
import ReportScreen from '../screens/ReportScreen';
import LostScreen from '../screens/LostScreen';
import RecycleScreen from '../screens/RecycleScreen';
import ResteScreen from '../screens/ResteScreen';
import ReportsScreen from '../screens/ReportsScreen';
import ReportDetailsScreen from '../screens/ReportDetailsScreen';
import ImageUploadScreen from '../screens/ImageUploadScreen';

export type RootStackParamList = {
  Home: undefined;
  Report: undefined;
  Perte: undefined;
  Recycle: undefined;
  Reste: undefined;
  Reports: undefined;
  ReportDetails: { reportId: number; reportLabel: string };
  ImageUpload: undefined;
};

const Stack = createNativeStackNavigator<RootStackParamList>();

export function AppNavigator() {
  return (
    <Stack.Navigator id={null} initialRouteName="Home">
      <Stack.Screen
        name="Home"
        component={HomeScreen}
        options={{ headerShown: false }}
      />
      <Stack.Screen
        name="Report"
        component={ReportScreen}
        options={{ headerShown: false }}
      />
      <Stack.Screen
        name="Perte"
        component={LostScreen}
        options={{ headerShown: false }}
      />
      <Stack.Screen
        name="Recycle"
        component={RecycleScreen}
        options={{ headerShown: false }}
      />
      <Stack.Screen
        name="Reste"
        component={ResteScreen}
        options={{ headerShown: false }}
      />
      <Stack.Screen
        name="Reports"
        component={ReportsScreen}
        options={{ headerShown: false }}
      />
      <Stack.Screen
        name="ReportDetails"
        component={ReportDetailsScreen}
        options={{ headerShown: false }}
      />
      <Stack.Screen
        name="ImageUpload"
        component={ImageUploadScreen}
        options={{ headerShown: false }}
      />
    </Stack.Navigator>
  );
} 
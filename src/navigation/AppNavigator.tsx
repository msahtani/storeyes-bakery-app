import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import ProductScreen from '../screens/ProductScreen';
import AddReportScreen from '../screens/AddReportScreen';
import HomeScreen from '../screens/HomeScreen';
import ReportHistoryScreen from '../screens/ReportHistoryScreen';
import ReportDetailsScreen from '../screens/ReportDetailsScreen';

export type RootStackParamList = {
  Home: undefined;
  Products: undefined;
  AddReport: undefined;
  ReportHistory: undefined;
  ReportDetails: { reportId: string };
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
        name="Products"
        component={ProductScreen}
        options={{ headerShown: false }}
      />
      <Stack.Screen
        name="AddReport"
        component={AddReportScreen}
        options={{ headerShown: false }}
      />
      <Stack.Screen
        name="ReportHistory"
        component={ReportHistoryScreen}
        options={{ headerShown: false }}
      />
      <Stack.Screen
        name="ReportDetails"
        component={ReportDetailsScreen}
        options={{ headerShown: false }}
      />
    </Stack.Navigator>
  );
} 
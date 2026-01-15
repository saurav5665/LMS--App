import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createBottomTabNavigator  } from '@react-navigation/bottom-tabs';
import { View, Text } from 'react-native';
import Ionicons from 'react-native-vector-icons/Ionicons';
import HomeScreen from './screens/HomeScreen';
import GamesScreen from './screens/GamesScreen';
import MeScreen from './screens/MeScreen';
import StudyScreen from './screens/StudyScreen';
import GamesNavigator from './screens/GamesNavigator';
import Signup from './screens/Credential/Signup';
import Login from './screens/Credential/Login';
import { ScrollView } from 'react-native-gesture-handler';
import { createStackNavigator } from '@react-navigation/stack';
import Dashboard from './Dashboard';

const Stack = createStackNavigator();


export default function App() {
  return (
    <NavigationContainer>
    <Stack.Navigator initialRouteName="Signup">
      <Stack.Screen 
      name="Signup" 
      component={Signup} 
      options={{ headerShown: false }} 
      />
      <Stack.Screen 
      name="Login" 
      component={Login} 
      options={{ headerShown: false }} 
      />
      <Stack.Screen 
      name="dash" 
      component={Dashboard} 
      options={{ headerShown: false }} 
      />
    </Stack.Navigator>
    </NavigationContainer>
  );
}

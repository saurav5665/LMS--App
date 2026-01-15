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

const Dashboard = () => {

    const Tab = createBottomTabNavigator();
  return (
      <Tab.Navigator
        screenOptions={({ route }) => ({
          headerShown: false,
          tabBarIcon: ({ focused, color, size }) => {
            let iconName;

            switch (route.name) {
              case 'Home':
                iconName = focused ? 'home' : 'home-outline';
                break;
              case 'Study':
                iconName = focused ? 'book' : 'book-outline';
                break;
              case 'Games':
                iconName = focused ? 'game-controller' : 'game-controller-outline';
                break;
              case 'Me':
                iconName = focused ? 'person' : 'person-outline';
                break;
            }

            return <Ionicons name={iconName} size={size} color={color} />;
          },
          tabBarActiveTintColor: '#6200ee',
          tabBarInactiveTintColor: 'gray',
        })}
      >
        <Tab.Screen name="Home" component={HomeScreen} />
        <Tab.Screen name="Study" component={StudyScreen} />
        <Tab.Screen name="Games" component={GamesNavigator} />
        <Tab.Screen name="Me" component={MeScreen} />
      </Tab.Navigator>
  )
}

export default Dashboard

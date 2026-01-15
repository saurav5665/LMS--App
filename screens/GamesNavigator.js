// navigation/GamesNavigator.js
import React from 'react';
import { createStackNavigator } from '@react-navigation/stack';
import GamesScreen from '../screens/GamesScreen';
import ColorRecognition from '../screens/TypesofGames/ColorRecognition';
import PuzzleGame from '../screens/TypesofGames/PuzzleGame';
import QuizGame from '../screens/TypesofGames/QuizGame';

const Stack = createStackNavigator();

const GamesNavigator = () => (
  <Stack.Navigator screenOptions={{ headerShown: false }}>
    <Stack.Screen name="GamesScreen" component={GamesScreen} />
    <Stack.Screen name="ColorRecognition" component={ColorRecognition} />
    <Stack.Screen name="PuzzleGame" component={PuzzleGame} />
    <Stack.Screen name="QuizGame" component={QuizGame} />
  </Stack.Navigator>
);

export default GamesNavigator;

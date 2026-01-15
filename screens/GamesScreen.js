import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet, Image, ScrollView } from 'react-native';
import { Ionicons, FontAwesome5, Entypo } from '@expo/vector-icons';

const GamesScreen = ({ navigation }) => {
  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Text style={styles.header}>🎮 Games for Kids</Text>

      <TouchableOpacity
        style={styles.gameCard}
        onPress={() => navigation.navigate('ColorRecognition')}
      >
        <Ionicons name="color-palette-outline" size={30} color="#fff" />
        <Text style={styles.gameText}>Color Game</Text>
      </TouchableOpacity>

      <TouchableOpacity
        style={[styles.gameCard, { backgroundColor: '#f48fb1' }]}
        onPress={() => navigation.navigate('PuzzleGame')}
      >
        <FontAwesome5 name="puzzle-piece" size={28} color="#fff" />
        <Text style={styles.gameText}>Shape Puzzle Game</Text>
      </TouchableOpacity>

      <TouchableOpacity
        style={[styles.gameCard, { backgroundColor: '#81c784' }]}
        onPress={() => navigation.navigate('QuizGame')}
      >
        <Entypo name="book" size={28} color="#fff" />
        <Text style={styles.gameText}>English Quiz Game</Text>
      </TouchableOpacity>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    padding: 24,
    backgroundColor: '#f6f9ff',
    flexGrow: 1,
    alignItems: 'center',
    marginTop:35
  },
  header: {
    fontSize: 28,
    fontWeight: 'bold',
    marginBottom: 30,
    color: '#1565c0',
    textAlign: 'center',
  },
  gameCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#64b5f6',
    paddingVertical: 20,
    paddingHorizontal: 25,
    borderRadius: 16,
    marginBottom: 20,
    width: '100%',
    justifyContent: 'flex-start',
    elevation: 3,
  },
  gameText: {
    fontSize: 18,
    color: '#fff',
    marginLeft: 20,
    fontWeight: '600',
  },
});

export default GamesScreen;

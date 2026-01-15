// screens/Games/QuizGame.js
import React, { useState } from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';

const questions = [
  {
    q: 'Unscramble the word: "CRICLE"',
    options: ['Circle', 'Triangle', 'Rectangle', 'Oval'],
    answer: 'Circle',
  },
  {
    q: 'Unscramble the word: "UQARES"',
    options: ['Square', 'Circle', 'Star', 'Diamond'],
    answer: 'Square',
  },
  {
    q: 'Unscramble the word: "AGNTRIEL"',
    options: ['Triangle', 'Hexagon', 'Circle', 'Pentagon'],
    answer: 'Triangle',
  },
  {
    q: 'Unscramble the word: "LRTACEGNRE"',
    options: ['Rectangle', 'Square', 'Heart', 'Oval'],
    answer: 'Rectangle',
  },
  {
    q: 'Unscramble the word: "LOVA"',
    options: ['Oval', 'Circle', 'Star', 'Heart'],
    answer: 'Oval',
  },
  {
    q: 'Unscramble the word: "TSRA"',
    options: ['Star', 'Heart', 'Diamond', 'Triangle'],
    answer: 'Star',
  },
  {
    q: 'Unscramble the word: "TRHEA"',
    options: ['Heart', 'Square', 'Circle', 'Pentagon'],
    answer: 'Heart',
  },
  {
    q: 'Unscramble the word: "DMNIAOD"',
    options: ['Diamond', 'Star', 'Hexagon', 'Rectangle'],
    answer: 'Diamond',
  },
  {
    q: 'Unscramble the word: "OGPANTEN"',
    options: ['Pentagon', 'Hexagon', 'Octagon', 'Circle'],
    answer: 'Pentagon',
  },
  {
    q: 'Unscramble the word: "XAGHONE"',
    options: ['Hexagon', 'Octagon', 'Circle', 'Square'],
    answer: 'Hexagon',
  },
];

const PuzzleGame = () => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [score, setScore] = useState(0);
  const [result, setResult] = useState('Select the correct answer.');

  const handleAnswer = (option) => {
    const correct = option === questions[currentIndex].answer;
    if (correct) {
      setScore(score + 1);
      setResult('Correct! 🎉');
    } else {
      setResult('Wrong! Try again.');
    }

    setTimeout(() => {
      if (currentIndex + 1 < questions.length) {
        setCurrentIndex(currentIndex + 1);
        setResult('Select the correct answer.');
      } else {
        setResult(`Quiz Over! You scored ${score + (correct ? 1 : 0)} / ${questions.length}`);
      }
    }, 1000);
  };

  const question = questions[currentIndex];

  return (
    <View style={styles.card}>
      <Text style={styles.title}>Shape Word Puzzle</Text>
      <Text style={styles.score}>Score: {score}</Text>
      <Text style={styles.question}>{question.q}</Text>
      {question.options.map((opt) => (
        <TouchableOpacity
          key={opt}
          style={styles.optionButton}
          onPress={() => handleAnswer(opt)}
        >
          <Text style={styles.optionText}>{opt}</Text>
        </TouchableOpacity>
      ))}
      <Text style={styles.result}>{result}</Text>
    </View>
  );
};

const styles = StyleSheet.create({
  card: {
    backgroundColor: '#e8f5e9',
    padding: 20,
    borderRadius: 10,
    marginBottom: 20,
    marginTop:100 
  },
  title: {
    fontSize: 20,
    fontWeight: 'bold',
    marginBottom: 10,
  },
  score: {
    fontSize: 16,
    marginBottom: 10,
    color: '#2e7d32',
    fontWeight: '600',
  },
  question: {
    fontSize: 16,
    marginBottom: 10,
  },
  optionButton: {
    padding: 10,
    backgroundColor: '#c8e6c9',
    borderRadius: 10,
    marginBottom: 5,
  },
  optionText: {
    fontSize: 16,
  },
  result: {
    marginTop: 10,
    fontSize: 16,
    fontWeight: '500',
  },
});

export default PuzzleGame;

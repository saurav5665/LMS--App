// screens/Games/ColorRecognitionGame.js
import React, { useState } from 'react';
import { View, Text, TouchableOpacity, StyleSheet, ScrollView } from 'react-native';

const questions = [
  { q: 'What color is the sky?', colorExample: 'skyblue', answer: 'Blue', options: ['Red', 'Green', 'Blue', 'Yellow'] },
  { q: 'What color are ripe bananas?', colorExample: 'yellow', answer: 'Yellow', options: ['Yellow', 'Purple', 'Brown', 'Pink'] },
  { q: 'What color is a strawberry?', colorExample: 'red', answer: 'Red', options: ['Orange', 'Red', 'Blue', 'Green'] },
  { q: 'What color is grass?', colorExample: 'green', answer: 'Green', options: ['Green', 'White', 'Black', 'Blue'] },
  { q: 'What color is an orange fruit?', colorExample: 'orange', answer: 'Orange', options: ['Purple', 'Orange', 'Pink', 'Gray'] },
  { q: 'What color is snow?', colorExample: 'white', answer: 'White', options: ['White', 'Black', 'Red', 'Yellow'] },
  { q: 'What color is a lemon?', colorExample: 'yellow', answer: 'Yellow', options: ['Yellow', 'Blue', 'Green', 'Red'] },
  { q: 'What color is a pumpkin?', colorExample: 'orange', answer: 'Orange', options: ['Orange', 'Brown', 'Green', 'Purple'] },
  { q: 'What color is a blueberry?', colorExample: 'blue', answer: 'Blue', options: ['Blue', 'Red', 'Yellow', 'White'] },
  { q: 'What color is chocolate?', colorExample: 'brown', answer: 'Brown', options: ['Pink', 'Brown', 'Blue', 'Green'] },
];

const ColorRecognition = () => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [score, setScore] = useState(0);
  const [result, setResult] = useState('');

  const handleAnswer = (option) => {
    const correct = option === questions[currentIndex].answer;
    if (correct) {
      setScore(score + 1);
      setResult('Correct! 🎉');
    } else {
      setResult('Wrong! Try again.');
    }

    setTimeout(() => {
      setResult('');
      if (currentIndex + 1 < questions.length) {
        setCurrentIndex(currentIndex + 1);
      } else {
        setResult(`Game Over! Your score: ${score + (correct ? 1 : 0)} / ${questions.length}`);
      }
    }, 1000);
  };

  const question = questions[currentIndex];

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <View style={styles.card}>
        <Text style={styles.title}>Color Recognition</Text>
        <Text style={styles.score}>Score: {score}</Text>
        <Text style={styles.question}>{question.q}</Text>
        <View style={[styles.colorBox, { backgroundColor: question.colorExample }]} />
        {question.options.map((opt) => (
          <TouchableOpacity key={opt} style={styles.optionButton} onPress={() => handleAnswer(opt)}>
            <Text style={styles.optionText}>{opt}</Text>
          </TouchableOpacity>
        ))}
        <Text style={styles.result}>{result}</Text>
      </View>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: { padding: 20 ,marginTop:100 },
  card: { backgroundColor: '#e3f2fd', padding: 20, borderRadius: 10, marginBottom: 20 },
  title: { fontSize: 22, fontWeight: 'bold', marginBottom: 10 },
  score: { fontSize: 18, marginBottom: 10, color: '#1565c0', fontWeight: '600' },
  question: { fontSize: 18, marginBottom: 10 },
  colorBox: {
    width: 150,
    height: 150,
    marginBottom: 15,
    borderRadius: 10,
    alignSelf: 'center',
    borderWidth: 1,
    borderColor: '#aaa',
  },
  optionButton: { padding: 12, backgroundColor: '#bbdefb', borderRadius: 10, marginBottom: 8 },
  optionText: { fontSize: 16 },
  result: { marginTop: 12, fontSize: 18, fontWeight: '500', textAlign: 'center' },
});

export default ColorRecognition;

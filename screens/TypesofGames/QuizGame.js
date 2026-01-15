// screens/Games/QuizGame.js
import React, { useState } from 'react';
import { View, Text, TouchableOpacity, StyleSheet, ScrollView } from 'react-native';

const questions = [
  {
    q: 'What is the meaning of "benevolent"?',
    options: ['Kind', 'Cruel', 'Lazy', 'Proud'],
    answer: 'Kind',
  },
  {
    q: 'What does "ambiguous" mean?',
    options: ['Clear', 'Uncertain', 'Simple', 'Obvious'],
    answer: 'Uncertain',
  },
  {
    q: 'Choose the synonym of "happy".',
    options: ['Sad', 'Joyful', 'Angry', 'Tired'],
    answer: 'Joyful',
  },
  {
    q: 'Choose the antonym of "ancient".',
    options: ['Old', 'Modern', 'Historic', 'Old-fashioned'],
    answer: 'Modern',
  },
  {
    q: 'What does "comprehension" mean?',
    options: ['Understanding', 'Ignoring', 'Writing', 'Speaking'],
    answer: 'Understanding',
  },
  {
    q: 'Fill in the blank: She is very ____ in math.',
    options: ['good', 'bad', 'tall', 'slow'],
    answer: 'good',
  },
  {
    q: 'What is the meaning of "exaggerate"?',
    options: ['Overstate', 'Understate', 'Explain', 'Simplify'],
    answer: 'Overstate',
  },
  {
    q: 'Choose the synonym of "quick".',
    options: ['Fast', 'Slow', 'Late', 'Heavy'],
    answer: 'Fast',
  },
  {
    q: 'What is the antonym of "difficult"?',
    options: ['Hard', 'Easy', 'Tough', 'Complex'],
    answer: 'Easy',
  },
  {
    q: 'Which word means "to make less"?',
    options: ['Increase', 'Reduce', 'Build', 'Grow'],
    answer: 'Reduce',
  },
  {
    q: 'What does "vivid" mean?',
    options: ['Dull', 'Bright', 'Dark', 'Faint'],
    answer: 'Bright',
  },
  {
    q: 'Fill in the blank: He ____ the ball to me.',
    options: ['throws', 'threw', 'throw', 'throwing'],
    answer: 'threw',
  },
  {
    q: 'Choose the synonym of "intelligent".',
    options: ['Smart', 'Dumb', 'Lazy', 'Slow'],
    answer: 'Smart',
  },
  {
    q: 'What is the meaning of "fragile"?',
    options: ['Strong', 'Weak', 'Delicate', 'Safe'],
    answer: 'Delicate',
  },
  {
    q: 'Choose the antonym of "early".',
    options: ['Late', 'Soon', 'Before', 'Quickly'],
    answer: 'Late',
  },
  {
    q: 'What does "eager" mean?',
    options: ['Excited', 'Bored', 'Tired', 'Lazy'],
    answer: 'Excited',
  },
  {
    q: 'Fill in the blank: The cat is ____ the table.',
    options: ['on', 'in', 'under', 'by'],
    answer: 'on',
  },
  {
    q: 'Choose the synonym of "small".',
    options: ['Tiny', 'Large', 'Huge', 'Big'],
    answer: 'Tiny',
  },
  {
    q: 'What is the antonym of "happy"?',
    options: ['Joyful', 'Sad', 'Glad', 'Cheerful'],
    answer: 'Sad',
  },
  {
    q: 'What does "bright" mean?',
    options: ['Shiny', 'Dark', 'Dull', 'Cloudy'],
    answer: 'Shiny',
  },
];

const QuizGame = () => {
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
    <ScrollView contentContainerStyle={styles.container}>
      <View style={styles.card}>
        <Text style={styles.title}>English Quiz</Text>
        <Text style={styles.score}>Score: {score}</Text>
        <Text style={styles.question}>{question.q}</Text>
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
  container: {
    padding: 20,
    marginTop:100 
  },
  card: {
    backgroundColor: '#e8f5e9',
    padding: 20,
    borderRadius: 10,
    marginBottom: 20,
  },
  title: {
    fontSize: 22,
    fontWeight: 'bold',
    marginBottom: 10,
  },
  score: {
    fontSize: 18,
    marginBottom: 10,
    color: '#2e7d32',
    fontWeight: '600',
  },
  question: {
    fontSize: 18,
    marginBottom: 10,
  },
  optionButton: {
    padding: 12,
    backgroundColor: '#c8e6c9',
    borderRadius: 10,
    marginBottom: 8,
  },
  optionText: {
    fontSize: 16,
  },
  result: {
    marginTop: 12,
    fontSize: 18,
    fontWeight: '500',
  },
});

export default QuizGame;

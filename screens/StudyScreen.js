import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  FlatList,
} from 'react-native';
import { FontAwesome5, MaterialIcons, Entypo } from '@expo/vector-icons';

const StudyScreen = () => {
  const courseTitle = 'React Native Masterclass';

  const videos = [
    { id: '1', title: 'Introduction to React Native' },
    { id: '2', title: 'Understanding Components' },
    { id: '3', title: 'State and Props Explained' },
  ];

  const explanation = `React Native allows you to build mobile apps using only JavaScript. It uses the same design as React, letting you compose a rich mobile UI using declarative components.`;

  const quiz = [
    { id: 'q1', question: 'What is the use of useState in React Native?' },
    { id: 'q2', question: 'Difference between props and state?' },
  ];

  const renderVideoItem = ({ item }) => (
    <View style={styles.videoCard}>
      <MaterialIcons name="play-circle-outline" size={24} color="#444" />
      <Text style={styles.videoTitle}>{item.title}</Text>
    </View>
  );

  return (
    <FlatList
      data={videos}
      keyExtractor={(item) => item.id}
      renderItem={renderVideoItem}
      ListHeaderComponent={
        <>
          {/* Header */}
          <View style={styles.headerContainer}>
            <Text style={styles.courseTitle}>{courseTitle}</Text>
            <FontAwesome5 name="book-open" size={28} color="#3f51b5" />
          </View>

          {/* Section title */}
          <Text style={styles.sectionTitle}>🎥 Video Lectures</Text>
        </>
      }
      ListFooterComponent={
        <>
          {/* Explanation */}
          <Text style={styles.sectionTitle}>📖 Written Explanation</Text>
          <View style={styles.explanationBox}>
            <Text style={styles.explanationText}>{explanation}</Text>
          </View>

          {/* Quiz */}
          <Text style={styles.sectionTitle}>❓ Quiz Section</Text>
          {quiz.map((item) => (
            <View key={item.id} style={styles.quizCard}>
              <Entypo name="help" size={22} color="#1a237e" />
              <Text style={styles.quizText}>{item.question}</Text>
            </View>
          ))}

          {/* Completion */}
          <TouchableOpacity style={styles.completeButton}>
            <Text style={styles.completeButtonText}>Mark as Completed ✅</Text>
          </TouchableOpacity>
        </>
      }
      contentContainerStyle={styles.container}
    />
  );
};

const styles = StyleSheet.create({
  container: {
    backgroundColor: '#f4f6fc',
    padding: 20,
    paddingBottom: 50,
    marginTop:35
  },
  headerContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 20,
    justifyContent: 'space-between',
  },
  courseTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#1a237e',
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    marginTop: 20,
    marginBottom: 10,
    color: '#3f51b5',
  },
  videoCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#e3f2fd',
    padding: 10,
    borderRadius: 10,
    marginBottom: 8,
  },
  videoTitle: {
    marginLeft: 10,
    fontSize: 16,
    color: '#333',
  },
  explanationBox: {
    backgroundColor: '#fff8e1',
    padding: 15,
    borderRadius: 10,
    elevation: 2,
  },
  explanationText: {
    fontSize: 16,
    color: '#333',
  },
  quizCard: {
    flexDirection: 'row',
    backgroundColor: '#ede7f6',
    padding: 12,
    borderRadius: 8,
    marginBottom: 8,
    alignItems: 'center',
  },
  quizText: {
    marginLeft: 10,
    fontSize: 16,
    color: '#333',
  },
  completeButton: {
    backgroundColor: '#4caf50',
    paddingVertical: 15,
    borderRadius: 10,
    marginTop: 30,
    alignItems: 'center',
  },
  completeButtonText: {
    color: '#fff',
    fontSize: 18,
    fontWeight: '600',
  },
});

export default StudyScreen;

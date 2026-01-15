import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  FlatList,
  TextInput,
  TouchableOpacity,
  Image,
  ScrollView,
} from 'react-native';
import { useNavigation } from '@react-navigation/native';

const quizData = [
  { id: 'q1', title: 'JavaScript Basics Quiz', price: 'Free' },
  { id: 'q2', title: 'React Native MCQ Test', price: 'Free' },
];

const latestCourses = [
  { id: '1', title: 'Intro to React Native', price: '$29.99' },
  { id: '2', title: 'Advanced React Native', price: '$39.99' },
];

const latestGames = [
  { id: '3', title: 'Unity Game Dev', price: '$59.99' },
  { id: '4', title: 'Unreal Engine Basics', price: '$69.99' },
];

const HomeScreen = () => {
  const navigation = useNavigation();
  const [searchQuery, setSearchQuery] = useState('');

  const renderCard = (item) => (
    <View style={styles.card}>
      <Image
        source={{ uri: 'https://img.freepik.com/free-photo/person-front-computer-working-html_23-2150040428.jpg' }}
        style={styles.image}
      />
      <Text style={styles.cardTitle}>{item.title}</Text>
      <Text style={styles.price}>{item.price}</Text>
    </View>
  );

  // Sample data for Continue Watching
  const continueCourses = [
    { id: 'c1', title: 'React Native Crash Course', progress: 40 },
    { id: 'c2', title: 'Fullstack Dev Guide', progress: 75 },
  ];


  return (
    <ScrollView style={styles.container}>
      <Text style={styles.header}>👋 Welcome Back!</Text>
      <TextInput
        style={styles.search}
        placeholder="Search courses or games..."
        value={searchQuery}
        onChangeText={setSearchQuery}
      />

      {/* Latest Quizzes */}
      <View style={styles.section}>
        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>🧠 Latest Quizzes</Text>
          <TouchableOpacity onPress={() => navigation.navigate('QuizScreen')}>
            <Text style={styles.viewAll}>View All</Text>
          </TouchableOpacity>
        </View>
        <FlatList
          horizontal
          data={quizData}
          keyExtractor={(item) => item.id}
          renderItem={({ item }) => renderCard(item)}
          showsHorizontalScrollIndicator={false}
        />
      </View>

      {/* Latest Courses */}
      <View style={styles.section}>
        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>🔥 Latest Courses</Text>
          <TouchableOpacity onPress={() => navigation.navigate('CoursesScreen')}>
            <Text style={styles.viewAll}>View All</Text>
          </TouchableOpacity>
        </View>
        <FlatList
          horizontal
          data={latestCourses}
          keyExtractor={(item) => item.id}
          renderItem={({ item }) => renderCard(item)}
          showsHorizontalScrollIndicator={false}
        />
      </View>

      {/* Latest Games */}
        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <Text style={styles.sectionTitle}>🎮 New in Gaming</Text>
            <TouchableOpacity onPress={() => navigation.navigate('GamesScreen')}>
              <Text style={styles.viewAll}>View All</Text>
            </TouchableOpacity>
          </View>
          <FlatList
            horizontal
            data={latestGames}
            keyExtractor={(item) => item.id}
            renderItem={({ item }) => renderCard(item)}
            showsHorizontalScrollIndicator={false}
          />
        </View>

        {/* Continue Watching */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>📺 Continue Watching</Text>
        {continueCourses.map(course => (
          <View key={course.id} style={styles.continueCard}>
            <View style={styles.continueText}>
              <Text style={styles.cardTitle}>{course.title}</Text>
              <Text style={styles.progressText}>{course.progress}% Completed</Text>
            </View>
            <View style={styles.progressBarBackground}>
              <View
                style={[
                  styles.progressBarFill,
                  { width: `${course.progress}%` }
                ]}
              />
            </View>
            <TouchableOpacity style={styles.resumeButton}>
              <Text style={styles.resumeButtonText}>Resume</Text>
            </TouchableOpacity>
          </View>
        ))}
      </View>


      {/* Banner */}
      <Image
        source={{ uri: 'https://img.freepik.com/free-vector/e-learning-banner-template_23-2149329454.jpg' }}
        style={styles.banner}
      />
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f6f9ff',
    paddingTop: 50,
    paddingHorizontal: 16,
  },
  header: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#007BFF',
    marginBottom: 16,
  },
  search: {
    height: 45,
    backgroundColor: '#fff',
    borderRadius: 10,
    paddingHorizontal: 16,
    borderColor: '#ccc',
    borderWidth: 1,
    marginBottom: 20,
  },
  section: {
    marginBottom: 30,
  },
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 10,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: '600',
    color: '#333',
  },
  viewAll: {
    fontSize: 14,
    color: '#007BFF',
    fontWeight: '500',
  },
  card: {
    backgroundColor: '#fff',
    borderRadius: 10,
    width: 160,
    margin: 12,
    padding: 10,
    elevation: 3,
    shadowColor: '#000',
    shadowOpacity: 0.1,
    shadowRadius: 4,
  },
  image: {
    width: "100%",
    height: 100,
    borderRadius: 8,
  },
  cardTitle: {
    fontSize: 14,
    fontWeight: '600',
    color: '#007BFF',
    marginTop: 8,
  },
  price: {
    fontSize: 13,
    color: '#333',
    marginTop: 4,
  },
  banner: {
    width: '100%',
    height: 160,
    borderRadius: 10,
    marginBottom: 60,
  },  

  continueCard: {
    backgroundColor: '#fff',
    borderRadius: 10,
    padding: 16,
    marginBottom: 16,
    elevation: 2,
    shadowColor: '#000',
    shadowOpacity: 0.1,
    shadowRadius: 4,
  },
  continueText: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 8,
  },
  progressText: {
    fontSize: 13,
    color: '#666',
  },
  progressBarBackground: {
    height: 8,
    backgroundColor: '#eee',
    borderRadius: 5,
    overflow: 'hidden',
  },
  progressBarFill: {
    height: '100%',
    backgroundColor: '#007BFF',
    borderRadius: 5,
  },
  resumeButton: {
    marginTop: 10,
    backgroundColor: '#28a745',
    paddingVertical: 8,
    borderRadius: 5,
    alignItems: 'center',
  },
  resumeButtonText: {
    color: '#fff',
    fontWeight: 'bold',
  }
  
});

export default HomeScreen;

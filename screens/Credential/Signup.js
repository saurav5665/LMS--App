import React, { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, StyleSheet, Image } from 'react-native';
import Icon from 'react-native-vector-icons/FontAwesome';

const Signup = ({ navigation }) => {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  return (
    <View style={styles.container}>
      <Text style={styles.welcome}>Welcome!</Text>
      <Text style={styles.subtitle}>Please login/signup to use this app</Text>

      {/* Icon or Logo */}
      <Icon name="book" size={80} color="#4e8df5" style={styles.icon} />

      {/* Social Login */}
      <View style={styles.socialContainer}>
        <TouchableOpacity style={styles.socialButton}>
          <Icon name="google" size={20} color="#fff" />
          <Text style={styles.socialText}> Google</Text>
        </TouchableOpacity>
        <TouchableOpacity style={[styles.socialButton, { backgroundColor: '#4267B2' }]}>
          <Icon name="facebook" size={20} color="#fff" />
          <Text style={styles.socialText}> Facebook</Text>
        </TouchableOpacity>
      </View>

      {/* Signup Form */}
      <TextInput
        placeholder="Name"
        style={styles.input}
        value={name}
        onChangeText={setName}
      />
      <TextInput
        placeholder="Phone"
        keyboardType="phone-pad"
        style={styles.input}
        value={phone}
        onChangeText={setPhone}
      />
      <TextInput
        placeholder="Email"
        keyboardType="email-address"
        style={styles.input}
        value={email}
        onChangeText={setEmail}
      />
      <TextInput
        placeholder="Password"
        secureTextEntry
        style={styles.input}
        value={password}
        onChangeText={setPassword}
      />

      <TouchableOpacity style={styles.signupButton}>
        <Text style={styles.signupText}>Sign Up</Text>
      </TouchableOpacity>

      <Text style={styles.loginRedirect}>
        Already have an account? <Text style={styles.loginLink} onPress={() => navigation.navigate('Login')} >Login here</Text>
      </Text>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f7faff',
    padding: 20,
    justifyContent: 'center',
  },
  welcome: {
    fontSize: 32,
    fontWeight: 'bold',
    color: '#4e8df5',
    textAlign: 'center',
  },
  subtitle: {
    fontSize: 16,
    color: '#555',
    textAlign: 'center',
    marginBottom: 20,
  },
  icon: {
    alignSelf: 'center',
    marginBottom: 20,
  },
  socialContainer: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    marginBottom: 25,
  },
  socialButton: {
    flexDirection: 'row',
    backgroundColor: '#db4437',
    padding: 10,
    borderRadius: 6,
    alignItems: 'center',
    width: '45%',
    justifyContent: 'center',
  },
  socialText: {
    color: '#fff',
    fontWeight: '600',
    fontSize: 14,
  },
  input: {
    backgroundColor: '#fff',
    padding: 12,
    marginVertical: 6,
    borderRadius: 6,
    borderColor: '#ccc',
    borderWidth: 1,
  },
  signupButton: {
    backgroundColor: '#4e8df5',
    padding: 15,
    borderRadius: 6,
    marginTop: 15,
    alignItems: 'center',
  },
  signupText: {
    color: '#fff',
    fontWeight: '600',
    fontSize: 16,
  },
  loginRedirect: {
    textAlign: 'center',
    marginTop: 15,
    color: '#333',
  },
  loginLink: {
    color: '#4e8df5',
    fontWeight: 'bold',
  },
});

export default Signup;

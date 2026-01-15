import React, { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, StyleSheet } from 'react-native';
import Icon from 'react-native-vector-icons/FontAwesome';

const Login = ({navigation}) => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const Handlelogin = () =>{
     navigation.replace('dash');
  }

  return (
    <View style={styles.container}>
      {/* Header Icon */}
      <Icon name="user-circle" size={80} color="#4e8df5" style={styles.headerIcon} />

      <Text style={styles.header}>Welcome Back!</Text>
      <Text style={styles.subHeader}>Please login to continue</Text>

      {/* Social Login Buttons */}
      <View style={styles.socialContainer}>
        <TouchableOpacity style={styles.socialButtonGoogle}>
          <Icon name="google" size={20} color="#fff" />
          <Text style={styles.socialText}> Login with Google</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.socialButtonFacebook}>
          <Icon name="facebook" size={20} color="#fff" />
          <Text style={styles.socialText}> Login with Facebook</Text>
        </TouchableOpacity>
      </View>

      {/* Email Input */}
      <View style={styles.inputContainer}>
        <Icon name="envelope" size={18} color="#666" style={styles.inputIcon} />
        <TextInput
          placeholder="Email"
          keyboardType="email-address"
          style={styles.input}
          value={email}
          onChangeText={setEmail}
        />
      </View>

      {/* Password Input */}
      <View style={styles.inputContainer}>
        <Icon name="lock" size={18} color="#666" style={styles.inputIcon} />
        <TextInput
          placeholder="Password"
          secureTextEntry
          style={styles.input}
          value={password}
          onChangeText={setPassword}
        />
      </View>

      {/* Login Button */}
      <TouchableOpacity style={styles.loginButton}>
        <Text style={styles.loginText} onPress={Handlelogin} >Login</Text>
      </TouchableOpacity>

      {/* Signup Redirect */}
      <Text style={styles.signupRedirect}>
        Not registered? <Text style={styles.signupLink} onPress={() => navigation.navigate('Signup')} >Sign up</Text>
      </Text>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f4f9ff',
    padding: 20,
    justifyContent: 'center', // vertical center
    alignItems: 'center',     // horizontal center
  },
  headerIcon: {
    marginBottom: 10,
  },
  header: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#4e8df5',
    textAlign: 'center',
  },
  subHeader: {
    fontSize: 15,
    color: '#555',
    textAlign: 'center',
    marginBottom: 25,
  },
  socialContainer: {
    width: '100%',
    marginBottom: 25,
  },
  socialButtonGoogle: {
    flexDirection: 'row',
    backgroundColor: '#db4437',
    padding: 12,
    borderRadius: 6,
    alignItems: 'center',
    marginBottom: 10,
    justifyContent: 'center',
    width: '100%',
  },
  socialButtonFacebook: {
    flexDirection: 'row',
    backgroundColor: '#4267B2',
    padding: 12,
    borderRadius: 6,
    alignItems: 'center',
    justifyContent: 'center',
    width: '100%',
  },
  socialText: {
    color: '#fff',
    fontWeight: '600',
    fontSize: 14,
    marginLeft: 6,
  },
  inputContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#fff',
    borderRadius: 6,
    marginBottom: 12,
    borderColor: '#ccc',
    borderWidth: 1,
    paddingHorizontal: 10,
    width: '100%',
  },
  inputIcon: {
    marginRight: 8,
  },
  input: {
    flex: 1,
    paddingVertical: 10,
  },
  loginButton: {
    backgroundColor: '#4e8df5',
    padding: 14,
    borderRadius: 6,
    marginTop: 10,
    alignItems: 'center',
    width: '100%',
  },
  loginText: {
    color: '#fff',
    fontWeight: '600',
    fontSize: 16,
  },
  signupRedirect: {
    textAlign: 'center',
    marginTop: 20,
    color: '#333',
  },
  signupLink: {
    color: '#4e8df5',
    fontWeight: 'bold',
  },
});

export default Login;

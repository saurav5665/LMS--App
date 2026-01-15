import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
  Image,
} from 'react-native';
import {
  Ionicons,
  MaterialIcons,
  FontAwesome,
} from '@expo/vector-icons';

const MeScreen = ({navigation}) => {
  // Sample user data (replace with actual user state later)
  const user = {
    name: 'Saurav Kumar',
    email: 'saurav@gmail.com',
    avatar: 'https://i.pravatar.cc/150?img=3',
  };

  const Handellogout = () =>{
    navigation.navigate('Login');
  }

  return (
    <ScrollView style={styles.container}>
      {/* Profile Header */}
      <View style={styles.profileCard}>
        <View style={styles.profileRow}>
          <Image source={{ uri: user.avatar }} style={styles.avatar} />
          <View style={{ flex: 1, marginLeft: 12 }}>
            <Text style={styles.userName}>{user.name}</Text>
            <Text style={styles.userEmail}>{user.email}</Text>
          </View>
          <TouchableOpacity>
            <Ionicons name="create-outline" size={22} color="#00796b" />
          </TouchableOpacity>
        </View>
      </View>

      {/* Section 1: Grid Buttons */}
      <View style={styles.gridContainer}>
        {[
          { title: 'My Courses', icon: 'book-outline' },
          { title: 'Wishlist', icon: 'heart-outline' },
          { title: 'Coupons', icon: 'pricetag-outline' },
          { title: 'Orders', icon: 'cart-outline' },
        ].map((item, index) => (
          <TouchableOpacity key={index} style={styles.gridBox}>
            <Ionicons name={item.icon} size={28} color="#00796b" />
            <Text style={styles.gridText}>{item.title}</Text>
          </TouchableOpacity>
        ))}
      </View>

      {/* Section 2: Account Settings */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>⚙️ Account Settings</Text>
        <TouchableOpacity style={styles.listItem}>
          <MaterialIcons name="person-outline" size={22} color="#333" />
          <Text style={styles.listText}>Account Information</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.listItem}>
          <MaterialIcons name="lock-outline" size={22} color="#333" />
          <Text style={styles.listText}>Change Password</Text>
        </TouchableOpacity>
      </View>

      {/* Section 3: My Activity */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>📊 My Activity</Text>
        <TouchableOpacity style={styles.listItem}>
          <FontAwesome name="star-o" size={20} color="#333" />
          <Text style={styles.listText}>My Reviews</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.listItem}>
          <Ionicons name="chatbubble-ellipses-outline" size={22} color="#333" />
          <Text style={styles.listText}>Questions & Answers</Text>
        </TouchableOpacity>
      </View>

      {/* Section 4: Logout */}
      <TouchableOpacity style={styles.logoutButton}>
        <Text style={styles.logoutText} onPress={Handellogout}>Logout</Text>
      </TouchableOpacity>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f6f9ff',
    padding: 16,
    marginTop:35
  },
  profileCard: {
    backgroundColor: '#ffffff',
    padding: 16,
    borderRadius: 12,
    marginBottom: 20,
    elevation: 2,
  },
  profileRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  avatar: {
    width: 60,
    height: 60,
    borderRadius: 30,
    backgroundColor: '#ccc',
  },
  userName: {
    fontSize: 18,
    fontWeight: '700',
    color: '#333',
  },
  userEmail: {
    fontSize: 14,
    color: '#777',
  },
  gridContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    marginBottom: 30,
  },
  gridBox: {
    width: '47%',
    height: 100,
    backgroundColor: '#ffffff',
    borderRadius: 10,
    elevation: 3,
    marginBottom: 15,
    justifyContent: 'center',
    alignItems: 'center',
  },
  gridText: {
    marginTop: 8,
    fontSize: 16,
    fontWeight: '600',
    color: '#00796b',
  },
  section: {
    marginBottom: 30,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: '#00796b',
    marginBottom: 12,
  },
  listItem: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 12,
    paddingHorizontal: 10,
    backgroundColor: '#fff',
    marginBottom: 10,
    borderRadius: 8,
    elevation: 1,
  },
  listText: {
    marginLeft: 10,
    fontSize: 15,
    color: '#333',
  },
  logoutButton: {
    backgroundColor: '#e53935',
    paddingVertical: 12,
    alignItems: 'center',
    borderRadius: 8,
    marginBottom: 30,
  },
  logoutText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '700',
  },
});

export default MeScreen;

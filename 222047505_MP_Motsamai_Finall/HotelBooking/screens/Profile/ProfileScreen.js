import React, { useContext, useState, useEffect } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  TextInput,
  FlatList,
  Alert,
  ActivityIndicator,
} from 'react-native';
import { AuthContext } from '../../context/AuthContext';
import { updateProfile } from 'firebase/auth';
import { auth } from '../../firebase/firebaseConfig';
import { Ionicons } from '@expo/vector-icons';
import { getUserBookings } from '../../services/bookingService';

export default function ProfileScreen() {
  const { user, logout } = useContext(AuthContext);
  const [editing, setEditing] = useState(false);
  const [newName, setNewName] = useState(user?.displayName || '');
  const [bookings, setBookings] = useState([]);
  const [loadingBookings, setLoadingBookings] = useState(true);

  useEffect(() => {
    if (user) {
      fetchUserBookings();
    }
  }, [user]);

  const fetchUserBookings = async () => {
    try {
      setLoadingBookings(true);
      const userBookings = await getUserBookings(user.uid);
      setBookings(userBookings);
    } catch (error) {
      console.error('Error fetching bookings:', error);
      Alert.alert('Error', 'Failed to load bookings');
    } finally {
      setLoadingBookings(false);
    }
  };

  const handleUpdateProfile = async () => {
    if (!newName.trim()) {
      Alert.alert('Error', 'Name cannot be empty.');
      return;
    }

    try {
      await updateProfile(auth.currentUser, { displayName: newName });
      Alert.alert('Success', 'Profile updated successfully!');
      setEditing(false);
    } catch (error) {
      Alert.alert('Error', error.message);
    }
  };

  const handleLogout = () => {
    logout();
  };

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric'
    });
  };

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Ionicons name="person-circle-outline" size={100} color="#2E86DE" />
        {!editing ? (
          <>
            <Text style={styles.name}>{user?.displayName || 'User'}</Text>
            <Text style={styles.email}>{user?.email}</Text>

            <TouchableOpacity style={styles.editButton} onPress={() => setEditing(true)}>
              <Text style={styles.editText}>Edit Profile</Text>
            </TouchableOpacity>
          </>
        ) : (
          <View style={styles.editContainer}>
            <TextInput
              value={newName}
              onChangeText={setNewName}
              style={styles.input}
              placeholder="Enter new name"
            />
            <View style={styles.editActions}>
              <TouchableOpacity style={styles.saveButton} onPress={handleUpdateProfile}>
                <Text style={styles.buttonText}>Save</Text>
              </TouchableOpacity>
              <TouchableOpacity onPress={() => setEditing(false)}>
                <Text style={styles.cancelText}>Cancel</Text>
              </TouchableOpacity>
            </View>
          </View>
        )}
      </View>

      <View style={styles.bookingSection}>
        <Text style={styles.sectionTitle}>My Bookings</Text>

        {loadingBookings ? (
          <ActivityIndicator size="large" color="#2E86DE" style={styles.loader} />
        ) : bookings.length === 0 ? (
          <Text style={styles.noBookings}>No bookings yet.</Text>
        ) : (
          <FlatList
            data={bookings}
            keyExtractor={(item) => item.id}
            renderItem={({ item }) => (
              <View style={styles.bookingCard}>
                <Text style={styles.hotelName}>{item.hotelName}</Text>
                <Text style={styles.hotelLocation}>{item.hotelLocation}</Text>
                <Text style={styles.bookingDates}>
                  {formatDate(item.checkIn)} → {formatDate(item.checkOut)}
                </Text>
                <Text style={styles.bookingDetails}>
                  {item.rooms} room(s) • ${item.total.toFixed(2)}
                </Text>
                <Text style={styles.bookingStatus}>
                  Status: <Text style={styles.statusConfirmed}>{item.status}</Text>
                </Text>
              </View>
            )}
            showsVerticalScrollIndicator={false}
          />
        )}
      </View>

      <TouchableOpacity style={styles.logoutButton} onPress={handleLogout}>
        <Text style={styles.logoutText}>Logout</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#fff', padding: 20 },
  header: { alignItems: 'center', marginBottom: 25 },
  name: { fontSize: 22, fontWeight: 'bold', color: '#2E86DE', marginTop: 8 },
  email: { color: '#777', fontSize: 15, marginTop: 4 },
  editButton: { marginTop: 15, backgroundColor: '#2E86DE', padding: 10, borderRadius: 8 },
  editText: { color: '#fff', fontWeight: 'bold' },
  editContainer: { alignItems: 'center', width: '100%' },
  input: {
    borderWidth: 1,
    borderColor: '#ccc',
    borderRadius: 10,
    padding: 10,
    width: '90%',
    marginVertical: 10,
  },
  editActions: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-around', width: '80%' },
  saveButton: { backgroundColor: '#2E86DE', padding: 10, borderRadius: 10 },
  cancelText: { color: '#777', marginTop: 10 },
  buttonText: { color: '#fff', fontWeight: '600' },
  bookingSection: { marginTop: 15, flex: 1 },
  sectionTitle: { fontSize: 20, fontWeight: 'bold', color: '#2E86DE', marginBottom: 10 },
  noBookings: { textAlign: 'center', color: '#777', fontStyle: 'italic', marginTop: 20 },
  loader: { marginTop: 20 },
  bookingCard: {
    backgroundColor: '#f5f9ff',
    padding: 15,
    borderRadius: 10,
    marginBottom: 10,
    borderWidth: 1,
    borderColor: '#e0e0e0',
  },
  hotelName: { fontSize: 16, fontWeight: 'bold', color: '#2E86DE' },
  hotelLocation: { color: '#666', fontSize: 14, marginTop: 2 },
  bookingDates: { color: '#444', marginTop: 8, fontWeight: '500' },
  bookingDetails: { color: '#555', marginTop: 4 },
  bookingStatus: { color: '#333', marginTop: 8, fontWeight: '500' },
  statusConfirmed: { color: 'green', fontWeight: 'bold' },
  logoutButton: {
    backgroundColor: '#ff3b30',
    padding: 15,
    borderRadius: 10,
    alignSelf: 'center',
    marginTop: 20,
    width: '90%',
  },
  logoutText: { color: '#fff', textAlign: 'center', fontWeight: 'bold', fontSize: 16 },
});
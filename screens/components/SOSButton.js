// components/SOSButton.js
import React from 'react';
import { TouchableOpacity, Text, StyleSheet, Alert } from 'react-native';

export default function SOSButton() {
  const handleSOS = () => {
    // TODO: Replace this with your actual API call
    Alert.alert('SOS Alert Sent', 'The alert has been sent to authorities!');
  };

  return (
    <TouchableOpacity style={styles.sosButton} onPress={handleSOS}>
      <Text style={styles.sosText}>SOS</Text>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  sosButton: {
    backgroundColor: '#e53935',
    width: 160,
    height: 160,
    borderRadius: 80,
    justifyContent: 'center',
    alignItems: 'center',
    elevation: 8,
    shadowColor: '#000',
    shadowOpacity: 0.3,
    shadowRadius: 10,
    shadowOffset: { width: 0, height: 5 },
  },
  sosText: {
    color: '#fff',
    fontSize: 36,
    fontWeight: 'bold',
  },
});

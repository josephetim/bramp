// index.tsx
import React from 'react';
import { View, StyleSheet } from 'react-native';
import PinEntry from '../(auth)/PinEntry';

export default function App() {
  return (
    <View style={styles.container}>
        <PinEntry />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    backgroundColor: "#1E1E1E",
  },
})



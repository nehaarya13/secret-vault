// app/(tabs)/index.tsx

import React, { useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, SafeAreaView, Platform, StatusBar } from 'react-native';
import { router } from 'expo-router';
import { LinearGradient } from 'expo-linear-gradient'; // Install this if you haven't: npx expo install expo-linear-gradient

const CalculatorScreen = () => {
  const [input, setInput] = useState<string>('');
  const SECRET_PIN = '12345'; // Your secret PIN

  const handlePress = (value: string) => {
    // Navigate to the vault if secret PIN is entered
    if (value === '=' && input === SECRET_PIN) {
      router.push('/(tabs)/vault');
      setInput(''); // Clear input for next time
    } 
    // Basic calculator logic (can be expanded)
    else if (value === 'C') {
      setInput('');
    } else if (value === '<') { // New backspace button
      setInput(input.slice(0, -1));
    }
    else {
      setInput(input + value);
    }
  };

  const getButtonType = (button: string) => {
    if (button === 'C' || button === '<') return 'clear';
    if (['/', '*', '-', '+', '='].includes(button)) return 'operator';
    if (button === '0') return 'zero'; // For a wider zero button
    return 'number';
  };

  const buttons = [
    ['C', '<', '/', '*'],
    ['7', '8', '9', '-'],
    ['4', '5', '6', '+'],
    ['1', '2', '3', '='],
    ['0', '.'], // Zero will span 2 columns
  ];

  return (
    <LinearGradient
      colors={['#0f2027', '#203a43', '#2c5364']} // Deep space gradient
      style={styles.container}
    >
      <SafeAreaView style={styles.safeArea}>
        <StatusBar barStyle="light-content" />
        <View style={styles.displayContainer}>
          <Text style={styles.displayText}>{input || '0'}</Text>
        </View>
        <View style={styles.buttonsContainer}>
          {buttons.flat().map((button) => (
            <TouchableOpacity
              key={button}
              style={[
                styles.button,
                styles[`button_${getButtonType(button)}`],
                button === '0' && { width: '48%' }, // Special style for '0'
              ]}
              onPress={() => handlePress(button)}
            >
              <Text style={[
                styles.buttonText,
                styles[`buttonText_${getButtonType(button)}`],
              ]}>
                {button}
              </Text>
            </TouchableOpacity>
          ))}
        </View>
      </SafeAreaView>
    </LinearGradient>
  );
};

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
  },
  container: {
    flex: 1,
  },
  displayContainer: {
    flex: 2,
    justifyContent: 'flex-end',
    alignItems: 'flex-end',
    padding: 20,
    backgroundColor: 'transparent', // Transparent to show gradient
  },
  displayText: {
    fontSize: 72,
    fontWeight: '300',
    color: '#E0E0E0',
  },
  buttonsContainer: {
    flex: 3,
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-around', // Space out buttons evenly
    padding: 10,
  },
  button: {
    width: '23%', // Adjusted for spacing
    aspectRatio: 1, // Make buttons square
    borderRadius: 50, // More rounded buttons
    justifyContent: 'center',
    alignItems: 'center',
    margin: '1%', // Add margin for spacing
    elevation: 5, // Android shadow
    shadowColor: '#000', // iOS shadow
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.25,
    shadowRadius: 3.84,
  },
  button_number: {
    backgroundColor: '#3a4a58',
  },
  button_operator: {
    backgroundColor: '#ff9500',
  },
  button_clear: {
    backgroundColor: '#a5a5a5',
  },
  button_zero: {
    backgroundColor: '#3a4a58',
 
  },
  buttonText: {
    fontSize: 32,
    color: '#fff',
  },
  buttonText_clear: {
    color: '#000',
  },
  buttonText_operator: {
    color: '#fff',
  },
});

export default CalculatorScreen;
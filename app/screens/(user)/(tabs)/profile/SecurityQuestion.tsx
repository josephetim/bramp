import { Picker } from '@react-native-picker/picker';
import React, { useState } from 'react';
import {
    Dimensions,
    Platform,
    StyleSheet,
    Text,
    TextInput,
    TouchableOpacity,
    View,
} from 'react-native';

const { width } = Dimensions.get('window');

const SetSecurityQuestionScreen: React.FC = () => {
  const [question, setQuestion] = useState('');
  const [answer, setAnswer] = useState('');

  const isButtonDisabled = !question || !answer;

  return (
    <View style={styles.container}>
      {/* Header Section */}
      <View style={styles.header}>
        <View style={styles.backCircle}>
          <View style={styles.backIcon} />
        </View>
        <View style={styles.headerTextWrapper}>
          <Text style={styles.title}>Set security question</Text>
          <Text style={styles.subtitle}>
            This will be used to verify your identity when processing sensitive transactions.
          </Text>
        </View>
      </View>

      {/* Form Section */}
      <View style={styles.form}>
        <View style={styles.inputGroup}>
          <Text style={styles.label}>Security Question</Text>
          <View style={styles.pickerWrapper}>
            <Picker
              selectedValue={question}
              onValueChange={(value) => setQuestion(value)}
              style={styles.picker}
              dropdownIconColor="#04080B"
            >
              <Picker.Item label="Select a security question" value="" />
              <Picker.Item label="What is your pet’s name?" value="pet" />
              <Picker.Item label="What is your mother’s maiden name?" value="mother" />
              <Picker.Item label="What city were you born in?" value="city" />
            </Picker>
          </View>
        </View>

        <View style={styles.inputGroup}>
          <Text style={styles.label}>Your Answer</Text>
          <TextInput
            placeholder="Type your answer here"
            value={answer}
            onChangeText={setAnswer}
            style={styles.textInput}
            placeholderTextColor="#868B90"
          />
        </View>
      </View>

      {/* Button */}
      <TouchableOpacity
        style={[styles.button, isButtonDisabled && styles.buttonDisabled]}
        disabled={isButtonDisabled}
      >
        <Text style={styles.buttonText}>Set Question</Text>
      </TouchableOpacity>
    </View>
  );
};

export default SetSecurityQuestionScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    padding: 22,
    justifyContent: 'space-between',
  },
  header: {
    marginTop: 40,
  },
  backCircle: {
    width: 24,
    height: 24,
    borderRadius: 12,
    borderWidth: 0.5,
    borderColor: '#04080B',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 24,
  },
  backIcon: {
    width: 6,
    height: 11,
    backgroundColor: '#04080B',
  },
  headerTextWrapper: {
    gap: 8,
  },
  title: {
    fontSize: 24,
    fontWeight: '600',
    color: '#04080B',
    lineHeight: 34,
  },
  subtitle: {
    fontSize: 16,
    fontWeight: '400',
    color: '#04080B',
    lineHeight: 20,
  },
  form: {
    gap: 24,
  },
  inputGroup: {
    gap: 4,
  },
  label: {
    fontSize: 14,
    color: '#04080B',
    paddingHorizontal: 8,
  },
  pickerWrapper: {
    borderWidth: 0.5,
    borderColor: '#868B90',
    borderRadius: 8,
    overflow: 'hidden',
    paddingHorizontal: Platform.OS === 'ios' ? 0 : 8,
  },
  picker: {
    height: 50,
    width: '100%',
    color: '#868B90',
  },
  textInput: {
    height: 50,
    borderWidth: 0.5,
    borderColor: '#868B90',
    borderRadius: 8,
    paddingHorizontal: 12,
    fontSize: 16,
    color: '#04080B',
  },
  button: {
    height: 48,
    backgroundColor: '#04080B',
    borderRadius: 8,
    justifyContent: 'center',
    alignItems: 'center',
  },
  buttonDisabled: {
    backgroundColor: '#868B90',
  },
  buttonText: {
    color: '#fff',
    fontSize: 16,
  },
});

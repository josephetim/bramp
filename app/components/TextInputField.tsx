// components/StyledInput.tsx
import React, { ReactNode, useState } from 'react';
import { StyleSheet, TextInput, TextInputProps, View } from 'react-native';

interface StyledInputProps extends TextInputProps {
  suffix?: ReactNode;
}

const StyledInput = ({ suffix, ...props }: StyledInputProps) => {
  const [isFocused, setIsFocused] = useState(false);

  return (
    <View style={styles.container}>
      <TextInput
        {...props}
        style={[styles.input, isFocused && styles.focused, props.style]}
        onFocus={(e) => {
          setIsFocused(true);
          props.onFocus?.(e);
        }}
        onBlur={(e) => {
          setIsFocused(false);
          props.onBlur?.(e);
        }}
      />
      {suffix && <View style={styles.suffix}>{suffix}</View>}
    </View>
  );
};

export default StyledInput;

const styles = StyleSheet.create({
  container: {
    position: 'relative',
    justifyContent: 'center',
  },
  input: {
    height: 51,
    borderWidth: 0.5,
    borderRadius: 8,
    paddingHorizontal: 12,
    borderColor: '#868B90',
    backgroundColor: '#FFFFFF',
    color: '#000000',
  },
  focused: {
    borderColor: '#007337',
    backgroundColor: '#FBFEFC',
    color: '#000000',

  },
  suffix: {
    position: 'absolute',
    right: 12,
    top: 0,
    bottom: 0,
    justifyContent: 'center',
  },
});

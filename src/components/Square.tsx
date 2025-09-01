import React from 'react';
import { TouchableOpacity, Text } from 'react-native';
import { Player } from '../types/game';

interface SquareProps {
  value: Player;
  onPress: () => void;
  disabled?: boolean;
}

export const Square: React.FC<SquareProps> = ({ value, onPress, disabled = false }) => {
  return (
    <TouchableOpacity
      onPress={onPress}
      disabled={disabled || value !== null}
      style={{
        width: 80,
        height: 80,
        borderWidth: 2,
        borderColor: '#9ca3af',
        backgroundColor: 'white',
        alignItems: 'center',
        justifyContent: 'center',
        borderRadius: 8,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.1,
        shadowRadius: 4,
        elevation: 3,
        opacity: disabled || value !== null ? 0.5 : 1
      }}
      activeOpacity={0.7}
    >
      <Text style={{
        fontSize: 32,
        fontWeight: 'bold',
        color: value === 'X' ? '#2563eb' : value === 'O' ? '#dc2626' : 'transparent'
      }}>
        {value}
      </Text>
    </TouchableOpacity>
  );
};

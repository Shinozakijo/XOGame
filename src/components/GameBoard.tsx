import React, { useState, useEffect } from 'react';
import { View, Text, TouchableOpacity, Alert } from 'react-native';
import { Square } from './Square';
import { Board, Player, GameState } from '../types/game';

const INITIAL_BOARD: Board = Array(9).fill(null);

const WINNING_COMBINATIONS = [
  [0, 1, 2], [3, 4, 5], [6, 7, 8], 
  [0, 3, 6], [1, 4, 7], [2, 5, 8], 
  [0, 4, 8], [2, 4, 6] 
];

export const GameBoard: React.FC = () => {
  const [gameState, setGameState] = useState<GameState>({
    board: INITIAL_BOARD,
    currentPlayer: 'X',
    winner: null,
    isDraw: false,
    scores: {
      X: 0,
      O: 0,
      draws: 0
    }
  });

  // ตรวจสอบผู้ชนะ
  const checkWinner = (board: Board): Player => {
    for (const combination of WINNING_COMBINATIONS) {
      const [a, b, c] = combination;
      if (board[a] && board[a] === board[b] && board[a] === board[c]) {
        return board[a];
      }
    }
    return null;
  };

  // ตรวจสอบว่าเสมอหรือไม่
  const checkDraw = (board: Board): boolean => {
    return board.every(square => square !== null);
  };

  // จัดการเมื่อกดช่อง
  const handleSquarePress = (index: number) => {
    if (gameState.board[index] || gameState.winner) {
      return;
    }

    const newBoard = [...gameState.board];
    newBoard[index] = gameState.currentPlayer;

    const winner = checkWinner(newBoard);
    const isDraw = !winner && checkDraw(newBoard);

    if (winner) {
      const newScores = { ...gameState.scores };
      newScores[winner]++;
      
      setGameState({
        ...gameState,
        board: newBoard,
        winner,
        scores: newScores
      });
      
      Alert.alert('เกมจบ!', `ผู้เล่น ${winner} ชนะ! 🎉`);
    } else if (isDraw) {
      const newScores = { ...gameState.scores };
      newScores.draws++;
      
      setGameState({
        ...gameState,
        board: newBoard,
        isDraw: true,
        scores: newScores
      });
      
      Alert.alert('เกมจบ!', 'เสมอกัน! 🤝');
    } else {
      setGameState({
        ...gameState,
        board: newBoard,
        currentPlayer: gameState.currentPlayer === 'X' ? 'O' : 'X'
      });
    }
  };

  // รีเซ็ตเกม
  const resetGame = () => {
    setGameState({
      ...gameState,
      board: INITIAL_BOARD,
      currentPlayer: 'X',
      winner: null,
      isDraw: false
    });
  };

  // รีเซ็ตคะแนน
  const resetScores = () => {
    setGameState({
      ...gameState,
      board: INITIAL_BOARD,
      currentPlayer: 'X',
      winner: null,
      isDraw: false,
      scores: {
        X: 0,
        O: 0,
        draws: 0
      }
    });
  };

  return (
    <View style={{ 
      flex: 1, 
      backgroundColor: '#f3f4f6', 
      alignItems: 'center', 
      justifyContent: 'center',
      padding: 20
    }}>
      {/* หัวข้อเกม */}
      <Text style={{ 
        fontSize: 32, 
        fontWeight: 'bold', 
        color: '#1f2937', 
        marginBottom: 20 
      }}>
        XO Game
      </Text>

      {/* แสดงตาใคร */}
      {!gameState.winner && !gameState.isDraw && (
        <Text style={{ 
          fontSize: 20, 
          color: '#6b7280', 
          marginBottom: 20 
        }}>
          ตาของผู้เล่น: {' '}
          <Text style={{ 
            fontWeight: 'bold',
            color: gameState.currentPlayer === 'X' ? '#2563eb' : '#dc2626'
          }}>
            {gameState.currentPlayer}
          </Text>
        </Text>
      )}

      {/* คะแนน */}
      <View style={{ 
        flexDirection: 'row', 
        marginBottom: 30,
        backgroundColor: 'white',
        padding: 15,
        borderRadius: 12,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.1,
        shadowRadius: 4,
        elevation: 3
      }}>
        <View style={{ alignItems: 'center', marginHorizontal: 15 }}>
          <Text style={{ fontSize: 18, fontWeight: 'bold', color: '#2563eb' }}>X</Text>
          <Text style={{ fontSize: 24, fontWeight: 'bold' }}>{gameState.scores.X}</Text>
        </View>
        <View style={{ alignItems: 'center', marginHorizontal: 15 }}>
          <Text style={{ fontSize: 18, fontWeight: 'bold', color: '#6b7280' }}>เสมอ</Text>
          <Text style={{ fontSize: 24, fontWeight: 'bold' }}>{gameState.scores.draws}</Text>
        </View>
        <View style={{ alignItems: 'center', marginHorizontal: 15 }}>
          <Text style={{ fontSize: 18, fontWeight: 'bold', color: '#dc2626' }}>O</Text>
          <Text style={{ fontSize: 24, fontWeight: 'bold' }}>{gameState.scores.O}</Text>
        </View>
      </View>

      {/* กระดานเกม */}
      <View style={{ 
        backgroundColor: 'white',
        padding: 15,
        borderRadius: 12,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.1,
        shadowRadius: 4,
        elevation: 3,
        marginBottom: 30
      }}>
        <View>
          {[0, 1, 2].map(row => (
            <View key={row} style={{ flexDirection: 'row' }}>
              {[0, 1, 2].map(col => {
                const index = row * 3 + col;
                return (
                  <View key={index} style={{ margin: 2 }}>
                    <Square
                      value={gameState.board[index]}
                      onPress={() => handleSquarePress(index)}
                      disabled={!!gameState.winner || gameState.isDraw}
                    />
                  </View>
                );
              })}
            </View>
          ))}
        </View>
      </View>

      {/* ปุ่มควบคุม */}
      <View style={{ flexDirection: 'row', gap: 15 }}>
        <TouchableOpacity
          onPress={resetGame}
          style={{
            backgroundColor: '#059669',
            paddingHorizontal: 20,
            paddingVertical: 12,
            borderRadius: 8,
            shadowColor: '#000',
            shadowOffset: { width: 0, height: 2 },
            shadowOpacity: 0.1,
            shadowRadius: 4,
            elevation: 3
          }}
        >
          <Text style={{ color: 'white', fontSize: 16, fontWeight: 'bold' }}>
            เกมใหม่
          </Text>
        </TouchableOpacity>

        <TouchableOpacity
          onPress={resetScores}
          style={{
            backgroundColor: '#dc2626',
            paddingHorizontal: 20,
            paddingVertical: 12,
            borderRadius: 8,
            shadowColor: '#000',
            shadowOffset: { width: 0, height: 2 },
            shadowOpacity: 0.1,
            shadowRadius: 4,
            elevation: 3
          }}
        >
          <Text style={{ color: 'white', fontSize: 16, fontWeight: 'bold' }}>
            รีเซ็ตคะแนน
          </Text>
        </TouchableOpacity>
      </View>
    </View>
  );
};

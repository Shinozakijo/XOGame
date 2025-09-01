import { StatusBar } from 'expo-status-bar';
import { GameBoard } from './src/components/GameBoard';
import './global.css';

export default function App() {
  return (
    <>
      <GameBoard />
      <StatusBar style="auto" />
    </>
  );
}

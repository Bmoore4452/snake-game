import * as React from 'react';
import {
  SafeAreaView,
  StyleSheet,
  View,
  Text,
  Dimensions,
  Modal,
  TouchableOpacity,
} from 'react-native';
import { Colors } from '../styles/Colors';
import { Gesture, GestureDetector } from 'react-native-gesture-handler';
import { Coordinate, Direction } from '../types/Types';
import Snake from './Snake';
import { CheckGameOver } from '../utils/CheckGameOver';
import Fruit from './Fruit';
import { CheckEatsFood } from '../utils/CheckEatsFood';
import { RandomFoodPosition } from '../utils/RandomFoodPosition';
import Header from './Header';

const SNAKE_INITIAL_POSITION = [{ x: 5, y: 5 }];
const FOOD_INITIAL_POSITION = { x: 5, y: 20 };
const MOVE_INTERVAL = 50;
const SCORE_INCREMENT = 10;

// Grid size in pixels (each snake segment is positioned using this multiplier)
const GRID_SIZE = 10;
// Snake segment size in pixels
const SEGMENT_SIZE = 15;

export default function Game(): React.ReactElement {
  // Get screen dimensions
  const screenData = Dimensions.get('window');
  

  // Calculate game bounds dynamically
  const headerHeight = 80; // Reduced header height estimate
  const gameAreaWidth = screenData.width - 20; // Reduced padding estimate
  const gameAreaHeight = screenData.height - headerHeight - 90; // Balanced bottom padding

  const GAME_BOUNDS = {
    xMin: 0,
    xMax: Math.floor(gameAreaWidth / GRID_SIZE) - 2, // Just subtract 2 for safety margin
    yMin: 0,
    yMax: Math.floor(gameAreaHeight / GRID_SIZE) - 2, // Just subtract 2 for safety margin
  };

  // State variables for the game
  const [direction, setDirection] = React.useState<Direction>(Direction.RIGHT);
  const [snake, setSnake] = React.useState<Coordinate[]>(
    SNAKE_INITIAL_POSITION
  );
  const [food, setFood] = React.useState<Coordinate[]>([FOOD_INITIAL_POSITION]);
  const [isGameOver, setIsGameOver] = React.useState<boolean>(false);
  const [isPaused, setIsPaused] = React.useState<boolean>(false);

  const [score, setScore] = React.useState<number>(0);

  React.useEffect(() => {
    if (!isGameOver) {
      const intervalId = setInterval(() => {
        !isPaused && moveSnake();
      }, MOVE_INTERVAL);
      return () => clearInterval(intervalId); // Prevent memory leak
    }
  }, [snake, isGameOver, isPaused]);

  const moveSnake = () => {
    const snakeHead = snake[0];
    const newHead = { ...snakeHead }; // creating a copy of the head

    // Calculate new head position first
    switch (direction) {
      case Direction.UP:
        newHead.y -= 1;
        break;
      case Direction.DOWN:
        newHead.y += 1;
        break;
      case Direction.LEFT:
        newHead.x -= 1;
        break;
      case Direction.RIGHT:
        newHead.x += 1;
        break;
      default:
        break;
    }

    // Check game over with the NEW head position
    if (CheckGameOver(newHead, GAME_BOUNDS)) {
      setIsGameOver((prev) => !prev);
      return;
    }

    // If eats food, grow the snake

    if (CheckEatsFood(newHead, food[0], 2)) {
      setFood([RandomFoodPosition(GAME_BOUNDS.xMax, GAME_BOUNDS.yMax)]);
      setSnake([newHead, ...snake]);
      setScore(score + SCORE_INCREMENT);
    } else {
      setSnake([newHead, ...snake.slice(0, -1)]);
    }
  };

  const panGesture = Gesture.Pan().onUpdate((event) => {
    // handle pan gesture update here
    const { translationX, translationY } = event;
    console.log(`Pan gesture updated: X=${translationX}, Y=${translationY}`);
    if (Math.abs(translationX) > Math.abs(translationY)) {
      if (translationX > 0) {
        // moving right
        setDirection(Direction.RIGHT);
      } else {
        // moving left
        setDirection(Direction.LEFT);
      }
    } else {
      if (translationY > 0) {
        // moving down
        setDirection(Direction.DOWN);
      } else {
        // moving up
        setDirection(Direction.UP);
      }
    }
  });

  const pauseGame = () => {
    setIsPaused((prev) => !prev);
  };

  const reloadGame = () => {
    setIsGameOver(false);
    setSnake(SNAKE_INITIAL_POSITION);
    setFood([FOOD_INITIAL_POSITION]);
    setDirection(Direction.RIGHT);
    setScore(0);
    setIsPaused(false);
  };

  return (
    <GestureDetector gesture={panGesture}>
      <SafeAreaView style={styles.container}>
        <Header
          isPaused={isPaused}
          pauseGame={pauseGame}
          reloadGame={reloadGame}>
          <View>
            <Text style={styles.score}>Score: {score}</Text>
          </View>
        </Header>
        <View style={styles.boundaries}>
          <Snake snake={snake} />
          <Fruit
            x={food[0].x}
            y={food[0].y}
          />
        </View>

        {/* Game Over Modal */}
        <Modal
          animationType='fade'
          transparent={true}
          visible={isGameOver}
          onRequestClose={() => setIsGameOver(false)}>
          <View style={styles.modalOverlay}>
            <View style={styles.modalContent}>
              <Text style={styles.gameOverTitle}>Game Over!</Text>
              <Text style={styles.finalScore}>Final Score: {score}</Text>
              <TouchableOpacity
                style={styles.resetButton}
                onPress={reloadGame}>
                <Text style={styles.resetButtonText}>Play Again</Text>
              </TouchableOpacity>
            </View>
          </View>
        </Modal>
      </SafeAreaView>
    </GestureDetector>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.background,
  },
  boundaries: {
    flex: 1,
    borderColor: Colors.background,
    borderWidth: 12,
    borderBottomLeftRadius: 30,
    borderBottomRightRadius: 30,
    backgroundColor: Colors.secondary,
  },
  score: {
    color: Colors.text,
    fontSize: 18,
    fontWeight: 'bold',
  },
  // Modal styles
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.7)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  modalContent: {
    backgroundColor: Colors.background,
    padding: 30,
    borderRadius: 20,
    alignItems: 'center',
    minWidth: 250,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.25,
    shadowRadius: 3.84,
    elevation: 5,
  },
  gameOverTitle: {
    fontSize: 32,
    fontWeight: 'bold',
    color: Colors.text,
    marginBottom: 15,
  },
  finalScore: {
    fontSize: 20,
    color: Colors.text,
    marginBottom: 25,
  },
  resetButton: {
    backgroundColor: Colors.secondary,
    paddingHorizontal: 30,
    paddingVertical: 12,
    borderRadius: 25,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.25,
    shadowRadius: 3.84,
    elevation: 5,
  },
  resetButtonText: {
    color: Colors.background,
    fontSize: 18,
    fontWeight: 'bold',
  },
});

import { StyleSheet, View, Image } from 'react-native';
import { Coordinate } from '../types/Types';
import { Colors } from '../styles/Colors';

interface SnakeProps {
  snake: Coordinate[];
}

export default function Snake({ snake }: SnakeProps): React.ReactElement {
  return (
    <>
      {snake.map((segment: Coordinate, index: number) => {
        const segmentStyle = {
          left: segment.x * 10,
          top: segment.y * 10,
        };
        return (
          <Image
            key={index}
            source={require('../../assets/snake-segment.jpg')} // Add your custom snake image
            style={[styles.snake, segmentStyle]}
            resizeMode='contain'
          />
        );
      })}
    </> // Placeholder for Snake component rendering logic
  );
}

const styles = StyleSheet.create({
  snake: {
    width: 15,
    height: 15,
    borderRadius: 7.5, // Half of width/height to make it perfectly round
    position: 'absolute',
  },
});

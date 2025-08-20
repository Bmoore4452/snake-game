import { JSX } from 'react';
import { Colors } from '../styles/Colors';
import { Coordinate } from '../types/Types';
import { StyleSheet, View, Text, Image } from 'react-native';

export default function Fruit({ x, y }: Coordinate): JSX.Element {
  return (
    <Image
      source={require('../../assets/fruit.jpg')} // Add your custom fruit image
      style={[{ left: x * 10, top: y * 10 }, styles.fruit]}
      resizeMode='contain'
    />
  );
}

const styles = StyleSheet.create({
  fruit: {
    width: 20,
    height: 20,
    borderRadius: 10, // Half of width/height to make it perfectly round
    position: 'absolute',
  },
});

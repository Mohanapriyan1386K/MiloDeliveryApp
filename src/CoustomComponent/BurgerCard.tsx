import React from 'react';
import { View, Text, Image, StyleSheet, TouchableOpacity } from 'react-native';

interface BurgerCardProps {
  name?: string;
  restaurant?: string;
  price?: number;
  imageUrl?: any; // can be require(...) or remote URL
  onAdd: () => void;
}

const BurgerCard: React.FC<BurgerCardProps> = ({ name, restaurant, price, imageUrl, onAdd }) => {
  return (
    <View style={styles.card}>
      {imageUrl && <Image source={imageUrl} style={styles.image} />}
      <View style={styles.info}>
        <Text style={styles.name}>{name}</Text>
        <Text style={styles.restaurant}>{restaurant}</Text>
        <Text style={styles.price}>${price?.toFixed(2)}</Text>
      </View>
      <TouchableOpacity style={styles.addButton} onPress={onAdd}>
        <Text style={styles.addText}>+</Text>
      </TouchableOpacity>
    </View>
  );
};

const styles = StyleSheet.create({
  card: {
    width: 150,
    borderRadius: 12,
    backgroundColor: '#fff',
    elevation: 5,
    margin: 10,
    overflow: 'hidden',
    position: 'relative',
  },
  image: {
    width: '100%',
    height: 120,
    resizeMode: 'cover',
  },
  info: {
    padding: 12,
  },
  name: {
    fontSize: 16,
    fontWeight: '600',
  },
  restaurant: {
    fontSize: 14,
    color: '#777',
    marginVertical: 4,
  },
  price: {
    fontSize: 16,
    fontWeight: 'bold',
    marginTop: 4,
  },
  addButton: {
    position: 'absolute',
    bottom: 12,
    right: 12,
    backgroundColor: 'orange',
    borderRadius: 18,
    width: 36,
    height: 36,
    justifyContent: 'center',
    alignItems: 'center',
  },
  addText: {
    color: '#fff',
    fontSize: 24,
    lineHeight: 24,
  },
});

export default BurgerCard;

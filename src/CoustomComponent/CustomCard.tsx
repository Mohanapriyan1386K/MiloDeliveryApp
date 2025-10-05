import {
  View,
  Text,
  TouchableOpacity,
  Image,
  StyleSheet,
  ImageSourcePropType,
} from 'react-native';
import React from 'react';
import HorizontalMenu from './HorizontalMenu';
import { FlatList } from 'react-native-gesture-handler';
import HeaderRow from './HeaderRow';

interface CustomCardProps {
  name: string;
  tags: string;
  image: ImageSourcePropType;
  rating: string | number;
  delivery: string;
  time: string;
  ratingIcon: ImageSourcePropType;
  shipIcon: ImageSourcePropType;
  timeIcon: ImageSourcePropType;
  deatils: string;
  onPress?: () => void;
}

const CustomCard: React.FC<CustomCardProps> = ({
  name,
  tags,
  image,
  rating,
  delivery,
  time,
  ratingIcon,
  shipIcon,
  timeIcon,
  onPress,
  deatils,
}) => {
  return (
    <View>
      <TouchableOpacity
        style={styles.card}
        activeOpacity={0.8}
        onPress={onPress}
      >
        <Image source={image} style={styles.image} />
        <View style={styles.info}>
          <Text style={styles.title}>{name}</Text>
          <Text style={styles.tags}>{tags}</Text>
          {deatils && (
            <Text style={[styles.tags, { fontFamily: 'Arvo-Bold' }]}>
              {deatils}
            </Text>
          )}
          <View style={styles.row}>
            {/* Rating */}
            <Image source={ratingIcon} style={styles.icon} />
            <Text style={styles.rating}>{rating}</Text>

            {/* Delivery */}
            <Image
              source={shipIcon}
              style={[styles.icon, { marginLeft: 12 }]}
            />
            <Text style={styles.delivery}>{delivery}</Text>

            {/* Time */}
            <Image
              source={timeIcon}
              style={[styles.icon, { marginLeft: 12 }]}
            />
            <Text style={styles.time}>{time}</Text>
          </View>
        </View>
      </TouchableOpacity>
    </View>
  );
};

export default CustomCard;

const styles = StyleSheet.create({
  card: {
    borderRadius: 12,

    shadowOpacity: 0.1,

    marginHorizontal: 15,
  },
  image: {
    width: '100%',
    height: 180,
    borderTopLeftRadius: 12,
    borderTopRightRadius: 12,
  },
  info: {
    padding: 12,
  },
  title: {
    fontSize: 16,
    fontWeight: 'bold',
    marginBottom: 3,
  },
  tags: {
    color: 'gray',
    fontSize: 12,
    marginBottom: 5,
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 4,
  },
  icon: {
    width: 16,
    height: 16,
    resizeMode: 'contain',
  },
  rating: {
    marginLeft: 4,
    fontWeight: '600',
  },
  delivery: {
    marginLeft: 4,
    color: 'gray',
  },
  time: {
    marginLeft: 4,
    color: 'gray',
  },
});

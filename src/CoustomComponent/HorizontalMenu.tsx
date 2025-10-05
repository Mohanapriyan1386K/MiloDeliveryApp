import React from 'react';
import {
  ScrollView,
  TouchableOpacity,
  View,
  Image,
  Text,
  StyleSheet,
  ImageSourcePropType,
  ViewStyle,
  TextStyle,
} from 'react-native';

interface Item {
  id?: string | number;
  name?: string;
  image?: ImageSourcePropType;
}

interface HorizontalSelectorProps {
  data?: Item[];
  selectedId?: string | number | null;
  onSelect: (id: any) => void;
  selectColor?: string;
  unSelectColor?: string;
  textSelectColor?: string;
  textUnSelectColor?: string;
  itemStyle?: ViewStyle; // dynamic style for container
  selectedItemStyle?: ViewStyle; // additional style when selected
  textStyle?: TextStyle; // dynamic text style
  selectedTextStyle?: TextStyle;
  continerstyle?: ViewStyle; // additional text style when selected
}

const HorizontalMenu: React.FC<HorizontalSelectorProps> = ({
  data,
  selectedId,
  onSelect,
  selectColor = '#2196F3',
  unSelectColor = '#fff9f9d5',
  textSelectColor = '#fff',
  textUnSelectColor = '#000',
  itemStyle,
  selectedItemStyle,
  textStyle,
  selectedTextStyle,
  continerstyle,
}) => {
  return (
    <ScrollView
      horizontal
      showsHorizontalScrollIndicator={false}
      contentContainerStyle={[styles.scrollContainer, continerstyle]}
    >
      {data?.map(item => {
        const isSelected = selectedId === item.id;
        return (
          <TouchableOpacity
            key={item.id}
            activeOpacity={0.7}
            onPress={() => onSelect(item.id)}
          >
            <View
              style={[
                styles.itemContainer,
                itemStyle,
                { backgroundColor: isSelected ? selectColor : unSelectColor },
                isSelected && selectedItemStyle,
              ]}
            >
              {item.image && <Image source={item.image} style={styles.image} />}
              {item.name && (
                <Text
                  style={[
                    styles.text,
                    textStyle,
                    { color: isSelected ? textSelectColor : textUnSelectColor },
                    isSelected && selectedTextStyle,
                  ]}
                >
                  {item.name}
                </Text>
              )}
            </View>
          </TouchableOpacity>
        );
      })}
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  scrollContainer: {
    height: 70,
    alignItems: 'center',
    paddingHorizontal: 5,
  },
  itemContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 15,
    paddingVertical: 8,
    marginRight: 10,
    borderRadius: 50,
    elevation: 5,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.3,
    shadowRadius: 4,
  },
  image: {
    width: 30,
    height: 30,
    borderRadius: 25,
    marginRight: 10,
  },
  text: {
    fontSize: 16,
  },
});

export default HorizontalMenu;

import { View, Text, StyleSheet, TouchableOpacity, Image } from 'react-native';
import React, { useEffect, useState } from 'react';
import { Burger, RootStackParamList } from './Type';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Restaurant } from './Type';
import CustomCard from '../CoustomComponent/CustomCard';
import { imagesConstent } from '../Utility/Constents';
import CustomHeader from '../CoustomComponent/CustomHeader';
import HorizontalMenu from '../CoustomComponent/HorizontalMenu';
import { FlatList } from 'react-native-gesture-handler';
import BurgerCard from '../CoustomComponent/BurgerCard';

type HomeProps = NativeStackScreenProps<RootStackParamList, 'ResturntDeatilas'>;

const ResturntDeatilas = ({ navigation, route }: HomeProps) => {
  const [selectedId, setSelectedId] = useState('1');
  const data: Restaurant = route.params?.data;
  console.log(data.foods);
  function handlenavigate(): void {
    navigation.goBack();
  }

  function handleAdd(item: Burger): void {
    throw new Error('Function not implemented.');
  }

  const [loading, setLoading] = useState(false);

  // useEffect(() => {
  //   setLoading(true);
  //   setTimeout(() => {
  //     setLoading(false);
  //   }, 3000);
  // }, []);

  return (
    <SafeAreaView style={styles.container}>
      <CustomHeader
        Secondrhead="Resturnt View"
        menuImage={imagesConstent.Back}
        onMenuPress={handlenavigate}
        cartImage1={imagesConstent.More}
      />

      <CustomCard
        timeIcon={imagesConstent.Clock}
        image={data.image}
        delivery="Delivery"
        name={data.name}
        shipIcon={imagesConstent.Delivery}
        rating={data.rating}
        ratingIcon={imagesConstent.Rating}
        tags={data.tags.join(' • ')}
        time={data.time}
        deatils={data.Deatials}
      />

      <HorizontalMenu
        data={data.menus}
        selectedId={selectedId}
        onSelect={id => setSelectedId(id)}
        selectColor="#f58d1d"
        continerstyle={{ marginBottom: 200, height: 100, marginTop: 0 }}
        itemStyle={{ height: 50 }}
      />
      <Text style={{ fontSize: 20, paddingHorizontal: 20, marginTop: 10 }}>
        Burger(10)
      </Text>
      <FlatList
        data={data.foods}
        keyExtractor={item => item.id.toString()}
        numColumns={2}
        columnWrapperStyle={styles.row}
        contentContainerStyle={styles.flatListContent}
        renderItem={({ item }) => (
          <BurgerCard
            name={item.name}
            restaurant={item.restaurant}
            price={item.price}
            imageUrl={item.image}
            onAdd={() => handleAdd(item)}
          />
        )}
      />
    </SafeAreaView>
  );
};

export default ResturntDeatilas;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 5,
    backgroundColor: '#fffcfcc5',
  },

  box: {
    width: 100,
    height: 100,
    marginRight: 10,
    backgroundColor: 'lightblue',
    justifyContent: 'center',
    alignItems: 'center',
    borderRadius: 10,
  },
  Cardcontainer: {
    flex: 1,
    padding: 5,
    backgroundColor: '#fff', // Changed to valid hex
  },
  row: {
    marginTop:20,
    justifyContent: 'space-between',
    marginBottom: 10,
  },
  flatListContent: {
    paddingBottom: 20,
  },
});

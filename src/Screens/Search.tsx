import { View, Text, Image, StyleSheet, FlatList } from 'react-native';
import React, { useState } from 'react';
import { RootStackParamList } from './Type';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { SafeAreaView } from 'react-native-safe-area-context';
import CustomHeader from '../CoustomComponent/CustomHeader';
import { imagesConstent, foodArray, FlatListData, foodsList } from '../Utility/Constents';
import CustomSearchBox from '../CoustomComponent/CustomSearchBox';
import { useFormik } from 'formik';
import HeaderRow from '../CoustomComponent/HeaderRow';
import HorizontalMenu from '../CoustomComponent/HorizontalMenu';
import BurgerCard from '../CoustomComponent/BurgerCard';

type HomeProps = NativeStackScreenProps<RootStackParamList, 'Search'>;

const Search = ({ navigation }: HomeProps) => {
  const [selectedId, setSelectedId] = useState('1');
  const defaultValues = { search: '' };
  const formik = useFormik({
    initialValues: defaultValues,
    onSubmit: () => {},
  });

  const { values, setFieldValue } = formik;

  const handlenavigeteback = () => {
    navigation.goBack();
  };

  return (
    <SafeAreaView style={styles.container}>
      {/* Fixed Top Section */}
      <View style={styles.topSection}>
        <CustomHeader
          Secondrhead="Search"
          onMenuPress={handlenavigeteback}
          menuImage={imagesConstent.Back}
          cartImage={imagesConstent.AddToCart}
          cartCount={5}
        />

        <CustomSearchBox
          containerStyle={{ backgroundColor: '#e7eaeeff' }}
          value={values.search}
          onChangeText={text => setFieldValue('search', text)}
          searchImage={imagesConstent.Search}
          clearImage={imagesConstent.Clear}
          onClear={() => setFieldValue('search', '')}
          placeholder="Search dishes, restaurants"
        />

        <HeaderRow
          title="Recent Keywords"
          buttonText=" "
          headerstyle={{ fontWeight: '500', fontSize: 18 }}
        />

        <HorizontalMenu
          data={foodArray}
          selectedId={selectedId}
          onSelect={id => setSelectedId(id)}
          selectColor="white"
          selectedTextStyle={{ color: 'black' }}
        />

        <HeaderRow
          title="Suggested Restaurants"
          buttonText=" "
          headerstyle={{ fontWeight: '500', fontSize: 18 }}
        />
      </View>

      {/* Scrollable FlatList */}
      <FlatList
        data={FlatListData}
        keyExtractor={item => item.id.toString()}
        contentContainerStyle={styles.flatListContent}
        renderItem={({ item, index }) => {
          if (index >= 3) return null;
            function handleAdd(item: { id: number; name: string; restaurant: string; price: number; currency: string; image: any; ingredients: string[]; available: boolean; }): void {
                throw new Error('Function not implemented.');
            }

          return (
            <View>
              <View style={styles.itemBox}>
                <Image
                  style={{ width: 90, height: 70, borderRadius: 20 }}
                  source={item.image}
                />
                <View>
                  <Text>{item.name}</Text>
                  <View
                    style={{
                      display: 'flex',
                      flexDirection: 'row',
                      alignItems: 'center',
                      gap: 5,
                    }}
                  >
                    <Image
                      source={imagesConstent.Rating}
                      style={{ width: 25, height: 25 }}
                    />
                    <Text>{item.rating}</Text>
                  </View>
                </View>
              </View>
              <View
                style={{
                  borderBottomWidth: 1,
                  borderBottomColor: '#ccc',
                  marginVertical: 4,
                }}
              />
              <View style={{marginTop:10}} >
              <FlatList
                data={foodsList}
                keyExtractor={item => item.id.toString()}
                numColumns={2}
                columnWrapperStyle={styles.row}
                contentContainerStyle={styles.flatListContent1}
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

              </View>
            </View>
          );
        }}
      />
    </SafeAreaView>
  );
};

export default Search;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
  },
  topSection: {
    marginHorizontal: 20,
    paddingBottom: 10,
    backgroundColor: '#fff', // keep sticky part background
  },
  flatListContent: {
    paddingHorizontal: 20,
    paddingBottom: 20,
  },
    flatListContent1: {
    marginTop:10,
    paddingHorizontal: 20,
    paddingBottom: 20,
  },
  itemBox: {
    gap: 20,
    marginBottom: 10,
    display: 'flex',
    flexDirection: 'row',
    alignItems: 'center',
  },
    row: {
    marginTop:20,
    justifyContent: 'space-between',
    marginBottom: 10,
  },
});

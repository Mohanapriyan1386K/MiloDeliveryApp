import React, { useEffect, useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  Image,
  TouchableOpacity,
  Alert,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import CustomHeader from '../CoustomComponent/CustomHeader';
import {
  imagesConstent,
  foodData,
  FlatListData,
  restaurants,
} from '../Utility/Constents';
import CustomSearchBox from '../CoustomComponent/CustomSearchBox';
import { useFormik } from 'formik';
import CustomButton from '../CoustomComponent/CustomButton';
import CustomFlatList from '../CoustomComponent/CustomFlatList';
import HorizontalMenu from '../CoustomComponent/HorizontalMenu';
import HeaderRow from '../CoustomComponent/HeaderRow';
import { useNavigation } from '@react-navigation/native';
import { RootStackParamList } from './Type';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import CustomModal from '../CoustomComponent/CustomModal';
import SidebarMenu from '../CoustomComponent/SidebarMenu';
import Loader from '../CoustomComponent/Loader';

type HomeProps = NativeStackScreenProps<RootStackParamList, 'Menu'>;
export default function Menu({ navigation }: HomeProps) {
  const [selectedId, setSelectedId] = useState('1');
  const [menuVisible, setMenuVisible] = useState(false);
  const [showOffer, setShowOffer] = useState(false);
  const defaultValues = { search: '' };
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    setTimeout(() => setShowOffer(true), 1000); // show after 1 sec
  }, []);

  // useEffect(() => {
  //   setLoading(true);
  //   setTimeout(() => {
  //     setLoading(false);
  //   }, 3000);
  // }, []);

  const formik = useFormik({
    initialValues: defaultValues,
    onSubmit: () => {},
  });

  function handlenavigateAddtocart() {
    navigation.navigate('Addtocart');
  }
  const { values, setFieldValue } = formik;
  function handleNavigate(data: any) {
    navigation.navigate('ResturntDeatilas', { data }); // You can also pass data if needed
  }

  function handleNavigtessearch() {
    navigation.navigate('Search');
  }
  const handleMenuPress = () => {
    console.log('Menu pressed'); // your callback
    setMenuVisible(true); // show sidebar
  };

  return (
    <SafeAreaView style={styles.container}>
      <SidebarMenu
        visible={menuVisible}
        onClose={() => setMenuVisible(false)}
      />
      <CustomHeader
        location="SNS KALVI NAGAR COIMBATORE"
        // Secondrhead='SEARCH'
        cartCount={3}
        onMenuPress={handleMenuPress}
        onLocationPress={() => console.log('Location pressed')}
        onCartPress={handlenavigateAddtocart}
        menuImage={imagesConstent.MenuIcon}
        cartImage={imagesConstent.AddToCart}
        headerText="DELIVERY TO"
      />
      <View style={{ marginTop: 20 }}>
        <Text style={{ fontFamily: 'Poppins-Black', paddingHorizontal: 20 }}>
          HI MOHANPRIYAN ,{' '}
          <Text style={{ fontFamily: 'Anton-Regular' }}>Good Afternoon</Text>
        </Text>
        <View style={{ marginTop: 20 }}>
          <CustomSearchBox
            value={values.search}
            onChangeText={text => setFieldValue('search', text)}
            searchImage={imagesConstent.Search}
            clearImage={imagesConstent.Clear}
            onClear={() => setFieldValue('search', '')}
            placeholder="Seacrch dishes, rdeedesturant"
            onpress={handleNavigtessearch}
          />
        </View>
        <HeaderRow
          buttonText="See All"
          imageSource={imagesConstent.RightBack}
          title="Sea All Categories"
        />
        <View>
          <HorizontalMenu
            data={foodData}
            selectedId={selectedId}
            onSelect={id => setSelectedId(id)}
            selectColor="#ffd27c"
          />
        </View>
        <HeaderRow
          buttonText="See All"
          imageSource={imagesConstent.RightBack}
          title="Sea All Resturant"
        />
        <CustomFlatList
          ratingIcon={imagesConstent.Rating}
          data={restaurants}
          shipIcon={imagesConstent.Delivery}
          timeIcon={imagesConstent.Clock}
          onPressItem={data => {
            handleNavigate(data);
          }}
        />
      </View>
      <CustomModal
        visible={showOffer}
        onClose={() => setShowOffer(false)}
        title="Hurry Offers!"
        message="Flat 30% OFF on all burgers today only."
        Codes="#9C8H99"
      />
      <Loader visible={loading} message="Loading data..." />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 10,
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
});

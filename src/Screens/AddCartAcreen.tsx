import {
  View,
  Text,
  FlatList,
  Image,
  StyleSheet,
  TouchableOpacity,
} from 'react-native';
import React, { useEffect, useState } from 'react';
import { SafeAreaView } from 'react-native-safe-area-context';
import CustomHeader from '../CoustomComponent/CustomHeader';
import { FlatListData, imagesConstent } from '../Utility/Constents';
import { RootStackParamList } from './Type';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import CustomButton from '../CoustomComponent/CustomButton';
import Loader from '../CoustomComponent/Loader';

type HomeProps = NativeStackScreenProps<RootStackParamList, 'Addtocart'>;

const AddCartAcreen = ({ navigation }: HomeProps) => {
  const [cartItems, setCartItems] = useState(
    FlatListData.slice(0, 10).map(item => ({ ...item, qty: 1 })),
  );

  const handleRemove = (id: number) => {
    setCartItems(prev => prev.filter(item => Number(item.id) !== id));
  };

  const handleIncrease = (id: number) => {
    setCartItems(prev =>
      prev.map(item =>
        Number(item.id) === id ? { ...item, qty: item.qty + 1 } : item,
      ),
    );
  };

  const handleDecrease = (id: number) => {
    setCartItems(prev =>
      prev.map(item =>
        Number(item.id) === id && item.qty > 1
          ? { ...item, qty: item.qty - 1 }
          : item,
      ),
    );
  };
  const [loading, setLoading] = useState(false);
  useEffect(() => {
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
    }, 1000);
  }, []);

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: '#121223' }}>
      <Loader visible={loading} message="Loading data..." />
      <View
        style={{ flex: 1, backgroundColor: '#121223', paddingHorizontal: 15 }}
      >
        {/* Header */}
        <CustomHeader
          menuImage={imagesConstent.Backiconwhite}
          MenuIcon={{ backgroundColor: '#2a2a39' }}
          Secondrhead="Cart"
          onMenuPress={() => navigation.goBack()}
          rightText="Done"
          righttextstyle={{
            textDecorationLine: 'underline',
            textDecorationColor: '#087656',
            color: '#087656',
            fontSize: 20,
          }}
        />

        {/* Cart Items */}
        <FlatList
          data={cartItems}
          keyExtractor={item => item.id.toString()}
          contentContainerStyle={styles.flatListContent}
          renderItem={({ item }) => (
            <View style={styles.itemBox}>
              {/* Image */}
              <Image style={styles.foodImage} source={item.image} />

              {/* Info + cancel */}
              <View style={styles.itemContent}>
                <View style={styles.itemTopRow}>
                  <View>
                    <Text style={styles.foodName}>{item.name}</Text>
                    <Text style={styles.foodPrice}>{`$ ${item.price}`}</Text>
                  </View>
                  <TouchableOpacity
                    onPress={() => handleRemove(Number(item.id))}
                  >
                    <Image
                      source={imagesConstent.cancel}
                      style={styles.cancelIcon}
                    />
                  </TouchableOpacity>
                </View>

                {/* Quantity controls (DOWN SIDE) */}
                <View style={styles.qtyBox}>
                  <TouchableOpacity
                    onPress={() => handleDecrease(Number(item.id))}
                  >
                    <Text style={styles.qtyButton}>-</Text>
                  </TouchableOpacity>

                  <Text style={styles.qtyText}>{item.qty}</Text>

                  <TouchableOpacity
                    onPress={() => handleIncrease(Number(item.id))}
                  >
                    <Text style={styles.qtyButton}>+</Text>
                  </TouchableOpacity>
                </View>
              </View>
            </View>
          )}
        />

        <View style={styles.bottomOverlay}>
          {/* Delivery Address */}
          <View style={styles.addressRow}>
            <Text style={styles.addressLabel}>DELIVERY ADDRESS</Text>
            <TouchableOpacity>
              <Text style={styles.editText}>EDIT</Text>
            </TouchableOpacity>
          </View>
          <Text style={styles.addressValue}>2118 Thornridge Cir. Syracuse</Text>

          {/* Total + Breakdown */}
          <View style={styles.totalRow}>
            <Text style={styles.totalLabel}>TOTAL:</Text>
            <View
              style={{
                flexDirection: 'row',
                alignItems: 'center',
                gap: 10,
              }}
            >
              <Text style={styles.totalValue}>$96</Text>
              <TouchableOpacity>
                <Text style={styles.breakdownText}>Breakdown</Text>
              </TouchableOpacity>
            </View>
          </View>

          {/* Place Order Button */}
          <CustomButton title="PLACEORDER" backgroundColor="#ff7622" onPress={()=>navigation.navigate("Payment")} />
        </View>
      </View>
    </SafeAreaView>
  );
};

export default AddCartAcreen;

const styles = StyleSheet.create({
  flatListContent: {
    paddingBottom: 5,
  },
  itemBox: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    marginBottom: 10,
    backgroundColor: '#2a2a39',
    borderRadius: 12,
    padding: 10,
    gap: 15,
  },
  foodImage: {
    width: 80,
    height: 80,
    borderRadius: 10,
  },
  itemContent: {
    flex: 1,
    flexDirection: 'column',
    justifyContent: 'space-between',
  },
  itemTopRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  foodName: {
    color: 'white',
    fontSize: 16,
    fontWeight: '600',
  },
  foodPrice: {
    color: '#ccc',
    fontSize: 14,
    marginTop: 2,
  },
  cancelIcon: {
    width: 25,
    height: 25,
  },
  qtyBox: {
    marginTop: 10,
    flexDirection: 'row',
    alignItems: 'center',
    alignSelf: 'flex-end',
    gap: 15,
    backgroundColor: '#333',
    borderRadius: 8,
    paddingHorizontal: 10,
    paddingVertical: 5,
  },
  qtyButton: {
    fontSize: 18,
    color: '#fff',
    fontWeight: 'bold',
  },
  qtyText: {
    fontSize: 16,
    color: '#fff',
    fontWeight: '600',
  },
  bottomOverlay: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    backgroundColor: '#fff',
    borderTopLeftRadius: 20,
    borderTopRightRadius: 20,
    padding: 20,
    shadowColor: '#000',
    shadowOpacity: 0.15,
    shadowRadius: 10,
    elevation: 10,
  },
  addressRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  addressLabel: {
    fontSize: 12,
    color: '#999',
    fontWeight: '600',
  },
  editText: {
    color: '#ff6600',
    fontSize: 14,
    fontWeight: '600',
  },
  addressValue: {
    marginTop: 5,
    fontSize: 14,
    fontWeight: '500',
    color: '#333',
  },
  totalRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginVertical: 15,
  },
  totalLabel: {
    fontSize: 16,
    fontWeight: '700',
    color: '#333',
  },
  totalValue: {
    fontSize: 18,
    fontWeight: '700',
    color: '#000',
  },
  breakdownText: {
    fontSize: 14,
    color: '#ff6600',
    textDecorationLine: 'underline',
  },
  placeOrderBtn: {
    backgroundColor: '#ff6600',
    borderRadius: 12,
    paddingVertical: 14,
    alignItems: 'center',
  },
  placeOrderText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '700',
  },
});

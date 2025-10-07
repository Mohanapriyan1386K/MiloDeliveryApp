import React, { useState } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  Image,
  Dimensions,
} from 'react-native';
import Ionicons from 'react-native-vector-icons/Ionicons';
import { imagesConstent } from '../Utility/Constents';
import CustomHeader from '../CoustomComponent/CustomHeader';
import CustomButton from '../CoustomComponent/CustomButton';
import { RootStackParamList } from './Type';
import { NativeStackScreenProps } from '@react-navigation/native-stack';

type HomeProps = NativeStackScreenProps<RootStackParamList, 'Payment'>;
const PaymentScreen = ({navigation,route}:HomeProps) => {
  const [selectedMethod, setSelectedMethod] = useState('Mastercard');

  const paymentMethods = [
    {
      id: 'Cash',
      label: 'Cash',
      icon: require('../../assets/Image/png/cashondelivery.png'),
    },
    {
      id: 'Visa',
      label: 'Visa',
      icon: require('../../assets/Image/png/visa.png'),
    },
    {
      id: 'Mastercard',
      label: 'Mastercard',
      icon: require('../../assets/Image/png/master.png'),
    },
    {
      id: 'Paypal',
      label: 'Paypal',
      icon: require('../../assets/Image/png/paypal.png'),
    },
  ];

  const { width } = Dimensions.get('window');
  const CARD_WIDTH = Math.min(320, width * 0.8);
  const CARD_HEIGHT = 160;

  return (
    <View style={styles.container}>
      <CustomHeader menuImage={imagesConstent.Back} Secondrhead="Payment" onMenuPress={()=>navigation.goBack()} />
      {/* Payment Methods Row */}
      <View style={styles.methodsRow}>
        {paymentMethods.map(method => (
          <TouchableOpacity
            key={method.id}
            style={[
              styles.methodButton,
              selectedMethod === method.id && styles.selectedMethod,
            ]}
            onPress={() => setSelectedMethod(method.id)}
          >
            <Image
              source={method.icon}
              style={{ width: 50, height: 50, resizeMode: 'contain' }}
            />
            <Text
              style={[
                styles.methodText,
                selectedMethod === method.id && styles.selectedText,
              ]}
            >
              {method.label}
            </Text>
          </TouchableOpacity>
        ))}
      </View>

      {/* Card Section */}
      <View style={styles.cardContainer}>
        {selectedMethod === 'Mastercard' ? (
          <>
            <View style={styles.masterCardBox}>
              <Image
                source={imagesConstent.mastercard}
                style={styles.cardImage}
              />
              <Text style={styles.noCardTitle}>No master card added</Text>
              <Text style={styles.noCardSubtitle}>
                You can add a mastercard and save it for later
              </Text>
            </View>

            <CustomButton
              variant="outlined"
              borderColor="orange"
              title="+ ADD NEW"
              onPress={()=>navigation.navigate("AddNewCard")}
            />
          </>
        ) : (
          <Text style={{ textAlign: 'center', color: '#555', marginTop: 30 }}>
            {selectedMethod} payment option coming soon...
          </Text>
        )}
      </View>

      {/* Total and Pay Button */}
      <View style={styles.footer}>
        <Text style={styles.totalText}>TOTAL:</Text>
        <Text style={styles.amount}>$96</Text>
      </View>

      <CustomButton backgroundColor='#ff7622' title='Payment & Confirm' />
    </View>
  );
};

export default PaymentScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    padding: 20,
  },
  methodsRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginVertical: 10,
  },
  methodButton: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 10,
    paddingHorizontal: 12,
    borderRadius: 10,
    backgroundColor: '#f3f4f6',
  },
  selectedMethod: {
    borderWidth: 2,
    borderColor: '#FF7B00',
    backgroundColor: '#fff7ef',
  },
  methodText: {
    fontSize: 12,
    marginTop: 5,
    color: '#9ca3af',
  },
  selectedText: {
    color: '#FF7B00',
    fontWeight: '600',
  },
  cardContainer: {
    backgroundColor: '#f9fafb',
    borderRadius: 12,
    padding: 20,
    marginVertical: 20,
    alignItems: 'center',
  },
  masterCardBox: {
    alignItems: 'center',
    marginBottom: 20,
  },
  cardImage: {
    width: 100,
    height: 60,
    resizeMode: 'contain',
    marginBottom: 15,
  },
  noCardTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#333',
  },
  noCardSubtitle: {
    fontSize: 13,
    color: '#888',
    textAlign: 'center',
    marginTop: 4,
  },
  addNewBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#FF7B00',
    borderRadius: 10,
    paddingVertical: 8,
    paddingHorizontal: 15,
  },
  addNewText: {
    color: '#FF7B00',
    fontWeight: '600',
    marginLeft: 5,
  },
  footer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 'auto',
    marginBottom: 10,
  },
  totalText: {
    fontSize: 16,
    color: '#888',
    fontWeight: '600',
  },
  amount: {
    fontSize: 18,
    fontWeight: '700',
    color: '#000',
  },
  payButton: {
    backgroundColor: '#FF7B00',
    paddingVertical: 15,
    borderRadius: 10,
    alignItems: 'center',
  },
  payButtonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '700',
  },
});

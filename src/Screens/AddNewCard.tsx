import { View, Text, StyleSheet, ToastAndroid } from 'react-native';
import React, { useState } from 'react';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { RootStackParamList } from './Type';
import CustomHeader from '../CoustomComponent/CustomHeader';
import { imagesConstent } from '../Utility/Constents';
import CustomInput from '../CoustomComponent/CustomInput';
import CustomButton from '../CoustomComponent/CustomButton';
import { useFormik } from 'formik';
import * as Yup from 'yup';
import Loader from '../CoustomComponent/Loader';

type HomeProps = NativeStackScreenProps<RootStackParamList, 'AddNewCard'>;

const AddNewCard = ({ navigation }: HomeProps) => {
  const validationSchema = Yup.object().shape({
    cardHolder: Yup.string().required('Card Holder Name is required'),
    cardNumber: Yup.string()
      .matches(/^\d{16}$/, 'Card Number must be 16 digits')
      .required('Card Number is required'),
    expiry: Yup.string()
      .matches(/^(0[1-9]|1[0-2])\/\d{2}$/, 'Expiry must be in MM/YY format')
      .required('Expiry Date is required'),
    cvv: Yup.string()
      .matches(/^\d{3}$/, 'CVV must be 3 digits')
      .required('CVV is required'),
  });

  const [loading, setLoading] = useState(false);
  const formik = useFormik({
    initialValues: { cardHolder: '', cardNumber: '', expiry: '', cvv: '' },
    validationSchema,
    onSubmit: values => {
      ToastAndroid.show('Card Added Successfully!', ToastAndroid.SHORT);
      setLoading(true);
      setTimeout(() => {
        setLoading(false);
         navigation.goBack();
      }, 2000);
     
    },
  });

  const formatCardNumber = (number: string) => {
    return number
      .replace(/\D/g, '')
      .slice(0, 16)
      .replace(/(\d{4})/g, '$1 ')
      .trim();
  };

  const handleCardChange = (text: string) => {
    const cleaned = text.replace(/\D/g, '').slice(0, 16);
    formik.setFieldValue('cardNumber', cleaned);
  };

  const handleExpiryChange = (text: string) => {
    const cleaned = text.replace(/\D/g, '').slice(0, 4);
    if (cleaned.length > 2) {
      formik.setFieldValue(
        'expiry',
        cleaned.slice(0, 2) + '/' + cleaned.slice(2),
      );
    } else {
      formik.setFieldValue('expiry', cleaned);
    }
  };

  const handleCvvChange = (text: string) => {
    const cleaned = text.replace(/\D/g, '').slice(0, 3);
    formik.setFieldValue('cvv', cleaned);
  };

  return (
    <View style={{ flex: 1, backgroundColor: '#fff', paddingHorizontal: 10 }}>
      <CustomHeader menuImage={imagesConstent.close} Secondrhead="Add Card" />
       <Loader visible={loading} message="Wait.." />
      <View style={styles.container}>
        {/* Card Holder Name */}
        <Text style={styles.label}>CARD HOLDER NAME</Text>
        <CustomInput
          placeholder="Enter your name"
          inputStyle={styles.input}
          containerStyle={{ backgroundColor: '#f0f5fa' }}
          value={formik.values.cardHolder}
          onChangeText={formik.handleChange('cardHolder')}
          onBlur={formik.handleBlur('cardHolder')}
        />
        {formik.touched.cardHolder && formik.errors.cardHolder && (
          <Text style={styles.error}>{formik.errors.cardHolder}</Text>
        )}

        {/* Card Number */}
        <Text style={styles.label}>CARD NUMBER</Text>
        <CustomInput
          placeholder="1234 5678 9012 3456"
          inputStyle={styles.input}
          containerStyle={{ backgroundColor: '#f0f5fa' }}
          value={formatCardNumber(formik.values.cardNumber)}
          onChangeText={handleCardChange}
          onBlur={formik.handleBlur('cardNumber')}
          maxLength={19}
          inputMode="numeric"
        />
        {formik.touched.cardNumber && formik.errors.cardNumber && (
          <Text style={styles.error}>{formik.errors.cardNumber}</Text>
        )}

        {/* Expiry & CVV */}
        <View style={styles.row}>
          <View style={styles.halfInputContainer}>
            <Text style={styles.label}>EXPIRY DATE</Text>
            <CustomInput
              placeholder="MM/YY"
              inputStyle={styles.input}
              containerStyle={{ backgroundColor: '#f0f5fa' }}
              value={formik.values.expiry}
              onChangeText={handleExpiryChange}
              onBlur={formik.handleBlur('expiry')}
              maxLength={5}
              inputMode="numeric"
            />
            {formik.touched.expiry && formik.errors.expiry && (
              <Text style={styles.error}>{formik.errors.expiry}</Text>
            )}
          </View>

          <View style={styles.halfInputContainer}>
            <Text style={styles.label}>CVV</Text>
            <CustomInput
              placeholder="123"
              inputStyle={styles.input}
              containerStyle={{ backgroundColor: '#f0f5fa' }}
              value={formik.values.cvv}
              onChangeText={handleCvvChange}
              onBlur={formik.handleBlur('cvv')}
              maxLength={3}
              inputMode="numeric"
              secureTextEntry
            />
            {formik.touched.cvv && formik.errors.cvv && (
              <Text style={styles.error}>{formik.errors.cvv}</Text>
            )}
          </View>
        </View>
      </View>

      {/* Submit Button */}
      <View
        style={{
          position: 'absolute',
          bottom: 0,
          left: 20,
          right: 20,
          marginBottom: 20,
        }}
      >
        <CustomButton
          title="Add & Make Payment"
          backgroundColor="#ff7622"
          onPress={formik.handleSubmit}
          disabled={!formik.isValid || !formik.dirty}
        />
      </View>
    </View>
  );
};

export default AddNewCard;

const styles = StyleSheet.create({
  container: {
    paddingHorizontal: 20,
    marginTop: 40,
    gap: 10,
  },
  label: {
    fontSize: 14,
    color: 'gray',
    marginBottom: 5,
  },
  input: {
    fontSize: 16,
    paddingVertical: 8,
    color: '#000',
    height: 60,
  },
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  halfInputContainer: {
    width: '48%',
  },
  error: {
    color: 'red',
    fontSize: 12,
    marginTop: 2,
  },
});

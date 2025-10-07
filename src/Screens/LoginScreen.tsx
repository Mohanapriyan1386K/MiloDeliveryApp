import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TextInput,
  TouchableOpacity,
  ScrollView,
  KeyboardAvoidingView,
  Platform,
  Alert,
} from 'react-native';
import { Formik } from 'formik';
import * as Yup from 'yup';
import CustomInput from '../CoustomComponent/CustomInput';
import { imagesConstent } from '../Utility/Constents';
import { RootStackParamList } from './Type';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import CustomButton from '../CoustomComponent/CustomButton';

// Validation schema
const LoginSchema = Yup.object().shape({
  email: Yup.string().email('Invalid email').required('Email is required'),
  password: Yup.string().min(6, 'Password too short').required('Password is required'),
});

type HomeProps = NativeStackScreenProps<RootStackParamList, 'Login'>;
export default function LoginScreen({navigation,route}:HomeProps) {
  const [showPassword, setShowPassword] = useState(false);

  const handleLogin = (values: { email: string; password: string }) => {
      if(values.email==="mohan123@gmail.com" && values.password=="123456"){
        navigation.navigate("Home")  
      }
  };

  return (
    <KeyboardAvoidingView
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}
      style={{ flex: 1 }}
    >
      <ScrollView contentContainerStyle={styles.container}>
        <View style={styles.card}>
          <Text style={styles.title}>Log In</Text>
          <Text style={styles.subtitle}>Please sign in to your existing account</Text>

          <Formik
            initialValues={{ email: '', password: '' }}
            validationSchema={LoginSchema}
            onSubmit={handleLogin}
          >
            {({ handleChange, handleBlur, handleSubmit, values, errors, touched }) => (
              <View style={styles.form}>
                <Text style={styles.label}>Email</Text>
                <CustomInput
                  placeholder="example@gmail.com"
                  keyboardType="email-address"
                  autoCapitalize="none"
                  onChangeText={handleChange('email')}
                  onBlur={handleBlur('email')}
                  value={values.email}
                />
                {errors.email && touched.email && (
                  <Text style={styles.error}>{errors.email}</Text>
                )}

                <Text style={styles.label}>Password</Text>
                <View style={styles.passwordContainer}>
                  <CustomInput
                    placeholder="Enter password"
                    secureTextEntry={!showPassword}
                    onChangeText={handleChange('password')}
                    onBlur={handleBlur('password')}
                    value={values.password}
                    scrollEnabled
                  />
                </View>
                {errors.password && touched.password && (
                  <Text style={styles.error}>{errors.password}</Text>
                )}

                <View style={styles.bottomRow}>
                  <TouchableOpacity>
                    <Text style={styles.forgot}>Forgot Password?</Text>
                  </TouchableOpacity>
                </View>

                <CustomButton title='LogIn' backgroundColor='#ff7622' onPress={handleSubmit as any}/>

                <View style={styles.signupRow}>
                  <Text>Don't have an account? </Text>
                  <TouchableOpacity>
                    <Text style={styles.signupText}>SIGN UP</Text>
                  </TouchableOpacity>
                </View>
              </View>
            )}
          </Formik>
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: {
    flexGrow: 1,
    backgroundColor: '#1E1E2F', // top dark background
    justifyContent: 'center',
    alignItems: 'center',
    paddingVertical: 40,
  },
  card: {
    width: '90%',
    backgroundColor: '#fff',
    borderRadius: 20,
    padding: 25,
    shadowColor: '#000',
    shadowOpacity: 0.1,
    shadowOffset: { width: 0, height: 5 },
    shadowRadius: 15,
    elevation: 10,
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 5,
    textAlign: 'center',
  },
  subtitle: {
    fontSize: 14,
    color: '#666',
    marginBottom: 25,
    textAlign: 'center',
  },
  form: {},
  label: {
    fontSize: 12,
    color: '#777',
    marginBottom: 5,
  },

  passwordContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  showBtn: {
    paddingHorizontal: 10,
    justifyContent: 'center',
    alignItems: 'center',
  },
  error: {
    fontSize: 12,
    color: 'red',
    marginBottom: 6,
  },
  bottomRow: {
    flexDirection: 'row',
    justifyContent: 'flex-end',
    marginBottom: 20,
  },
  forgot: {
    color: '#FF6C3B',
    fontSize: 12,
  },
  loginBtn: {
    backgroundColor: '#FF6C3B',
    paddingVertical: 15,
    borderRadius: 12,
    marginBottom: 20,
  },
  loginBtnText: {
    color: '#fff',
    fontWeight: 'bold',
    textAlign: 'center',
  },
  signupRow: {
    flexDirection: 'row',
    justifyContent: 'center',
  },
  signupText: {
    color: '#FF6C3B',
    fontWeight: 'bold',
  },
});

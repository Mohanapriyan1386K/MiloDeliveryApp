import React, {
  useRef,
  useImperativeHandle,
  forwardRef,
  useState,
} from 'react';
import { View, Text, StyleSheet, Animated } from 'react-native';

// Define props interface
interface SuccessToastProps {
  message?: string;
}

// Define the ref methods
export interface SuccessToastRef {
  show: () => void;
}

const SuccessToast = forwardRef<SuccessToastRef, SuccessToastProps>(
  ({ message }, ref) => {
    const [visible, setVisible] = useState(false);
    const fadeAnim = useRef(new Animated.Value(0)).current;
    const translateY = useRef(new Animated.Value(50)).current;

    useImperativeHandle(ref, () => ({
      show() {
        setVisible(true);
        Animated.parallel([
          Animated.timing(fadeAnim, {
            toValue: 1,
            duration: 500,
            useNativeDriver: true,
          }),
          Animated.timing(translateY, {
            toValue: 0,
            duration: 500,
            useNativeDriver: true,
          }),
        ]).start(() => {
          setTimeout(hide, 2000);
        });
      },
    }));

    const hide = () => {
      Animated.parallel([
        Animated.timing(fadeAnim, {
          toValue: 0,
          duration: 500,
          useNativeDriver: true,
        }),
        Animated.timing(translateY, {
          toValue: 50,
          duration: 500,
          useNativeDriver: true,
        }),
      ]).start(() => setVisible(false));
    };

    if (!visible) return null;

    return (
      <Animated.View
        style={[
          styles.toast,
          { opacity: fadeAnim, transform: [{ translateY }] },
        ]}
      >
        <Text style={styles.text}>{message || 'Successfully Added!'}</Text>
      </Animated.View>
    );
  }
);

export default SuccessToast;

const styles = StyleSheet.create({
  toast: {
    position: 'absolute',
    bottom: 100,
    backgroundColor: '#4BB543',
    paddingHorizontal: 20,
    paddingVertical: 12,
    borderRadius: 8,
    elevation: 5,
    shadowColor: '#000',
    shadowOpacity: 0.3,
    shadowRadius: 5,
    shadowOffset: { width: 0, height: 2 },
  },
  text: { color: '#fff', fontSize: 16 },
});

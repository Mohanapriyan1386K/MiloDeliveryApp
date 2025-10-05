// CustomModal.tsx
import React from "react";
import {
  View,
  Text,
  StyleSheet,
  Modal,
  TouchableOpacity,
  Animated,
  Easing,
} from "react-native";
import CustomButton from "./CustomButton";

interface CustomModalProps {
  visible: boolean;
  onClose: () => void;
  title?: string;
  message?: string;
  Codes?:string
}

const CustomModal: React.FC<CustomModalProps> = ({
  visible,
  onClose,
  title = "🎉 Special Offer!",
  message = "Get 20% OFF on your first order!",
  Codes
}) => {
  const scaleAnim = React.useRef(new Animated.Value(0.5)).current;

  React.useEffect(() => {
    if (visible) {
      Animated.spring(scaleAnim, {
        toValue: 1,
        useNativeDriver: true,
        friction: 6,
      }).start();
    } else {
      scaleAnim.setValue(0.5);
    }
  }, [visible]);

  return (
    <Modal transparent visible={visible} animationType="fade">
      <View style={styles.overlay}>
        <Animated.View style={[styles.box, { transform: [{ scale: scaleAnim }] }]}>
          <Text style={styles.title}>{title}</Text>
           <Text style={styles.code}>{Codes}</Text>
          <Text style={styles.message}>{message}</Text>
           
       
            <CustomButton title="GOT IT" variant="contained" onPress={onClose} width="100%"  borderColor="white" backgroundColor="#f58d1d"   />
          
        </Animated.View>
      </View>
    </Modal>
  );
};

const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    backgroundColor: "rgba(0,0,0,0.5)",
    justifyContent: "center",
    alignItems: "center",
  },
  box: {
    width: "80%",
    backgroundColor: "black",
    borderRadius: 20,
    padding: 25,
    alignItems: "center",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.3,
    shadowRadius: 10,
    elevation: 10,
  },
  title: {
    fontSize: 40,
    fontWeight: "bold",
    color: "white",
    marginBottom: 12,
    textAlign: "center",
  },
  message: {
    fontSize: 16,
    color: "#ff7622",
    textAlign: "center",
    marginBottom: 20,
    lineHeight: 22,
  },
    code: {
    fontSize: 20,
    color: "white",
    textAlign: "center",
    marginBottom: 20,
    lineHeight: 22,
    letterSpacing:10,
    fontWeight:900,
  },
  button: {
    backgroundColor: "#cc2525ff",
    paddingHorizontal: 30,
    paddingVertical: 12,
    borderRadius: 50,
  },
  btnText: {
    color: "#fff",
    fontWeight: "bold",
    fontSize: 16,
  },
});

export default CustomModal;

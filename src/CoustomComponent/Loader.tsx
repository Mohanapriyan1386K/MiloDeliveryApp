// Loader.tsx
import React from "react";
import { View, Text, Modal, ActivityIndicator, StyleSheet } from "react-native";

interface LoaderProps {
  visible: boolean;   // show/hide loader
  message?: string;   // optional text message
}

const Loader: React.FC<LoaderProps> = ({ visible, message }) => {
  return (
    <Modal transparent animationType="fade" visible={visible}>
      <View style={styles.overlay}>
        <View style={styles.loaderBox}>
          <ActivityIndicator size="large" color="#4CAF50" />
          {message ? <Text style={styles.message}>{message}</Text> : null}
        </View>
      </View>
    </Modal>
  );
};

const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    backgroundColor: "white",
    justifyContent: "center",
    alignItems: "center",
    height:"100%",
    width:"100%"
  },
  loaderBox: {
    // backgroundColor: "#fff",
    padding: 20,
    borderRadius: 12,
    alignItems: "center",
  },
  message: {
    marginTop: 10,
    fontSize: 16,
    fontWeight: "500",
    color: "#333",
  },
});

export default Loader;

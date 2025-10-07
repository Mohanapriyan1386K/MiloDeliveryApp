import React from 'react';
import { 
  View, 
  Text, 
  StyleSheet, 
  TouchableOpacity, 
  Animated, 
  Dimensions, 
  Alert 
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

const { width } = Dimensions.get('window');

interface SidebarMenuProps {
  visible: boolean;
  onClose: () => void;
}

export default function SidebarMenu({ visible, onClose }: SidebarMenuProps) {
  const slideAnim = React.useRef(new Animated.Value(-width)).current;

  React.useEffect(() => {
    Animated.timing(slideAnim, {
      toValue: visible ? 0 : -width,
      duration: 300,
      useNativeDriver: true,
    }).start();
  }, [visible]);

  return (
    <Animated.View style={[styles.container, { transform: [{ translateX: slideAnim }] }]}>
      {/* Sidebar menu */}
      <SafeAreaView style={styles.menu}>
        <Text style={styles.title}>Menu</Text>

        <TouchableOpacity style={styles.menuItem} onPress={() => Alert.alert('Home')}>
          <Text>Home</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.menuItem} onPress={() => Alert.alert('Orders')}>
          <Text>Orders</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.menuItem} onPress={() => Alert.alert('Profile')}>
          <Text>Profile</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.menuItem} onPress={() => Alert.alert('Cart')}>
          <Text>Cart</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.closeBtn} onPress={onClose}>
          <Text style={{ color: 'white' }}>Close</Text>
        </TouchableOpacity>
      </SafeAreaView>

      {/* Transparent overlay */}
      <TouchableOpacity style={styles.overlay} onPress={onClose} />
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  container: {
    position: 'absolute',
    top: 0,
    left: 0,
    height: '100%',
    width:"100%",
    flexDirection: 'row',
    zIndex: 1000,
  },
  menu: {
    width: "70%",
    backgroundColor: '#fdfdfdff',
    padding: 20,
    shadowOpacity: 0.3,
    shadowOffset: { width: 3, height: 0 },
    elevation: 5,
  },
  overlay: {
    flex: 1,
    backgroundColor: 'rgba(246, 242, 242, 0.3)',
  },
  menuItem: {
    paddingVertical: 15,
  },
  title: {
    fontSize: 22,
    fontWeight: 'bold',
    marginBottom: 20,
  },
  closeBtn: {
    marginTop: 30,
    padding: 15,
    backgroundColor: '#ff6347',
    borderRadius: 10,
    alignItems: 'center',
  },
});

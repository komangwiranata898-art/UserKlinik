import { View, Text, StyleSheet } from 'react-native';

export default function Promo() {
  return (
    <View style={styles.container}>
      <Text style={styles.text}>Halaman Promo</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: 'center', alignItems: 'center' },
  text: { fontSize: 20 }
});

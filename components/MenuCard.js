import { View, Text, Pressable, StyleSheet } from 'react-native';

export default function MenuCard({ name, price, details = 'No details yet', onPress }) {
  return (
    <Pressable
      style={({ pressed }) => [styles.card, pressed && styles.cardPressed]}
      onPress={onPress}
    >
      <View style={styles.topRow}>
        <Text style={styles.name}>{name}</Text>
        <View style={styles.priceBadge}>
          <Text style={styles.price}>Rs. {price}</Text>
        </View>
      </View>
      <Text style={styles.details}>{details}</Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#E6DCC8',
    borderLeftWidth: 5,
    borderLeftColor: '#C26D1F',
    borderRadius: 12,
    padding: 16,
    marginBottom: 12,
    shadowColor: '#3E2723',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.08,
    shadowRadius: 4,
    elevation: 2,
  },
  cardPressed: {
    opacity: 0.85,
    transform: [{ scale: 0.99 }],
  },
  topRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 6,
  },
  name: {
    fontSize: 17,
    fontWeight: '700',
    color: '#2C1A12',
    flex: 1,
    marginRight: 8,
  },
  priceBadge: {
    backgroundColor: '#FDF3E7',
    paddingVertical: 4,
    paddingHorizontal: 10,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: '#F3D5B5',
  },
  price: {
    fontSize: 14,
    fontWeight: '700',
    color: '#B45309',
  },
  details: {
    fontSize: 13,
    color: '#78685E',
    lineHeight: 18,
  },
});

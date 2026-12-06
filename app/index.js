import { View, Text, FlatList, StyleSheet } from 'react-native';

const MENU_ITEMS = [
  { id: '1', name: 'Zinger Burger', price: 350 },
  { id: '2', name: 'Chicken Shawarma', price: 220 },
  { id: '3', name: 'Club Sandwich', price: 280 },
  { id: '4', name: 'Loaded Fries', price: 200 },
  { id: '5', name: 'Mint Margarita', price: 120 },
];

export default function MenuScreen() {
  return (
    <View style={styles.container}>
      <View style={styles.headerBox}>
        <Text style={styles.cafeTitle}>Campus Bytes Cafe</Text>
        <Text style={styles.countText}>{MENU_ITEMS.length} items on the menu</Text>
      </View>

      <FlatList
        data={MENU_ITEMS}
        keyExtractor={(item) => item.id}
        contentContainerStyle={styles.listContent}
        showsVerticalScrollIndicator={false}
        renderItem={({ item }) => (
          <View style={styles.card}>
            <View style={styles.topRow}>
              <Text style={styles.name}>{item.name}</Text>
              <View style={styles.priceBadge}>
                <Text style={styles.price}>Rs. {item.price}</Text>
              </View>
            </View>
          </View>
        )}
        ListEmptyComponent={
          <View style={styles.emptyBox}>
            <Text style={styles.emptyText}>No items found</Text>
          </View>
        }
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FAF6F0',
    paddingTop: 48,
    paddingHorizontal: 16,
    paddingBottom: 18,
  },
  headerBox: {
    backgroundColor: '#3E2723',
    paddingVertical: 18,
    paddingHorizontal: 20,
    borderRadius: 14,
    marginBottom: 16,
  },
  cafeTitle: {
    fontSize: 24,
    fontWeight: '800',
    color: '#FFF8F0',
    letterSpacing: 0.4,
  },
  countText: {
    fontSize: 14,
    fontWeight: '500',
    color: '#E6CCB2',
    marginTop: 4,
  },
  listContent: {
    paddingBottom: 10,
  },
  card: {
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#E6DCC8',
    borderLeftWidth: 5,
    borderLeftColor: '#C26D1F',
    borderRadius: 12,
    padding: 16,
    marginBottom: 12,
  },
  topRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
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
  emptyBox: {
    backgroundColor: '#FFFFFF',
    padding: 30,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#E6DCC8',
    marginTop: 20,
    alignItems: 'center',
  },
  emptyText: {
    fontSize: 16,
    fontWeight: '600',
    color: '#78685E',
  },
});

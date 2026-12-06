import { useState } from 'react';
import { View, Text, FlatList, Pressable, StyleSheet } from 'react-native';
import MenuCard from '../components/MenuCard';

const MENU_ITEMS = [
  { id: '1', name: 'Zinger Burger', price: 350, details: 'Crispy chicken fillet with spicy mayo' },
  { id: '2', name: 'Chicken Shawarma', price: 220 },
  { id: '3', name: 'Club Sandwich', price: 280, details: 'Triple layer grilled chicken and egg' },
  { id: '4', name: 'Loaded Fries', price: 200 },
  { id: '5', name: 'Mint Margarita', price: 120, details: 'Chilled fresh mint and lemon slush' },
];

export default function MenuScreen() {
  const [itemCount, setItemCount] = useState(0);
  const [totalPrice, setTotalPrice] = useState(0);

  const handleSelectItem = (price) => {
    setItemCount((prev) => prev + 1);
    setTotalPrice((prev) => prev + price);
  };

  const handleClear = () => {
    setItemCount(0);
    setTotalPrice(0);
  };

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
          <MenuCard
            name={item.name}
            price={item.price}
            details={item.details}
            onPress={() => handleSelectItem(item.price)}
          />
        )}
        ListEmptyComponent={
          <View style={styles.emptyBox}>
            <Text style={styles.emptyText}>No items found</Text>
          </View>
        }
      />

      <View style={styles.footer}>
        <View>
          <Text style={styles.itemsLabel}>Items: {itemCount}</Text>
          <Text style={styles.totalLabel}>Total: Rs. {totalPrice}</Text>
        </View>

        <Pressable
          style={({ pressed }) => [styles.clearButton, pressed && styles.clearPressed]}
          onPress={handleClear}
        >
          <Text style={styles.clearButtonText}>Clear Order</Text>
        </Pressable>
      </View>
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
  footer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    backgroundColor: '#2C1A12',
    paddingVertical: 14,
    paddingHorizontal: 18,
    borderRadius: 14,
    marginTop: 8,
  },
  itemsLabel: {
    fontSize: 14,
    fontWeight: '600',
    color: '#E6CCB2',
    marginBottom: 2,
  },
  totalLabel: {
    fontSize: 18,
    fontWeight: '800',
    color: '#FFFFFF',
  },
  clearButton: {
    backgroundColor: '#D97706',
    paddingVertical: 10,
    paddingHorizontal: 18,
    borderRadius: 10,
  },
  clearPressed: {
    opacity: 0.85,
  },
  clearButtonText: {
    color: '#FFFFFF',
    fontSize: 14,
    fontWeight: '700',
  },
});

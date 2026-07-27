import React, { useMemo, useRef, useState } from 'react';
import {
  Pressable,
  SafeAreaView,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import PropTypes from 'prop-types';
import { Ionicons } from '@expo/vector-icons';

const COFFEES = [
  { type: 'Espresso', icon: 'cafe-outline' },
  { type: 'Latte', icon: 'leaf-outline' },
  { type: 'Cappuccino', icon: 'water-outline' },
  { type: 'Americano', icon: 'flame-outline' },
];

const FONT_STACK = 'system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif';

function CoffeeCard({ type, icon, onPress }) {
  return (
    <Pressable
      accessibilityRole="button"
      onPress={onPress}
      style={({ pressed }) => [styles.card, pressed && styles.cardPressed]}
    >
      <View style={styles.cardIconWrap}>
        <Ionicons name={icon} size={28} color="#f5f1e8" />
      </View>
      <Text style={styles.cardTitle}>{type}</Text>
      <Text style={styles.cardSubtitle}>Tap to add order</Text>
    </Pressable>
  );
}

CoffeeCard.propTypes = {
  type: PropTypes.string.isRequired,
  icon: PropTypes.string.isRequired,
  onPress: PropTypes.func.isRequired,
};

function OrderRow({ order }) {
  return (
    <View style={styles.orderRow}>
      <Ionicons name="time-outline" size={18} color="#6b4423" />
      <Text style={styles.orderText}>{order}</Text>
    </View>
  );
}

OrderRow.propTypes = {
  order: PropTypes.string.isRequired,
};

export default function App() {
  const [orders, setOrders] = useState([]);
  const scrollRef = useRef(null);

  const subtitle = useMemo(() => {
    if (!orders.length) {
      return 'No orders yet. Tap a coffee card to get started.';
    }
    return `${orders.length} order${orders.length === 1 ? '' : 's'} in the queue.`;
  }, [orders]);

  const addOrder = (type) => {
    const timestamp = new Date().toLocaleTimeString([], {
      hour: '2-digit',
      minute: '2-digit',
      second: '2-digit',
    });
    setOrders((current) => [...current, `${type} - ${timestamp}`]);
    requestAnimationFrame(() => {
      if (scrollRef.current) {
        scrollRef.current.scrollToEnd({ animated: true });
      }
    });
  };

  const clearOrders = () => setOrders([]);

  return (
    <SafeAreaView style={styles.safeArea}>
      <View style={styles.container}>
        <View style={styles.headerRow}>
          <View style={styles.headerCopy}>
            <Text style={styles.eyebrow}>Cafe dashboard</Text>
            <Text style={styles.title}>Coffee Order Tracker</Text>
            <Text style={styles.subtitle}>{subtitle}</Text>
          </View>
          <Pressable
            accessibilityRole="button"
            accessibilityLabel="Clear all orders"
            onPress={clearOrders}
            style={({ pressed }) => [styles.clearButton, pressed && styles.clearButtonPressed]}
          >
            <Ionicons name="trash-outline" size={22} color="#f5f1e8" />
          </Pressable>
        </View>

        <View style={styles.grid}>
          {COFFEES.map((coffee) => (
            <CoffeeCard
              key={coffee.type}
              type={coffee.type}
              icon={coffee.icon}
              onPress={() => addOrder(coffee.type)}
            />
          ))}
        </View>

        <View style={styles.listCard}>
          <View style={styles.listHeader}>
            <Text style={styles.listTitle}>Recent Orders</Text>
            <Ionicons name="receipt-outline" size={20} color="#4a2c2a" />
          </View>
          {orders.length === 0 ? (
            <View style={styles.emptyState}>
              <Ionicons name="cafe-outline" size={26} color="#6b4423" />
              <Text style={styles.emptyText}>Order list is empty.</Text>
            </View>
          ) : (
            <ScrollView
              ref={scrollRef}
              style={styles.orderScroll}
              contentContainerStyle={styles.orderScrollContent}
              onContentSizeChange={() => scrollRef.current?.scrollToEnd({ animated: true })}
            >
              {orders.map((order, index) => (
                <OrderRow key={`${order}-${index}`} order={order} />
              ))}
            </ScrollView>
          )}
        </View>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: '#f5f1e8',
  },
  container: {
    flex: 1,
    backgroundColor: '#f5f1e8',
    paddingHorizontal: 20,
    paddingVertical: 24,
    gap: 20,
  },
  headerRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    justifyContent: 'space-between',
    gap: 16,
  },
  headerCopy: {
    flex: 1,
    gap: 6,
  },
  eyebrow: {
    fontFamily: FONT_STACK,
    color: '#6b4423',
    textTransform: 'uppercase',
    letterSpacing: 1,
    fontSize: 12,
  },
  title: {
    fontFamily: FONT_STACK,
    color: '#4a2c2a',
    fontSize: 30,
    fontWeight: '700',
  },
  subtitle: {
    fontFamily: FONT_STACK,
    color: '#6b4423',
    fontSize: 16,
    lineHeight: 22,
  },
  clearButton: {
    width: 56,
    height: 56,
    borderRadius: 18,
    backgroundColor: '#4a2c2a',
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: '#4a2c2a',
    shadowOpacity: 0.16,
    shadowRadius: 12,
    shadowOffset: { width: 0, height: 6 },
    elevation: 4,
  },
  clearButtonPressed: {
    opacity: 0.9,
    transform: [{ scale: 0.98 }],
  },
  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    rowGap: 14,
  },
  card: {
    width: '48%',
    backgroundColor: '#e8dcc8',
    borderRadius: 22,
    padding: 18,
    gap: 14,
    minHeight: 152,
    borderWidth: 1,
    borderColor: 'rgba(74, 44, 42, 0.08)',
  },
  cardPressed: {
    opacity: 0.92,
  },
  cardIconWrap: {
    width: 48,
    height: 48,
    borderRadius: 16,
    backgroundColor: '#6b4423',
    alignItems: 'center',
    justifyContent: 'center',
  },
  cardTitle: {
    fontFamily: FONT_STACK,
    color: '#4a2c2a',
    fontSize: 19,
    fontWeight: '700',
  },
  cardSubtitle: {
    fontFamily: FONT_STACK,
    color: '#6b4423',
    fontSize: 14,
    lineHeight: 20,
  },
  listCard: {
    flex: 1,
    backgroundColor: '#fffaf2',
    borderRadius: 24,
    padding: 18,
    borderWidth: 1,
    borderColor: 'rgba(107, 68, 35, 0.12)',
    minHeight: 260,
  },
  listHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12,
  },
  listTitle: {
    fontFamily: FONT_STACK,
    color: '#4a2c2a',
    fontSize: 20,
    fontWeight: '700',
  },
  emptyState: {
    flex: 1,
    minHeight: 160,
    borderRadius: 20,
    borderWidth: 1,
    borderStyle: 'dashed',
    borderColor: 'rgba(107, 68, 35, 0.3)',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 10,
    backgroundColor: '#f5f1e8',
  },
  emptyText: {
    fontFamily: FONT_STACK,
    color: '#6b4423',
    fontSize: 15,
  },
  orderScroll: {
    flex: 1,
  },
  orderScrollContent: {
    gap: 10,
    paddingBottom: 10,
  },
  orderRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    backgroundColor: '#f5f1e8',
    borderRadius: 16,
    paddingHorizontal: 14,
    paddingVertical: 12,
  },
  orderText: {
    flex: 1,
    fontFamily: FONT_STACK,
    color: '#4a2c2a',
    fontSize: 15,
  },
});

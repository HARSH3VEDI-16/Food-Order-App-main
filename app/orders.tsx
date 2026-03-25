import { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Alert,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { ClipboardList } from 'lucide-react-native';
import { useApp } from '@/context/AppContext';

export default function OrdersScreen() {
  const { orders, generateInvoice, updateOrderStatus } = useApp();
  const [invoiceText, setInvoiceText] = useState('');

  const handleInvoice = (orderId: string) => {
    setInvoiceText(generateInvoice(orderId));
  };

  const handleTrack = (orderId: string) => {
    updateOrderStatus(orderId, 'Out for Delivery');
    Alert.alert('Tracking Updated', 'Order is now marked as Out for Delivery.');
  };

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Orders</Text>
        <Text style={styles.headerSubtitle}>Track all your recent orders</Text>
      </View>

      {orders.length === 0 ? (
        <View style={styles.emptyContainer}>
          <ClipboardList size={72} color="#D1D5DB" />
          <Text style={styles.emptyTitle}>No orders yet</Text>
          <Text style={styles.emptySubtitle}>
            Place an order from Home and it will appear here.
          </Text>
        </View>
      ) : (
        <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.listContent}>
          {orders.map((order) => (
            <View key={order.id} style={styles.orderCard}>
              <Text style={styles.orderRestaurant}>{order.restaurantName}</Text>
              <Text style={styles.orderMeta}>{order.id}</Text>
              <Text style={styles.orderMeta}>{order.placedAt}</Text>
              <Text style={styles.orderMeta}>Items: {order.items.length}</Text>
              <Text style={styles.orderTotal}>Total: ${order.total.toFixed(2)}</Text>
              <Text style={styles.orderStatus}>Status: {order.status}</Text>

              <View style={styles.buttonRow}>
                <TouchableOpacity style={styles.primaryButton} onPress={() => handleInvoice(order.id)}>
                  <Text style={styles.primaryButtonText}>Invoice</Text>
                </TouchableOpacity>
                <TouchableOpacity style={styles.secondaryButton} onPress={() => handleTrack(order.id)}>
                  <Text style={styles.secondaryButtonText}>Track</Text>
                </TouchableOpacity>
              </View>
            </View>
          ))}

          {invoiceText ? (
            <View style={styles.invoiceCard}>
              <Text style={styles.invoiceTitle}>Invoice</Text>
              <Text style={styles.invoiceText}>{invoiceText}</Text>
            </View>
          ) : null}
        </ScrollView>
      )}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#F9FAFB' },
  header: { paddingHorizontal: 20, paddingTop: 10, paddingBottom: 16 },
  headerTitle: { fontSize: 32, fontWeight: '700', color: '#1F2937' },
  headerSubtitle: { marginTop: 4, color: '#6B7280', fontSize: 14 },
  emptyContainer: { flex: 1, alignItems: 'center', justifyContent: 'center', paddingHorizontal: 40 },
  emptyTitle: { marginTop: 14, fontSize: 22, fontWeight: '700', color: '#1F2937' },
  emptySubtitle: { marginTop: 8, textAlign: 'center', color: '#6B7280' },
  listContent: { paddingHorizontal: 20, paddingBottom: 24 },
  orderCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 14,
    padding: 14,
    marginBottom: 12,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.06,
    shadowRadius: 3,
    elevation: 2,
  },
  orderRestaurant: { fontSize: 16, fontWeight: '700', color: '#111827' },
  orderMeta: { marginTop: 3, color: '#6B7280', fontSize: 12 },
  orderTotal: { marginTop: 8, color: '#111827', fontSize: 14, fontWeight: '600' },
  orderStatus: { marginTop: 4, color: '#FF6B35', fontWeight: '700' },
  buttonRow: { flexDirection: 'row', gap: 8, marginTop: 12 },
  primaryButton: {
    backgroundColor: '#FF6B35',
    borderRadius: 8,
    paddingVertical: 9,
    paddingHorizontal: 14,
  },
  primaryButtonText: { color: '#FFFFFF', fontWeight: '700' },
  secondaryButton: {
    borderRadius: 8,
    borderWidth: 1,
    borderColor: '#FF6B35',
    paddingVertical: 9,
    paddingHorizontal: 14,
  },
  secondaryButtonText: { color: '#FF6B35', fontWeight: '700' },
  invoiceCard: {
    backgroundColor: '#F3F4F6',
    borderRadius: 12,
    marginTop: 6,
    padding: 12,
  },
  invoiceTitle: { color: '#111827', fontWeight: '700', marginBottom: 6 },
  invoiceText: { color: '#1F2937', fontSize: 12, lineHeight: 18 },
});

import { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TextInput,
  TouchableOpacity,
  ScrollView,
  Alert,
  Modal,
  KeyboardAvoidingView,
  Platform,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

interface PaymentMethod {
  id: string;
  type: 'card' | 'paypal' | 'cash';
  cardNumber?: string;
  cardHolder?: string;
  expiryDate?: string;
  cvv?: string;
  isDefault: boolean;
}

export default function PaymentScreen() {
  const [paymentMethods, setPaymentMethods] = useState<PaymentMethod[]>([
    {
      id: '1',
      type: 'card',
      cardNumber: '•••• •••• •••• 4242',
      cardHolder: 'John Doe',
      expiryDate: '12/24',
      isDefault: true,
    },
    {
      id: '2',
      type: 'paypal',
      isDefault: false,
    },
    {
      id: '3',
      type: 'cash',
      isDefault: false,
    },
  ]);

  const [showAddModal, setShowAddModal] = useState(false);
  const [editingMethod, setEditingMethod] = useState<PaymentMethod | null>(null);
  const [formData, setFormData] = useState({
    cardNumber: '',
    cardHolder: '',
    expiryDate: '',
    cvv: '',
  });

  const openAddModal = (type: 'card' | 'paypal' | 'cash') => {
    if (type !== 'card') {
      // Add non-card methods directly
      const newMethod: PaymentMethod = {
        id: Date.now().toString(),
        type,
        isDefault: paymentMethods.length === 0,
      };
      setPaymentMethods([...paymentMethods, newMethod]);
      Alert.alert('Success', `${type === 'paypal' ? 'PayPal' : 'Cash on Delivery'} added successfully!`);
      return;
    }

    setEditingMethod(null);
    setFormData({
      cardNumber: '',
      cardHolder: '',
      expiryDate: '',
      cvv: '',
    });
    setShowAddModal(true);
  };

  const openEditModal = (method: PaymentMethod) => {
    if (method.type !== 'card') return;
    
    setEditingMethod(method);
    setFormData({
      cardNumber: method.cardNumber || '',
      cardHolder: method.cardHolder || '',
      expiryDate: method.expiryDate || '',
      cvv: '',
    });
    setShowAddModal(true);
  };

  const handleSave = () => {
    if (!formData.cardNumber || !formData.cardHolder || !formData.expiryDate) {
      Alert.alert('Error', 'Please fill in all card details');
      return;
    }

    // Format card number
    const formattedCardNumber = formatCardNumber(formData.cardNumber);

    if (editingMethod) {
      // Update existing card
      setPaymentMethods(paymentMethods.map(method => 
        method.id === editingMethod.id 
          ? { ...method, cardNumber: formattedCardNumber, cardHolder: formData.cardHolder, expiryDate: formData.expiryDate }
          : method
      ));
      Alert.alert('Success', 'Card updated successfully!');
    } else {
      // Add new card
      const newCard: PaymentMethod = {
        id: Date.now().toString(),
        type: 'card',
        cardNumber: formattedCardNumber,
        cardHolder: formData.cardHolder,
        expiryDate: formData.expiryDate,
        isDefault: paymentMethods.length === 0,
      };
      setPaymentMethods([...paymentMethods, newCard]);
      Alert.alert('Success', 'Card added successfully!');
    }

    setShowAddModal(false);
  };

  const handleDelete = (methodId: string) => {
    Alert.alert(
      'Delete Payment Method',
      'Are you sure you want to delete this payment method?',
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Delete',
          style: 'destructive',
          onPress: () => {
            setPaymentMethods(paymentMethods.filter(method => method.id !== methodId));
            Alert.alert('Success', 'Payment method deleted successfully!');
          },
        },
      ]
    );
  };

  const handleSetDefault = (methodId: string) => {
    setPaymentMethods(paymentMethods.map(method => ({
      ...method,
      isDefault: method.id === methodId,
    })));
    Alert.alert('Success', 'Default payment method updated!');
  };

  const formatCardNumber = (text: string) => {
    const cleaned = text.replace(/\s/g, '');
    const chunks = cleaned.match(/.{1,4}/g) || [];
    return chunks.join(' ').substr(0, 19);
  };

  const formatExpiryDate = (text: string) => {
    const cleaned = text.replace(/\D/g, '');
    if (cleaned.length >= 2) {
      return cleaned.slice(0, 2) + '/' + cleaned.slice(2, 4);
    }
    return cleaned;
  };

  const getPaymentIcon = (type: string) => {
    switch (type) {
      case 'card': return '💳';
      case 'paypal': return '🅿️';
      case 'cash': return '💵';
      default: return '💳';
    }
  };

  const getPaymentTitle = (type: string) => {
    switch (type) {
      case 'card': return 'Credit/Debit Card';
      case 'paypal': return 'PayPal';
      case 'cash': return 'Cash on Delivery';
      default: return 'Payment Method';
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Payment Methods</Text>
        <Text style={styles.headerSubtitle}>Add or remove payment methods</Text>
      </View>

      <ScrollView style={styles.scrollView}>
        <View style={styles.content}>
          <View style={styles.addOptions}>
            <TouchableOpacity 
              style={styles.addOptionButton} 
              onPress={() => openAddModal('card')}
            >
              <Text style={styles.addOptionIcon}>💳</Text>
              <Text style={styles.addOptionText}>Add Card</Text>
            </TouchableOpacity>
            <TouchableOpacity 
              style={styles.addOptionButton} 
              onPress={() => openAddModal('paypal')}
            >
              <Text style={styles.addOptionIcon}>🅿️</Text>
              <Text style={styles.addOptionText}>Add PayPal</Text>
            </TouchableOpacity>
            <TouchableOpacity 
              style={styles.addOptionButton} 
              onPress={() => openAddModal('cash')}
            >
              <Text style={styles.addOptionIcon}>💵</Text>
              <Text style={styles.addOptionText}>Add Cash</Text>
            </TouchableOpacity>
          </View>

          {paymentMethods.length === 0 ? (
            <View style={styles.emptyState}>
              <Text style={styles.emptyIcon}>💳</Text>
              <Text style={styles.emptyTitle}>No Payment Methods Yet</Text>
              <Text style={styles.emptySubtitle}>
                Add a payment method to start placing orders.
              </Text>
            </View>
          ) : (
            paymentMethods.map((method) => (
              <View key={method.id} style={styles.paymentCard}>
                <View style={styles.paymentHeader}>
                  <View style={styles.paymentTitleRow}>
                    <Text style={styles.paymentIcon}>{getPaymentIcon(method.type)}</Text>
                    <Text style={styles.paymentTitle}>{getPaymentTitle(method.type)}</Text>
                    {method.isDefault && (
                      <View style={styles.defaultBadge}>
                        <Text style={styles.defaultText}>Default</Text>
                      </View>
                    )}
                  </View>
                  <View style={styles.paymentActions}>
                    {method.type === 'card' && (
                      <TouchableOpacity onPress={() => openEditModal(method)}>
                        <Text style={styles.editText}>Edit</Text>
                      </TouchableOpacity>
                    )}
                    <TouchableOpacity onPress={() => handleDelete(method.id)}>
                      <Text style={styles.deleteText}>Delete</Text>
                    </TouchableOpacity>
                  </View>
                </View>

                {method.type === 'card' && method.cardNumber && (
                  <View style={styles.cardDetails}>
                    <Text style={styles.cardNumber}>{method.cardNumber}</Text>
                    <View style={styles.cardInfoRow}>
                      <Text style={styles.cardHolder}>{method.cardHolder}</Text>
                      <Text style={styles.expiryDate}>Expires {method.expiryDate}</Text>
                    </View>
                  </View>
                )}

                {!method.isDefault && (
                  <TouchableOpacity
                    style={styles.setDefaultButton}
                    onPress={() => handleSetDefault(method.id)}
                  >
                    <Text style={styles.setDefaultText}>Set as Default</Text>
                  </TouchableOpacity>
                )}
              </View>
            ))
          )}
        </View>
      </ScrollView>

      <Modal
        animationType="slide"
        transparent={true}
        visible={showAddModal}
        onRequestClose={() => setShowAddModal(false)}
      >
        <View style={styles.modalOverlay}>
          <KeyboardAvoidingView
            behavior={Platform.OS === 'ios' ? 'padding' : undefined}
            style={styles.modalKeyboardView}
          >
            <View style={styles.modalContent}>
              <Text style={styles.modalTitle}>
                {editingMethod ? 'Edit Card' : 'Add New Card'}
              </Text>

              <ScrollView showsVerticalScrollIndicator={false}>
                <View style={styles.formGroup}>
                  <Text style={styles.label}>Card Number</Text>
                  <TextInput
                    style={styles.input}
                    placeholder="1234 5678 9012 3456"
                    value={formData.cardNumber}
                    onChangeText={(text) => setFormData({ ...formData, cardNumber: formatCardNumber(text) })}
                    keyboardType="numeric"
                    maxLength={19}
                  />
                </View>

                <View style={styles.formGroup}>
                  <Text style={styles.label}>Cardholder Name</Text>
                  <TextInput
                    style={styles.input}
                    placeholder="John Doe"
                    value={formData.cardHolder}
                    onChangeText={(text) => setFormData({ ...formData, cardHolder: text })}
                  />
                </View>

                <View style={styles.formRow}>
                  <View style={styles.formGroupHalf}>
                    <Text style={styles.label}>Expiry Date</Text>
                    <TextInput
                      style={styles.input}
                      placeholder="MM/YY"
                      value={formData.expiryDate}
                      onChangeText={(text) => setFormData({ ...formData, expiryDate: formatExpiryDate(text) })}
                      keyboardType="numeric"
                      maxLength={5}
                    />
                  </View>

                  <View style={styles.formGroupHalf}>
                    <Text style={styles.label}>CVV</Text>
                    <TextInput
                      style={styles.input}
                      placeholder="123"
                      value={formData.cvv}
                      onChangeText={(text) => setFormData({ ...formData, cvv: text.replace(/\D/g, '') })}
                      keyboardType="numeric"
                      maxLength={3}
                      secureTextEntry
                    />
                  </View>
                </View>
              </ScrollView>

              <View style={styles.modalButtons}>
                <TouchableOpacity
                  style={styles.cancelButton}
                  onPress={() => setShowAddModal(false)}
                >
                  <Text style={styles.cancelButtonText}>Cancel</Text>
                </TouchableOpacity>
                <TouchableOpacity style={styles.saveButton} onPress={handleSave}>
                  <Text style={styles.saveButtonText}>Save</Text>
                </TouchableOpacity>
              </View>
            </View>
          </KeyboardAvoidingView>
        </View>
      </Modal>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F9FAFB',
  },
  header: {
    paddingHorizontal: 20,
    paddingTop: 16,
    paddingBottom: 8,
    backgroundColor: '#FFFFFF',
    borderBottomWidth: 1,
    borderBottomColor: '#E5E7EB',
  },
  headerTitle: {
    fontSize: 28,
    fontWeight: '700',
    color: '#1F2937',
  },
  headerSubtitle: {
    color: '#6B7280',
    fontSize: 14,
    marginTop: 4,
  },
  scrollView: {
    flex: 1,
  },
  content: {
    padding: 20,
  },
  addOptions: {
    flexDirection: 'row',
    gap: 12,
    marginBottom: 20,
  },
  addOptionButton: {
    flex: 1,
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    padding: 16,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 2,
  },
  addOptionIcon: {
    fontSize: 24,
    marginBottom: 8,
  },
  addOptionText: {
    fontSize: 14,
    fontWeight: '600',
    color: '#1F2937',
  },
  emptyState: {
    alignItems: 'center',
    paddingVertical: 60,
  },
  emptyIcon: {
    fontSize: 64,
    marginBottom: 16,
  },
  emptyTitle: {
    fontSize: 24,
    fontWeight: '700',
    color: '#1F2937',
    marginBottom: 8,
    textAlign: 'center',
  },
  emptySubtitle: {
    fontSize: 16,
    color: '#6B7280',
    textAlign: 'center',
    lineHeight: 24,
  },
  paymentCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    padding: 16,
    marginBottom: 16,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 2,
  },
  paymentHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: 12,
  },
  paymentTitleRow: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  paymentIcon: {
    fontSize: 20,
    marginRight: 8,
  },
  paymentTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#1F2937',
  },
  defaultBadge: {
    backgroundColor: '#10B981',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 8,
    marginLeft: 8,
  },
  defaultText: {
    color: '#FFFFFF',
    fontSize: 12,
    fontWeight: '600',
  },
  paymentActions: {
    flexDirection: 'row',
    gap: 16,
  },
  editText: {
    color: '#3B82F6',
    fontWeight: '600',
    fontSize: 14,
  },
  deleteText: {
    color: '#EF4444',
    fontWeight: '600',
    fontSize: 14,
  },
  cardDetails: {
    marginBottom: 12,
  },
  cardNumber: {
    fontSize: 18,
    fontWeight: '600',
    color: '#1F2937',
    marginBottom: 8,
    letterSpacing: 1,
  },
  cardInfoRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  cardHolder: {
    fontSize: 14,
    color: '#4B5563',
  },
  expiryDate: {
    fontSize: 14,
    color: '#4B5563',
  },
  setDefaultButton: {
    backgroundColor: '#F3F4F6',
    paddingVertical: 8,
    paddingHorizontal: 16,
    borderRadius: 8,
    alignSelf: 'flex-start',
  },
  setDefaultText: {
    color: '#4B5563',
    fontWeight: '600',
    fontSize: 14,
  },
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
    justifyContent: 'center',
  },
  modalKeyboardView: {
    flex: 1,
    justifyContent: 'center',
  },
  modalContent: {
    backgroundColor: '#FFFFFF',
    borderRadius: 20,
    padding: 24,
    margin: 20,
    maxHeight: '90%',
  },
  modalTitle: {
    fontSize: 24,
    fontWeight: '700',
    color: '#1F2937',
    marginBottom: 20,
    textAlign: 'center',
  },
  formGroup: {
    marginBottom: 16,
  },
  formRow: {
    flexDirection: 'row',
    gap: 12,
  },
  formGroupHalf: {
    flex: 1,
  },
  label: {
    fontSize: 16,
    fontWeight: '600',
    color: '#374151',
    marginBottom: 8,
  },
  input: {
    backgroundColor: '#F9FAFB',
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#E5E7EB',
    paddingHorizontal: 16,
    paddingVertical: 14,
    fontSize: 16,
    color: '#111827',
  },
  modalButtons: {
    flexDirection: 'row',
    gap: 12,
    marginTop: 20,
  },
  cancelButton: {
    flex: 1,
    backgroundColor: '#E5E7EB',
    paddingVertical: 14,
    borderRadius: 12,
    alignItems: 'center',
  },
  cancelButtonText: {
    color: '#6B7280',
    fontWeight: '600',
    fontSize: 16,
  },
  saveButton: {
    flex: 1,
    backgroundColor: '#FF6B35',
    paddingVertical: 14,
    borderRadius: 12,
    alignItems: 'center',
  },
  saveButtonText: {
    color: '#FFFFFF',
    fontWeight: '600',
    fontSize: 16,
  },
});

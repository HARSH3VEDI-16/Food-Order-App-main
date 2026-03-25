import { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TextInput,
  TouchableOpacity,
  ScrollView,
  KeyboardAvoidingView,
  Platform,
  Modal,
  Alert,
  Image,
  Dimensions,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';
import * as ImagePicker from 'expo-image-picker';
import { useApp } from '@/context/AppContext';

const menuItems = [
  { id: 'orders', title: 'My Orders', icon: '📦', description: 'View your order history' },
  { id: 'addresses', title: 'My Addresses', icon: '📍', description: 'Manage delivery addresses' },
  { id: 'payment', title: 'Payment Methods', icon: '💳', description: 'Add or remove payment methods' },
  { id: 'notifications', title: 'Notifications', icon: '🔔', description: 'Manage notification preferences' },
  { id: 'settings', title: 'Settings', icon: '⚙️', description: 'App settings and preferences' },
  { id: 'support', title: 'Help & Support', icon: '💬', description: 'Get help and contact support' },
];

export default function AccountScreen() {
  const router = useRouter();
  const { user, isAuthenticated, register, login, logout, updateProfile } = useApp();
  const [mode, setMode] = useState<'login' | 'register'>('login');
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [password, setPassword] = useState('');
  const [message, setMessage] = useState('');
  const [showEditModal, setShowEditModal] = useState(false);
  const [editName, setEditName] = useState('');
  const [editEmail, setEditEmail] = useState('');
  const [editPhone, setEditPhone] = useState('');
  const [editProfilePicture, setEditProfilePicture] = useState('');

  const handleImageUpload = () => {
    Alert.alert(
      'Profile Picture',
      'Choose an option',
      [
        {
          text: 'Take Photo',
          onPress: () => launchCamera(),
        },
        {
          text: 'Choose from Gallery',
          onPress: () => launchImageLibrary(),
        },
        {
          text: 'Cancel',
          style: 'cancel',
        },
      ],
      { cancelable: true }
    );
  };

  const launchCamera = async () => {
    try {
      const result = await ImagePicker.launchCameraAsync({
        mediaTypes: ImagePicker.MediaTypeOptions.Images,
        allowsEditing: true,
        aspect: [1, 1],
        quality: 0.7,
      });

      if (!result.canceled && result.assets && result.assets[0]) {
        setEditProfilePicture(result.assets[0].uri);
        Alert.alert('Success', 'Profile picture updated from camera!');
      }
    } catch (error) {
      console.error('Camera Error:', error);
      Alert.alert('Error', 'Failed to access camera. Please check permissions.');
    }
  };

  const launchImageLibrary = async () => {
    try {
      const result = await ImagePicker.launchImageLibraryAsync({
        mediaTypes: ImagePicker.MediaTypeOptions.Images,
        allowsEditing: true,
        aspect: [1, 1],
        quality: 0.7,
      });

      if (!result.canceled && result.assets && result.assets[0]) {
        setEditProfilePicture(result.assets[0].uri);
        Alert.alert('Success', 'Profile picture updated from gallery!');
      }
    } catch (error) {
      console.error('Gallery Error:', error);
      Alert.alert('Error', 'Failed to access gallery. Please check permissions.');
    }
  };

  const handleRegister = () => {
    const result = register(name.trim(), email.trim(), phone.trim(), password);
    setMessage(result.message);
    if (result.success) {
      setName('');
      setEmail('');
      setPhone('');
      setPassword('');
    }
  };

  const handleLogin = () => {
    const result = login(email.trim(), password);
    setMessage(result.message);
    if (result.success) {
      setEmail('');
      setPassword('');
      setPhone('');
    }
  };

  const onLogout = () => {
    logout();
    setMessage('You have logged out successfully.');
  };

  const openEditModal = () => {
    if (user) {
      setEditName(user.name);
      setEditEmail(user.email);
      setEditPhone(user.phone || '');
      setEditProfilePicture(user.profilePicture || '');
      setShowEditModal(true);
    }
  };

  const handleUpdateProfile = () => {
    const result = updateProfile(editName.trim(), editEmail.trim(), editPhone.trim(), editProfilePicture);
    if (result.success) {
      setShowEditModal(false);
      Alert.alert('Success', result.message);
    } else {
      Alert.alert('Error', result.message);
    }
  };

  const handleMenuPress = (itemId: string) => {
    switch (itemId) {
      case 'orders':
        router.push('/account/orders');
        break;
      case 'addresses':
        router.push('/account/addresses');
        break;
      case 'payment':
        router.push('/account/payment');
        break;
      case 'notifications':
        router.push('/account/notifications');
        break;
      case 'settings':
        router.push('/account/settings');
        break;
      case 'support':
        router.push('/account/support');
        break;
      default:
        break;
    }
  };

  const handleLogout = () => {
    Alert.alert(
      'Logout',
      'Are you sure you want to logout?',
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Logout',
          style: 'destructive',
          onPress: () => {
            logout();
            router.push('/(tabs)/account');
          },
        },
      ]
    );
  };

  if (isAuthenticated && user) {
    return (
      <SafeAreaView style={styles.container}>
        <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.scrollContent}>
          <View style={styles.card}>
            <View style={styles.profileHeader}>
              <View style={styles.profilePictureContainer}>
                {user.profilePicture ? (
                  <Image source={{ uri: user.profilePicture }} style={styles.profilePicture} />
                ) : (
                  <View style={styles.defaultProfilePicture}>
                    <Text style={styles.profileInitial}>{user.name.charAt(0).toUpperCase()}</Text>
                  </View>
                )}
              </View>
              <View style={styles.profileInfo}>
                <Text style={styles.title}>{user.name}</Text>
                <Text style={styles.subTitle}>{user.email}</Text>
                {user.phone && <Text style={styles.phoneText}>{user.phone}</Text>}
              </View>
            </View>

            <View style={styles.divider} />
            <Text style={styles.mini}>You are logged in. Manage your account and orders here.</Text>

            <TouchableOpacity style={styles.editButton} onPress={openEditModal}>
              <Text style={styles.editButtonText}>Edit Profile</Text>
            </TouchableOpacity>
            {message ? <Text style={styles.message}>{message}</Text> : null}
          </View>

          <View style={styles.menuCard}>
            <Text style={styles.menuTitle}>Account Options</Text>
            {menuItems.map((item) => (
              <TouchableOpacity
                key={item.id}
                style={styles.menuItem}
                onPress={() => handleMenuPress(item.id)}
              >
                <View style={styles.menuItemLeft}>
                  <Text style={styles.menuIcon}>{item.icon}</Text>
                  <View style={styles.menuItemContent}>
                    <Text style={styles.menuItemTitle}>{item.title}</Text>
                    <Text style={styles.menuItemDescription}>{item.description}</Text>
                  </View>
                </View>
                <Text style={styles.menuArrow}>›</Text>
              </TouchableOpacity>
            ))}
          </View>

          <TouchableOpacity style={styles.logoutButton} onPress={handleLogout}>
            <Text style={styles.logoutButtonText}>Log Out</Text>
          </TouchableOpacity>

          <Modal
            animationType="slide"
            transparent={true}
            visible={showEditModal}
            onRequestClose={() => setShowEditModal(false)}
          >
            <View style={styles.modalOverlay}>
              <KeyboardAvoidingView 
                behavior={Platform.OS === 'ios' ? 'padding' : undefined}
                style={styles.modalKeyboardView}
              >
                <View style={styles.modalContent}>
                  <ScrollView 
                    showsVerticalScrollIndicator={false}
                    contentContainerStyle={styles.modalScrollContent}
                  >
                    <Text style={styles.modalTitle}>Edit Profile</Text>
                    
                    <TouchableOpacity 
                      style={styles.profilePictureButton}
                      onPress={handleImageUpload}
                    >
                      {editProfilePicture ? (
                        <Image source={{ uri: editProfilePicture }} style={styles.modalProfilePicture} />
                      ) : (
                        <View style={styles.modalDefaultProfilePicture}>
                          <Text style={styles.profileInitial}>{editName.charAt(0).toUpperCase()}</Text>
                        </View>
                      )}
                      <Text style={styles.changePhotoText}>Tap to Change Photo</Text>
                    </TouchableOpacity>
                    
                    <Text style={styles.inputLabel}>Full Name</Text>
                    <TextInput
                      style={styles.modalInput}
                      placeholder="Enter your full name"
                      placeholderTextColor="#9CA3AF"
                      value={editName}
                      onChangeText={setEditName}
                    />

                    <Text style={styles.inputLabel}>Email Address</Text>
                    <TextInput
                      style={styles.modalInput}
                      placeholder="Enter your email"
                      placeholderTextColor="#9CA3AF"
                      value={editEmail}
                      onChangeText={setEditEmail}
                      autoCapitalize="none"
                      keyboardType="email-address"
                    />

                    <Text style={styles.inputLabel}>Phone Number</Text>
                    <TextInput
                      style={styles.modalInput}
                      placeholder="Enter your phone number"
                      placeholderTextColor="#9CA3AF"
                      value={editPhone}
                      onChangeText={setEditPhone}
                      keyboardType="phone-pad"
                    />

                    <View style={styles.modalButtons}>
                      <TouchableOpacity
                        style={styles.cancelButton}
                        onPress={() => setShowEditModal(false)}
                      >
                        <Text style={styles.cancelButtonText}>Cancel</Text>
                      </TouchableOpacity>
                      <TouchableOpacity
                        style={styles.saveButton}
                        onPress={handleUpdateProfile}
                      >
                        <Text style={styles.saveButtonText}>Save Changes</Text>
                      </TouchableOpacity>
                    </View>
                  </ScrollView>
                </View>
              </KeyboardAvoidingView>
            </View>
          </Modal>
        </ScrollView>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.container}>
      <KeyboardAvoidingView
        style={styles.keyboardContainer}
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
      >
        <ScrollView
          showsVerticalScrollIndicator={false}
          keyboardShouldPersistTaps="handled"
          contentContainerStyle={styles.scrollContent}
        >
          <View style={styles.header}>
            <Text style={styles.headerTitle}>Account</Text>
            <Text style={styles.headerSubtitle}>Create account or log in to save your orders.</Text>
          </View>

          <View style={styles.tabRow}>
            <TouchableOpacity
              style={[styles.tab, mode === 'login' && styles.tabActive]}
              onPress={() => {
                setMode('login');
                setMessage('');
              }}
            >
              <Text style={[styles.tabText, mode === 'login' && styles.tabTextActive]}>Log In</Text>
            </TouchableOpacity>
            <TouchableOpacity
              style={[styles.tab, mode === 'register' && styles.tabActive]}
              onPress={() => {
                setMode('register');
                setMessage('');
              }}
            >
              <Text style={[styles.tabText, mode === 'register' && styles.tabTextActive]}>Create Account</Text>
            </TouchableOpacity>
          </View>

          <View style={styles.form}>
            {mode === 'register' && (
              <TextInput
                style={styles.input}
                placeholder="Full Name"
                placeholderTextColor="#9CA3AF"
                value={name}
                onChangeText={setName}
              />
            )}
            <TextInput
              style={styles.input}
              placeholder="Email"
              placeholderTextColor="#9CA3AF"
              autoCapitalize="none"
              keyboardType="email-address"
              value={email}
              onChangeText={setEmail}
            />
            {mode === 'register' && (
              <TextInput
                style={styles.input}
                placeholder="Phone Number"
                placeholderTextColor="#9CA3AF"
                keyboardType="phone-pad"
                value={phone}
                onChangeText={setPhone}
              />
            )}
            <TextInput
              style={styles.input}
              placeholder="Password"
              placeholderTextColor="#9CA3AF"
              secureTextEntry
              value={password}
              onChangeText={setPassword}
            />
            <TouchableOpacity
              style={styles.actionButton}
              onPress={mode === 'login' ? handleLogin : handleRegister}
            >
              <Text style={styles.actionButtonText}>{mode === 'login' ? 'Log In' : 'Create Account'}</Text>
            </TouchableOpacity>
            {message ? <Text style={styles.message}>{message}</Text> : null}
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#F9FAFB' },
  keyboardContainer: { flex: 1 },
  scrollContent: { paddingBottom: 24 },
  header: { paddingHorizontal: 20, paddingTop: 16, paddingBottom: 8 },
  headerTitle: { fontSize: 34, fontWeight: '700', color: '#1F2937', marginBottom: 6 },
  headerSubtitle: { color: '#6B7280', fontSize: 14, maxWidth: '84%' },
  tabRow: { flexDirection: 'row', marginHorizontal: 20, marginTop: 20, backgroundColor: '#FFFFFF', borderRadius: 12, borderWidth: 1, borderColor: '#E5E7EB', overflow: 'hidden' },
  tab: { flex: 1, paddingVertical: 12, justifyContent: 'center', alignItems: 'center', backgroundColor: '#FFFFFF' },
  tabActive: { backgroundColor: '#FF6B35' },
  tabText: { color: '#6B7280', fontWeight: '600' },
  tabTextActive: { color: '#FFFFFF' },
  form: { marginTop: 18, marginHorizontal: 20, backgroundColor: '#FFFFFF', borderRadius: 16, padding: 16, shadowColor: '#000', shadowOffset: { width: 0, height: 1 }, shadowOpacity: 0.08, shadowRadius: 4, elevation: 2 },
  input: { backgroundColor: '#F9FAFB', borderRadius: 10, borderWidth: 1, borderColor: '#E5E7EB', paddingHorizontal: 12, paddingVertical: 12, marginBottom: 12, color: '#111827' },
  actionButton: { backgroundColor: '#FF6B35', borderRadius: 10, paddingVertical: 14, alignItems: 'center', marginTop: 4 },
  actionButtonText: { color: '#FFFFFF', fontWeight: '700' },
  message: { marginTop: 12, color: '#111827', textAlign: 'center', fontSize: 14 },
  card: { margin: 20, backgroundColor: '#FFFFFF', borderRadius: 16, padding: 20, shadowColor: '#000', shadowOffset: { width: 0, height: 2 }, shadowOpacity: 0.1, shadowRadius: 4, elevation: 2 },
  profileHeader: { flexDirection: 'row', alignItems: 'center', marginBottom: 20 },
  profilePictureContainer: { marginRight: 16 },
  profilePicture: { width: 80, height: 80, borderRadius: 40 },
  defaultProfilePicture: { width: 80, height: 80, borderRadius: 40, backgroundColor: '#FF6B35', justifyContent: 'center', alignItems: 'center' },
  profileInitial: { fontSize: 32, fontWeight: '700', color: '#FFFFFF' },
  profileInfo: { flex: 1 },
  phoneText: { color: '#6B7280', fontSize: 14, marginTop: 4 },
  title: { fontSize: 28, fontWeight: '700', color: '#111827' },
  subTitle: { color: '#6B7280', marginTop: 6, marginBottom: 4 },
  divider: { height: 1, backgroundColor: '#E5E7EB', marginVertical: 14 },
  mini: { color: '#4B5563' },
  primaryButton: { marginTop: 14, backgroundColor: '#FF6B35', alignItems: 'center', paddingVertical: 12, borderRadius: 10 },
  primaryButtonText: { color: '#FFFFFF', fontWeight: '700' },
  editButton: { marginTop: 14, backgroundColor: '#3B82F6', alignItems: 'center', paddingVertical: 12, borderRadius: 10 },
  editButtonText: { color: '#FFFFFF', fontWeight: '700' },
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  modalKeyboardView: {
    flex: 1,
    justifyContent: 'center',
    width: '100%',
  },
  modalContent: {
    backgroundColor: '#FFFFFF',
    borderRadius: 20,
    padding: 24,
    width: '90%',
    maxHeight: '80%',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.25,
    shadowRadius: 8,
    elevation: 5,
  },
  modalScrollContent: {
    flexGrow: 1,
  },
  profilePictureButton: {
    alignItems: 'center',
    marginBottom: 20,
  },
  modalProfilePicture: {
    width: 100,
    height: 100,
    borderRadius: 50,
    marginBottom: 8,
  },
  modalDefaultProfilePicture: {
    width: 100,
    height: 100,
    borderRadius: 50,
    backgroundColor: '#FF6B35',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 8,
  },
  changePhotoText: {
    color: '#3B82F6',
    fontSize: 14,
    fontWeight: '600',
  },
  modalTitle: {
    fontSize: 24,
    fontWeight: '700',
    color: '#1F2937',
    marginBottom: 20,
    textAlign: 'center',
  },
  inputLabel: {
    fontSize: 16,
    fontWeight: '600',
    color: '#374151',
    marginBottom: 8,
  },
  modalInput: {
    backgroundColor: '#F9FAFB',
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#E5E7EB',
    paddingHorizontal: 16,
    paddingVertical: 14,
    marginBottom: 16,
    fontSize: 16,
    color: '#111827',
  },
  modalButtons: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 20,
  },
  cancelButton: {
    flex: 1,
    backgroundColor: '#E5E7EB',
    paddingVertical: 14,
    borderRadius: 12,
    marginRight: 8,
    alignItems: 'center',
  },
  cancelButtonText: {
    fontSize: 16,
    fontWeight: '600',
    color: '#6B7280',
  },
  saveButton: {
    flex: 1,
    backgroundColor: '#FF6B35',
    paddingVertical: 14,
    borderRadius: 12,
    marginLeft: 8,
    alignItems: 'center',
  },
  saveButtonText: {
    fontSize: 16,
    fontWeight: '600',
    color: '#FFFFFF',
  },
  menuCard: {
    margin: 20,
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    padding: 20,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 2,
  },
  menuTitle: {
    fontSize: 20,
    fontWeight: '700',
    color: '#1F2937',
    marginBottom: 16,
  },
  menuItem: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 16,
    borderBottomWidth: 1,
    borderBottomColor: '#F3F4F6',
  },
  menuItemLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  menuIcon: {
    fontSize: 24,
    marginRight: 16,
  },
  menuItemContent: {
    flex: 1,
  },
  menuItemTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#1F2937',
    marginBottom: 2,
  },
  menuItemDescription: {
    fontSize: 14,
    color: '#6B7280',
  },
  menuArrow: {
    fontSize: 20,
    color: '#9CA3AF',
    fontWeight: '300',
  },
  logoutButton: {
    backgroundColor: '#EF4444',
    borderRadius: 12,
    padding: 16,
    alignItems: 'center',
    marginTop: 20,
  },
  logoutButtonText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '600',
  },
});

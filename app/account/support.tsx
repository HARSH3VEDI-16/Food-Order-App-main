import { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Alert,
  Linking,
  Modal,
  TextInput,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

export default function SupportScreen() {
  const [showChatModal, setShowChatModal] = useState(false);
  const [showCallModal, setShowCallModal] = useState(false);
  const [chatMessage, setChatMessage] = useState('');
  const [chatMessages, setChatMessages] = useState([
    { id: '1', text: 'Hello! Welcome to Food App Support. How can I help you today?', isBot: true, time: '10:00 AM' },
  ]);

  const supportPhone = '+1 (555) 123-4567';
  const supportEmail = 'support@foodapp.com';

  const handleChatWithUs = () => {
    setShowChatModal(true);
  };

  const handleCallSupport = () => {
    setShowCallModal(true);
  };

  const makePhoneCall = () => {
    Alert.alert(
      'Call Support',
      `Do you want to call ${supportPhone}?`,
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Call Now',
          onPress: () => {
            Linking.openURL(`tel:${supportPhone}`).catch(() => {
              Alert.alert('Error', 'Unable to make phone call. Please dial manually.');
            });
          },
        },
      ]
    );
  };

  const sendChatMessage = () => {
    if (!chatMessage.trim()) return;

    const newMessage = {
      id: Date.now().toString(),
      text: chatMessage.trim(),
      isBot: false,
      time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    };

    setChatMessages([...chatMessages, newMessage]);
    setChatMessage('');

    // Simulate bot response
    setTimeout(() => {
      const botResponse = {
        id: (Date.now() + 1).toString(),
        text: getBotResponse(chatMessage),
        isBot: true,
        time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      };
      setChatMessages(prev => [...prev, botResponse]);
    }, 1000);
  };

  const getBotResponse = (userMessage: string) => {
    const message = userMessage.toLowerCase();
    if (message.includes('order') || message.includes('delivery')) {
      return 'I can help you with your order! Please provide your order number and I\'ll check the status for you.';
    } else if (message.includes('payment') || message.includes('refund')) {
      return 'For payment issues, I can help you process a refund or update your payment method. What seems to be the problem?';
    } else if (message.includes('account') || message.includes('login')) {
      return 'I can help you with account issues. Are you having trouble logging in or need to update your profile?';
    } else if (message.includes('menu') || message.includes('food')) {
      return 'Our menu includes a variety of delicious options! You can browse all available items in the Home section of the app.';
    } else {
      return 'Thank you for your message! A human support agent will join shortly to assist you further. Is there anything specific I can help with in the meantime?';
    }
  };

  const handleEmailSupport = () => {
    Linking.openURL(`mailto:${supportEmail}`).catch(() => {
      Alert.alert('Error', 'Unable to open email app. Please send an email to ' + supportEmail);
    });
  };

  const handleFAQ = () => {
    Alert.alert('FAQ', 'Frequently Asked Questions section coming soon!');
  };

  const handleLiveAgent = () => {
    Alert.alert('Live Agent', 'Connecting you to a live support agent... (Feature coming soon!)');
  };

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Help & Support</Text>
        <Text style={styles.headerSubtitle}>Get help and contact support</Text>
      </View>

      <ScrollView style={styles.scrollView}>
        <View style={styles.content}>
          {/* Quick Actions */}
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Quick Help</Text>
            
            <TouchableOpacity style={styles.primaryAction} onPress={handleChatWithUs}>
              <View style={styles.actionContent}>
                <Text style={styles.actionIcon}>💬</Text>
                <View style={styles.actionInfo}>
                  <Text style={styles.actionTitle}>Chat with Us</Text>
                  <Text style={styles.actionDescription}>Start a conversation with our support bot</Text>
                </View>
              </View>
              <Text style={styles.actionArrow}>›</Text>
            </TouchableOpacity>

            <TouchableOpacity style={styles.secondaryAction} onPress={handleCallSupport}>
              <View style={styles.actionContent}>
                <Text style={styles.actionIcon}>📞</Text>
                <View style={styles.actionInfo}>
                  <Text style={styles.actionTitle}>Call Support</Text>
                  <Text style={styles.actionDescription}>Speak with a support representative</Text>
                </View>
              </View>
              <Text style={styles.actionArrow}>›</Text>
            </TouchableOpacity>
          </View>

          {/* Common Issues */}
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Common Issues</Text>
            
            <TouchableOpacity style={styles.issueItem} onPress={handleFAQ}>
              <Text style={styles.issueIcon}>❓</Text>
              <View style={styles.issueInfo}>
                <Text style={styles.issueTitle}>Order Not Delivered</Text>
                <Text style={styles.issueDescription}>What to do if your order hasn't arrived</Text>
              </View>
            </TouchableOpacity>

            <TouchableOpacity style={styles.issueItem} onPress={handleFAQ}>
              <Text style={styles.issueIcon}>💳</Text>
              <View style={styles.issueInfo}>
                <Text style={styles.issueTitle}>Payment Problems</Text>
                <Text style={styles.issueDescription}>Issues with payments and refunds</Text>
              </View>
            </TouchableOpacity>

            <TouchableOpacity style={styles.issueItem} onPress={handleFAQ}>
              <Text style={styles.issueIcon}>👤</Text>
              <View style={styles.issueInfo}>
                <Text style={styles.issueTitle}>Account Issues</Text>
                <Text style={styles.issueDescription}>Login and profile problems</Text>
              </View>
            </TouchableOpacity>

            <TouchableOpacity style={styles.issueItem} onPress={handleFAQ}>
              <Text style={styles.issueIcon}>🍔</Text>
              <View style={styles.issueInfo}>
                <Text style={styles.issueTitle}>Menu & Food Quality</Text>
                <Text style={styles.issueDescription}>Questions about food and menu items</Text>
              </View>
            </TouchableOpacity>
          </View>

          {/* Contact Information */}
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Contact Information</Text>
            
            <TouchableOpacity style={styles.contactItem} onPress={handleEmailSupport}>
              <Text style={styles.contactIcon}>📧</Text>
              <View style={styles.contactInfo}>
                <Text style={styles.contactTitle}>Email Support</Text>
                <Text style={styles.contactValue}>{supportEmail}</Text>
                <Text style={styles.contactDescription}>We'll respond within 24 hours</Text>
              </View>
            </TouchableOpacity>

            <View style={styles.contactItem}>
              <Text style={styles.contactIcon}>📞</Text>
              <View style={styles.contactInfo}>
                <Text style={styles.contactTitle}>Phone Support</Text>
                <Text style={styles.contactValue}>{supportPhone}</Text>
                <Text style={styles.contactDescription}>Available 9 AM - 6 PM, Mon-Fri</Text>
              </View>
            </View>

            <View style={styles.contactItem}>
              <Text style={styles.contactIcon}>🕐</Text>
              <View style={styles.contactInfo}>
                <Text style={styles.contactTitle}>Response Time</Text>
                <Text style={styles.contactValue}>Usually within 2 hours</Text>
                <Text style={styles.contactDescription}>During business hours</Text>
              </View>
            </View>
          </View>

          {/* Additional Resources */}
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Resources</Text>
            
            <TouchableOpacity style={styles.resourceItem} onPress={handleFAQ}>
              <Text style={styles.resourceIcon}>📚</Text>
              <Text style={styles.resourceTitle}>FAQ & Help Center</Text>
              <Text style={styles.resourceArrow}>›</Text>
            </TouchableOpacity>

            <TouchableOpacity style={styles.resourceItem} onPress={handleLiveAgent}>
              <Text style={styles.resourceIcon}>👥</Text>
              <Text style={styles.resourceTitle}>Request Live Agent</Text>
              <Text style={styles.resourceArrow}>›</Text>
            </TouchableOpacity>

            <TouchableOpacity style={styles.resourceItem} onPress={handleFAQ}>
              <Text style={styles.resourceIcon}>📖</Text>
              <Text style={styles.resourceTitle}>User Guide</Text>
              <Text style={styles.resourceArrow}>›</Text>
            </TouchableOpacity>
          </View>
        </View>
      </ScrollView>

      {/* Chat Modal */}
      <Modal
        animationType="slide"
        transparent={true}
        visible={showChatModal}
        onRequestClose={() => setShowChatModal(false)}
      >
        <View style={styles.chatModalOverlay}>
          <View style={styles.chatModalContent}>
            <View style={styles.chatHeader}>
              <Text style={styles.chatTitle}>Support Chat</Text>
              <TouchableOpacity onPress={() => setShowChatModal(false)}>
                <Text style={styles.chatClose}>✕</Text>
              </TouchableOpacity>
            </View>

            <ScrollView style={styles.chatMessages}>
              {chatMessages.map((message) => (
                <View
                  key={message.id}
                  style={[
                    styles.chatMessage,
                    message.isBot ? styles.botMessage : styles.userMessage,
                  ]}
                >
                  <Text style={[
                    styles.chatMessageText,
                    message.isBot ? styles.botMessageText : styles.userMessageText,
                  ]}>
                    {message.text}
                  </Text>
                  <Text style={styles.chatMessageTime}>{message.time}</Text>
                </View>
              ))}
            </ScrollView>

            <View style={styles.chatInputContainer}>
              <TextInput
                style={styles.chatInput}
                placeholder="Type your message..."
                value={chatMessage}
                onChangeText={setChatMessage}
                multiline
              />
              <TouchableOpacity style={styles.chatSendButton} onPress={sendChatMessage}>
                <Text style={styles.chatSendText}>Send</Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </Modal>

      {/* Call Modal */}
      <Modal
        animationType="slide"
        transparent={true}
        visible={showCallModal}
        onRequestClose={() => setShowCallModal(false)}
      >
        <View style={styles.callModalOverlay}>
          <View style={styles.callModalContent}>
            <View style={styles.callHeader}>
              <Text style={styles.callTitle}>Call Support</Text>
              <TouchableOpacity onPress={() => setShowCallModal(false)}>
                <Text style={styles.callClose}>✕</Text>
              </TouchableOpacity>
            </View>

            <View style={styles.callContent}>
              <Text style={styles.callIcon}>📞</Text>
              <Text style={styles.callNumber}>{supportPhone}</Text>
              <Text style={styles.callDescription}>
                Our support team is available to help you with any questions or issues you may have.
              </Text>
              <Text style={styles.callHours}>Available: 9 AM - 6 PM, Monday - Friday</Text>
            </View>

            <View style={styles.callButtons}>
              <TouchableOpacity
                style={styles.cancelButton}
                onPress={() => setShowCallModal(false)}
              >
                <Text style={styles.cancelButtonText}>Cancel</Text>
              </TouchableOpacity>
              <TouchableOpacity style={styles.callButton} onPress={makePhoneCall}>
                <Text style={styles.callButtonText}>Call Now</Text>
              </TouchableOpacity>
            </View>
          </View>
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
  section: {
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    padding: 20,
    marginBottom: 20,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 2,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: '700',
    color: '#1F2937',
    marginBottom: 16,
  },
  primaryAction: {
    backgroundColor: '#FF6B35',
    borderRadius: 12,
    padding: 16,
    marginBottom: 12,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  secondaryAction: {
    backgroundColor: '#F3F4F6',
    borderRadius: 12,
    padding: 16,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  actionContent: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  actionIcon: {
    fontSize: 24,
    marginRight: 12,
  },
  actionInfo: {
    flex: 1,
  },
  actionTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#1F2937',
    marginBottom: 2,
  },
  actionDescription: {
    fontSize: 14,
    color: '#6B7280',
  },
  actionArrow: {
    fontSize: 20,
    color: '#FFFFFF',
    fontWeight: '300',
  },
  secondaryActionArrow: {
    fontSize: 20,
    color: '#6B7280',
    fontWeight: '300',
  },
  issueItem: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#F3F4F6',
  },
  issueIcon: {
    fontSize: 20,
    marginRight: 12,
  },
  issueInfo: {
    flex: 1,
  },
  issueTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#1F2937',
    marginBottom: 2,
  },
  issueDescription: {
    fontSize: 14,
    color: '#6B7280',
  },
  contactItem: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#F3F4F6',
  },
  contactIcon: {
    fontSize: 20,
    marginRight: 12,
  },
  contactInfo: {
    flex: 1,
  },
  contactTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#1F2937',
    marginBottom: 2,
  },
  contactValue: {
    fontSize: 14,
    fontWeight: '600',
    color: '#FF6B35',
    marginBottom: 2,
  },
  contactDescription: {
    fontSize: 14,
    color: '#6B7280',
  },
  resourceItem: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#F3F4F6',
  },
  resourceIcon: {
    fontSize: 20,
    marginRight: 12,
  },
  resourceTitle: {
    flex: 1,
    fontSize: 16,
    fontWeight: '600',
    color: '#1F2937',
  },
  resourceArrow: {
    fontSize: 20,
    color: '#9CA3AF',
    fontWeight: '300',
  },
  chatModalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
    justifyContent: 'center',
  },
  chatModalContent: {
    backgroundColor: '#FFFFFF',
    borderRadius: 20,
    margin: 20,
    flex: 1,
    maxHeight: '80%',
  },
  chatHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 20,
    borderBottomWidth: 1,
    borderBottomColor: '#E5E7EB',
  },
  chatTitle: {
    fontSize: 20,
    fontWeight: '700',
    color: '#1F2937',
  },
  chatClose: {
    fontSize: 24,
    color: '#6B7280',
  },
  chatMessages: {
    flex: 1,
    padding: 20,
  },
  chatMessage: {
    marginBottom: 12,
    maxWidth: '80%',
  },
  botMessage: {
    alignSelf: 'flex-start',
  },
  userMessage: {
    alignSelf: 'flex-end',
  },
  chatMessageText: {
    fontSize: 14,
    lineHeight: 20,
    padding: 12,
    borderRadius: 16,
  },
  botMessageText: {
    backgroundColor: '#F3F4F6',
    color: '#1F2937',
  },
  userMessageText: {
    backgroundColor: '#FF6B35',
    color: '#FFFFFF',
  },
  chatMessageTime: {
    fontSize: 12,
    color: '#6B7280',
    marginTop: 4,
    paddingHorizontal: 4,
  },
  chatInputContainer: {
    flexDirection: 'row',
    padding: 20,
    borderTopWidth: 1,
    borderTopColor: '#E5E7EB',
    alignItems: 'flex-end',
  },
  chatInput: {
    flex: 1,
    backgroundColor: '#F3F4F6',
    borderRadius: 20,
    paddingHorizontal: 16,
    paddingVertical: 12,
    marginRight: 12,
    maxHeight: 100,
  },
  chatSendButton: {
    backgroundColor: '#FF6B35',
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderRadius: 20,
  },
  chatSendText: {
    color: '#FFFFFF',
    fontWeight: '600',
  },
  callModalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
    justifyContent: 'center',
  },
  callModalContent: {
    backgroundColor: '#FFFFFF',
    borderRadius: 20,
    padding: 24,
    margin: 20,
  },
  callHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 24,
  },
  callTitle: {
    fontSize: 20,
    fontWeight: '700',
    color: '#1F2937',
  },
  callClose: {
    fontSize: 24,
    color: '#6B7280',
  },
  callContent: {
    alignItems: 'center',
    marginBottom: 32,
  },
  callIcon: {
    fontSize: 48,
    marginBottom: 16,
  },
  callNumber: {
    fontSize: 24,
    fontWeight: '700',
    color: '#1F2937',
    marginBottom: 8,
  },
  callDescription: {
    fontSize: 16,
    color: '#4B5563',
    textAlign: 'center',
    marginBottom: 8,
    lineHeight: 24,
  },
  callHours: {
    fontSize: 14,
    color: '#6B7280',
    textAlign: 'center',
  },
  callButtons: {
    flexDirection: 'row',
    gap: 12,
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
  callButton: {
    flex: 1,
    backgroundColor: '#FF6B35',
    paddingVertical: 14,
    borderRadius: 12,
    alignItems: 'center',
  },
  callButtonText: {
    color: '#FFFFFF',
    fontWeight: '600',
    fontSize: 16,
  },
});

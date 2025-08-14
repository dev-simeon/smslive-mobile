import { Feather } from '@expo/vector-icons';
import React, { useEffect, useState } from 'react';
import {
  Alert,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import { useAuth } from '../../lib/AuthContext';
import { APIError, smsLive247API } from '../../lib/smslive247';
import { Colors } from '../../src/constants/Colors';
import { Sizes } from '../../src/constants/Sizes';
import Button from '../components/Button';
import Input from '../components/Input';

interface SendSMSForm {
  to: string;
  message: string;
  from: string;
}

interface SenderID {
  id: string;
  senderId: string;
  status: string;
}

export default function SendSMSScreen() {
  const { user } = useAuth();
  const [formData, setFormData] = useState<SendSMSForm>({
    to: '',
    message: '',
    from: '',
  });
  const [formErrors, setFormErrors] = useState<Partial<SendSMSForm>>({});
  const [loading, setLoading] = useState(false);
  const [senderIds, setSenderIds] = useState<SenderID[]>([]);
  const [loadingSenderIds, setLoadingSenderIds] = useState(true);
  const [selectedSenderId, setSelectedSenderId] = useState<string>('');

  useEffect(() => {
    fetchSenderIds();
  }, []);

  const fetchSenderIds = async () => {
    try {
      const response = await smsLive247API.getSenderIds();
      const data = response.data ?? [];
      setSenderIds(data);
      // Set first sender ID as default
      if (data.length > 0) {
        setSelectedSenderId(data[0].senderId);
        setFormData(prev => ({ ...prev, from: data[0].senderId }));
      }
    } catch (error) {
      console.error('Failed to fetch sender IDs:', error);
    } finally {
      setLoadingSenderIds(false);
    }
  };

  const validateForm = (): boolean => {
    const errors: Partial<SendSMSForm> = {};
    
    if (!formData.to) {
      errors.to = 'Phone number is required';
    } else if (!/^\+?[1-9]\d{1,14}$/.test(formData.to.replace(/\s/g, ''))) {
      errors.to = 'Please enter a valid phone number';
    }
    
    if (!formData.message) {
      errors.message = 'Message is required';
    } else if (formData.message.length > 160) {
      errors.message = 'Message must not exceed 160 characters';
    }

    if (!formData.from) {
      errors.from = 'Sender ID is required';
    }
    
    setFormErrors(errors);
    return Object.keys(errors).length === 0;
  };

  const handleSendSMS = async () => {
    if (!validateForm()) return;
    
    setLoading(true);
    try {
      await smsLive247API.sendSMS({
        to: formData.to.replace(/\s/g, ''), // Remove spaces
        message: formData.message,
        from: formData.from,
      });
      
      Alert.alert(
        'SMS Sent Successfully!',
        `Your message has been sent to ${formData.to}`,
        [
          {
            text: 'Send Another',
            onPress: () => {
              setFormData(prev => ({ ...prev, to: '', message: '' }));
            }
          },
          { text: 'OK', style: 'default' }
        ]
      );
    } catch (error) {
      let errorMessage = 'Failed to send SMS';
      
      if (error instanceof APIError) {
        errorMessage = error.message;
      }
      
      Alert.alert('Send Failed', errorMessage);
    } finally {
      setLoading(false);
    }
  };

  const handleInputChange = (field: keyof SendSMSForm, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
    // Clear field error when user starts typing
    if (formErrors[field]) {
      setFormErrors(prev => ({ ...prev, [field]: undefined }));
    }
  };

  const charactersLeft = 160 - formData.message.length;

  return (
    <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
      <View style={styles.content}>
        {/* Header */}
        <View style={styles.header}>
          <View style={styles.iconContainer}>
            <Feather name="send" size={24} color={Colors.primary} />
          </View>
          <Text style={styles.title}>Send SMS</Text>
          <Text style={styles.subtitle}>
            Send SMS messages to your customers
          </Text>
        </View>

        {/* Account Info */}
        <View style={styles.infoCard}>
          <Text style={styles.infoTitle}>Account Balance</Text>
          <Text style={styles.balance}>{user?.balance || 0} Credits</Text>
        </View>

        {/* Send Form */}
        <View style={styles.formCard}>
          <Text style={styles.formTitle}>Compose Message</Text>
          
          <Input
            label="Phone Number"
            placeholder="e.g., +234 803 123 4567"
            value={formData.to}
            onChangeText={(text) => handleInputChange('to', text)}
            error={formErrors.to}
            keyboardType="phone-pad"
            leftIcon="phone"
            helperText="Include country code for international numbers"
          />
          
          {/* Sender ID Selection */}
          <View style={styles.senderSection}>
            <Text style={styles.senderLabel}>Sender ID</Text>
            {loadingSenderIds ? (
              <Text style={styles.loadingText}>Loading sender IDs...</Text>
            ) : senderIds.length > 0 ? (
              <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.senderScrollView}>
                {senderIds.map((sender) => (
                  <TouchableOpacity
                    key={sender.id}
                    style={[
                      styles.senderOption,
                      selectedSenderId === sender.senderId && styles.senderOptionSelected,
                    ]}
                    onPress={() => {
                      setSelectedSenderId(sender.senderId);
                      setFormData(prev => ({ ...prev, from: sender.senderId }));
                    }}
                  >
                    <Text
                      style={[
                        styles.senderText,
                        selectedSenderId === sender.senderId && styles.senderTextSelected,
                      ]}
                    >
                      {sender.senderId}
                    </Text>
                  </TouchableOpacity>
                ))}
              </ScrollView>
            ) : (
              <View style={styles.noSenderContainer}>
                <Text style={styles.noSenderText}>No sender IDs available</Text>
                <Text style={styles.noSenderSubtext}>Contact support to set up sender IDs</Text>
              </View>
            )}
          </View>
          
          <View style={styles.messageContainer}>
            <Input
              label="Message"
              placeholder="Type your message here..."
              value={formData.message}
              onChangeText={(text) => handleInputChange('message', text)}
              error={formErrors.message}
              multiline
              inputStyle={styles.messageInput}
              containerStyle={styles.messageInputContainer}
            />
            <Text style={[
              styles.characterCount,
              charactersLeft < 0 && styles.characterCountError
            ]}>
              {charactersLeft} characters remaining
            </Text>
          </View>
          
          <Button
            title="Send SMS"
            onPress={handleSendSMS}
            loading={loading}
            disabled={!formData.to || !formData.message || !formData.from || loading}
            size="large"
            style={styles.sendButton}
          />
        </View>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.backgroundSecondary,
  },
  content: {
    padding: Sizes.lg,
  },
  header: {
    alignItems: 'center',
    marginBottom: Sizes.xl,
  },
  iconContainer: {
    width: 60,
    height: 60,
    borderRadius: 30,
    backgroundColor: `${Colors.primary}15`,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: Sizes.md,
  },
  title: {
    fontSize: Sizes.fontSize.xxl,
    fontWeight: '800',
    color: Colors.text,
    marginBottom: Sizes.xs,
  },
  subtitle: {
    fontSize: Sizes.fontSize.lg,
    color: Colors.textSecondary,
    textAlign: 'center',
  },
  infoCard: {
    backgroundColor: Colors.background,
    borderRadius: Sizes.borderRadius.lg,
    padding: Sizes.lg,
    marginBottom: Sizes.lg,
    alignItems: 'center',
    elevation: 2,
    shadowColor: Colors.shadow,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
  },
  infoTitle: {
    fontSize: Sizes.fontSize.md,
    color: Colors.textSecondary,
    marginBottom: Sizes.xs,
  },
  balance: {
    fontSize: Sizes.fontSize.xl,
    fontWeight: '700',
    color: Colors.primary,
  },
  formCard: {
    backgroundColor: Colors.background,
    borderRadius: Sizes.borderRadius.lg,
    padding: Sizes.lg,
    elevation: 2,
    shadowColor: Colors.shadow,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
  },
  formTitle: {
    fontSize: Sizes.fontSize.lg,
    fontWeight: '700',
    color: Colors.text,
    marginBottom: Sizes.lg,
    textAlign: 'center',
  },
  senderSection: {
    marginBottom: Sizes.lg,
  },
  senderLabel: {
    fontSize: Sizes.fontSize.md,
    fontWeight: '600',
    color: Colors.text,
    marginBottom: Sizes.sm,
  },
  loadingText: {
    fontSize: Sizes.fontSize.md,
    color: Colors.textMuted,
    textAlign: 'center',
    padding: Sizes.md,
  },
  senderScrollView: {
    marginBottom: Sizes.sm,
  },
  senderOption: {
    paddingHorizontal: Sizes.md,
    paddingVertical: Sizes.sm,
    borderRadius: Sizes.borderRadius.md,
    borderWidth: 1,
    borderColor: Colors.border,
    marginRight: Sizes.sm,
    backgroundColor: Colors.backgroundSecondary,
  },
  senderOptionSelected: {
    borderColor: Colors.primary,
    backgroundColor: `${Colors.primary}15`,
  },
  senderText: {
    fontSize: Sizes.fontSize.md,
    color: Colors.textSecondary,
    fontWeight: '500',
  },
  senderTextSelected: {
    color: Colors.primary,
    fontWeight: '700',
  },
  noSenderContainer: {
    alignItems: 'center',
    padding: Sizes.lg,
    backgroundColor: Colors.backgroundSecondary,
    borderRadius: Sizes.borderRadius.md,
  },
  noSenderText: {
    fontSize: Sizes.fontSize.md,
    fontWeight: '600',
    color: Colors.textSecondary,
    marginBottom: Sizes.xs,
  },
  noSenderSubtext: {
    fontSize: Sizes.fontSize.sm,
    color: Colors.textMuted,
    textAlign: 'center',
  },
  messageContainer: {
    marginBottom: Sizes.lg,
  },
  messageInput: {
    height: 100,
    textAlignVertical: 'top',
  },
  messageInputContainer: {
    marginBottom: Sizes.xs,
  },
  characterCount: {
    fontSize: Sizes.fontSize.sm,
    color: Colors.textMuted,
    textAlign: 'right',
  },
  characterCountError: {
    color: Colors.error,
  },
  sendButton: {
    marginTop: Sizes.md,
  },
});
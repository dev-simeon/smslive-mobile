import { Feather } from '@expo/vector-icons';
import React, { useCallback, useEffect, useState } from 'react';
import {
  Alert,
  RefreshControl,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import { APIError, smsLive247API } from '../../lib/smslive247';
import { Colors } from '../../src/constants/Colors';
import { Sizes } from '../../src/constants/Sizes';

interface SMSMessage {
  id: string;
  to: string;
  from: string;
  message: string;
  status: string;
  credits: number;
  createdAt: string;
  deliveredAt?: string;
  batchId?: string;
}

export default function MessagesScreen() {
  const [messages, setMessages] = useState<SMSMessage[]>([]);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [currentPage, setCurrentPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);

  useEffect(() => {
    fetchMessages();
  }, []);

  const fetchMessages = async (page: number = 1, refresh: boolean = false) => {
    try {
      if (refresh) {
        setRefreshing(true);
      } else {
        setLoading(true);
      }

      const response = await smsLive247API.getMessages(page, 20);
      
      if (response.data) {
        if (refresh || page === 1) {
          setMessages(response.data ?? []);
        } else {
          setMessages(prev => [...prev, ...(response.data ?? [])]);
        }
        
        if (response.paging) {
          setTotalPages(response.paging.totalPages);
          setCurrentPage(response.paging.pageNo);
        }
      }
    } catch (error) {
      let errorMessage = 'Failed to load messages';
      
      if (error instanceof APIError) {
        errorMessage = error.message;
      }
      
      Alert.alert('Error', errorMessage);
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  };

  const onRefresh = useCallback(() => {
    fetchMessages(1, true);
  }, []);

  const loadMore = () => {
    if (currentPage < totalPages && !loading) {
      fetchMessages(currentPage + 1);
    }
  };

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString() + ' ' + date.toLocaleTimeString([], { 
      hour: '2-digit', 
      minute: '2-digit' 
    });
  };

  const getStatusColor = (status: string) => {
    switch (status.toLowerCase()) {
      case 'delivered':
        return Colors.success;
      case 'sent':
        return Colors.info;
      case 'pending':
        return Colors.warning;
      case 'failed':
        return Colors.error;
      default:
        return Colors.textMuted;
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status.toLowerCase()) {
      case 'delivered':
        return 'check-circle';
      case 'sent':
        return 'send';
      case 'pending':
        return 'clock';
      case 'failed':
        return 'x-circle';
      default:
        return 'help-circle';
    }
  };

  const renderMessage = (message: SMSMessage) => (
    <TouchableOpacity key={message.id} style={styles.messageCard}>
      <View style={styles.messageHeader}>
        <View style={styles.recipientContainer}>
          <Feather name="user" size={16} color={Colors.textMuted} />
          <Text style={styles.recipient}>{message.to}</Text>
        </View>
        
        <View style={[styles.statusContainer, { backgroundColor: `${getStatusColor(message.status)}15` }]}>
          <Feather 
            name={getStatusIcon(message.status) as any} 
            size={12} 
            color={getStatusColor(message.status)} 
          />
          <Text style={[styles.status, { color: getStatusColor(message.status) }]}>
            {message.status.toUpperCase()}
          </Text>
        </View>
      </View>
      
      <Text style={styles.messageContent} numberOfLines={2}>
        {message.message}
      </Text>
      
      <View style={styles.messageFooter}>
        <View style={styles.fromContainer}>
          <Text style={styles.fromLabel}>From: </Text>
          <Text style={styles.fromValue}>{message.from}</Text>
        </View>
        
        <View style={styles.metaContainer}>
          <View style={styles.creditsContainer}>
            <Feather name="credit-card" size={12} color={Colors.textMuted} />
            <Text style={styles.credits}>{message.credits}</Text>
          </View>
          
          <Text style={styles.date}>
            {formatDate(message.createdAt)}
          </Text>
        </View>
      </View>
      
      {message.deliveredAt && (
        <View style={styles.deliveredContainer}>
          <Feather name="check" size={12} color={Colors.success} />
          <Text style={styles.deliveredText}>
            Delivered: {formatDate(message.deliveredAt)}
          </Text>
        </View>
      )}
    </TouchableOpacity>
  );

  return (
    <View style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <View style={styles.iconContainer}>
          <Feather name="message-square" size={24} color={Colors.primary} />
        </View>
        <Text style={styles.title}>Sent Messages</Text>
        <Text style={styles.subtitle}>
          View your message history and delivery status
        </Text>
      </View>

      {/* Messages List */}
      <ScrollView
        style={styles.messagesContainer}
        showsVerticalScrollIndicator={false}
        refreshControl={
          <RefreshControl
            refreshing={refreshing}
            onRefresh={onRefresh}
            colors={[Colors.primary]}
            tintColor={Colors.primary}
          />
        }
        onMomentumScrollEnd={({ nativeEvent }) => {
          const { layoutMeasurement, contentOffset, contentSize } = nativeEvent;
          if (layoutMeasurement.height + contentOffset.y >= contentSize.height - 20) {
            loadMore();
          }
        }}
      >
        {loading && messages.length === 0 ? (
          <View style={styles.loadingContainer}>
            <Text style={styles.loadingText}>Loading messages...</Text>
          </View>
        ) : messages.length === 0 ? (
          <View style={styles.emptyContainer}>
            <Feather name="message-square" size={48} color={Colors.textMuted} />
            <Text style={styles.emptyTitle}>No Messages Yet</Text>
            <Text style={styles.emptyText}>
              Your sent messages will appear here
            </Text>
          </View>
        ) : (
          <>
            {messages.map(renderMessage)}
            
            {currentPage < totalPages && (
              <TouchableOpacity style={styles.loadMoreButton} onPress={loadMore}>
                <Text style={styles.loadMoreText}>
                  {loading ? 'Loading...' : 'Load More'}
                </Text>
              </TouchableOpacity>
            )}
            
            {messages.length > 0 && (
              <View style={styles.summaryContainer}>
                <Text style={styles.summaryText}>
                  Showing {messages.length} messages
                </Text>
              </View>
            )}
          </>
        )}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.backgroundSecondary,
  },
  header: {
    alignItems: 'center',
    paddingHorizontal: Sizes.lg,
    paddingTop: Sizes.xl,
    paddingBottom: Sizes.lg,
    backgroundColor: Colors.background,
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
  messagesContainer: {
    flex: 1,
    paddingHorizontal: Sizes.lg,
  },
  messageCard: {
    backgroundColor: Colors.background,
    borderRadius: Sizes.borderRadius.lg,
    padding: Sizes.lg,
    marginVertical: Sizes.sm,
    elevation: 2,
    shadowColor: Colors.shadow,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
  },
  messageHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: Sizes.md,
  },
  recipientContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  recipient: {
    fontSize: Sizes.fontSize.lg,
    fontWeight: '600',
    color: Colors.text,
    marginLeft: Sizes.xs,
  },
  statusContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: Sizes.sm,
    paddingVertical: Sizes.xs,
    borderRadius: Sizes.borderRadius.sm,
  },
  status: {
    fontSize: Sizes.fontSize.xs,
    fontWeight: '700',
    marginLeft: Sizes.xs,
  },
  messageContent: {
    fontSize: Sizes.fontSize.md,
    color: Colors.text,
    lineHeight: 20,
    marginBottom: Sizes.md,
  },
  messageFooter: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-end',
  },
  fromContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  fromLabel: {
    fontSize: Sizes.fontSize.sm,
    color: Colors.textMuted,
  },
  fromValue: {
    fontSize: Sizes.fontSize.sm,
    fontWeight: '600',
    color: Colors.textSecondary,
  },
  metaContainer: {
    alignItems: 'flex-end',
  },
  creditsContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: Sizes.xs,
  },
  credits: {
    fontSize: Sizes.fontSize.sm,
    color: Colors.textMuted,
    marginLeft: Sizes.xs,
  },
  date: {
    fontSize: Sizes.fontSize.sm,
    color: Colors.textMuted,
  },
  deliveredContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: Sizes.sm,
    paddingTop: Sizes.sm,
    borderTopWidth: 1,
    borderTopColor: Colors.borderLight,
  },
  deliveredText: {
    fontSize: Sizes.fontSize.sm,
    color: Colors.success,
    marginLeft: Sizes.xs,
    fontWeight: '500',
  },
  loadingContainer: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: Sizes.xxxl,
  },
  loadingText: {
    fontSize: Sizes.fontSize.lg,
    color: Colors.textMuted,
  },
  emptyContainer: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: Sizes.xxxl,
  },
  emptyTitle: {
    fontSize: Sizes.fontSize.xl,
    fontWeight: '600',
    color: Colors.text,
    marginTop: Sizes.lg,
    marginBottom: Sizes.sm,
  },
  emptyText: {
    fontSize: Sizes.fontSize.md,
    color: Colors.textMuted,
    textAlign: 'center',
  },
  loadMoreButton: {
    backgroundColor: Colors.backgroundSecondary,
    borderRadius: Sizes.borderRadius.md,
    paddingVertical: Sizes.md,
    alignItems: 'center',
    marginVertical: Sizes.lg,
    borderWidth: 1,
    borderColor: Colors.border,
  },
  loadMoreText: {
    fontSize: Sizes.fontSize.md,
    color: Colors.primary,
    fontWeight: '600',
  },
  summaryContainer: {
    alignItems: 'center',
    paddingVertical: Sizes.lg,
  },
  summaryText: {
    fontSize: Sizes.fontSize.sm,
    color: Colors.textMuted,
  },
});
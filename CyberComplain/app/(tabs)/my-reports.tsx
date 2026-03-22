import { db } from '@/config/firebase';
import { useAuth } from '@/context/AuthContext';
import { useFocusEffect } from '@react-navigation/native';
import { collection, getDocs, query, where } from 'firebase/firestore';
import { useCallback, useState } from 'react';
import { ActivityIndicator, FlatList, StatusBar, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

export default function MyReportsScreen() {
  const { user } = useAuth();
  const [reports, setReports] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useFocusEffect(
    useCallback(() => {
      if (user?.uid) {
        fetchUserReports();
      }
    }, [user?.uid])
  );

  const fetchUserReports = async () => {
    try {
      if (!user?.uid) return;

      const reportsRef = collection(db, 'complaints');
      const q = query(reportsRef, where('userId', '==', user.uid));
      const querySnapshot = await getDocs(q);

      const fetchedReports: any[] = [];
      querySnapshot.forEach((doc) => {
        fetchedReports.push({
          id: doc.id,
          ...doc.data(),
        });
      });

      // Sort by date descending
      fetchedReports.sort((a, b) => {
        const dateA = a.createdAt?.toDate?.() || new Date(0);
        const dateB = b.createdAt?.toDate?.() || new Date(0);
        return dateB - dateA;
      });

      setReports(fetchedReports);
    } catch (error) {
      console.error('Error fetching reports:', error);
    } finally {
      setLoading(false);
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'under_review':
        return '#ff9800';
      case 'resolved':
        return '#4CAF82';
      case 'rejected':
        return '#f44336';
      default:
        return '#6BA3F5';
    }
  };

  const getStatusLabel = (status: string) => {
    switch (status) {
      case 'under_review':
        return 'Under Review';
      case 'resolved':
        return 'Resolved';
      case 'rejected':
        return 'Rejected';
      default:
        return 'Unknown';
    }
  };

  const renderReportCard = ({ item }: { item: any }) => (
    <View style={styles.reportCard}>
      <View style={styles.cardHeader}>
        <View>
          <Text style={styles.ticketId}>{item.ticketId}</Text>
          <Text style={styles.crimeType}>{item.crimeType}</Text>
        </View>
        <View
          style={[
            styles.statusBadge,
            { backgroundColor: getStatusColor(item.status) + '20', borderColor: getStatusColor(item.status) },
          ]}
        >
          <Text style={[styles.statusText, { color: getStatusColor(item.status) }]}>
            ● {getStatusLabel(item.status)}
          </Text>
        </View>
      </View>

      <View style={styles.divider} />

      <View style={styles.cardInfo}>
        <Text style={styles.infoLabel}>Description</Text>
        <Text style={styles.description} numberOfLines={2}>
          {item.description}
        </Text>

        <Text style={[styles.infoLabel, { marginTop: 12 }]}>Filed On</Text>
        <Text style={styles.infoValue}>
          {item.createdAt
            ? new Date(item.createdAt.toDate ? item.createdAt.toDate() : item.createdAt).toLocaleDateString()
            : 'N/A'}
        </Text>

        {item.date && (
          <>
            <Text style={[styles.infoLabel, { marginTop: 8 }]}>Incident Date</Text>
            <Text style={styles.infoValue}>{item.date}</Text>
          </>
        )}
      </View>
    </View>
  );

  return (
    <SafeAreaView style={styles.safe}>
      <StatusBar barStyle="light-content" backgroundColor="#0A0A0F" />

      <View style={styles.header}>
        <Text style={styles.headerTitle}>My Reports</Text>
        <Text style={styles.headerSubtitle}>{reports.length} filed</Text>
      </View>

      {loading ? (
        <View style={styles.centerContainer}>
          <ActivityIndicator size="large" color="#2563EB" />
        </View>
      ) : reports.length === 0 ? (
        <View style={styles.centerContainer}>
          <Text style={styles.emoji}>📋</Text>
          <Text style={styles.emptyTitle}>No Reports Yet</Text>
          <Text style={styles.emptySubtitle}>Start by filing your first cybercrime report</Text>
        </View>
      ) : (
        <FlatList
          data={reports}
          renderItem={renderReportCard}
          keyExtractor={(item) => item.id}
          scrollEnabled={true}
          contentContainerStyle={styles.listContainer}
          showsVerticalScrollIndicator={false}
        />
      )}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: '#0A0A0F' },
  header: {
    paddingHorizontal: 20,
    paddingVertical: 16,
    borderBottomWidth: 0.5,
    borderBottomColor: '#1E2340',
  },
  headerTitle: { fontSize: 18, fontWeight: '700', color: '#FFFFFF' },
  headerSubtitle: { fontSize: 12, color: '#6B7FA3', marginTop: 4 },
  centerContainer: { flex: 1, alignItems: 'center', justifyContent: 'center', paddingHorizontal: 20 },
  emoji: { fontSize: 48, marginBottom: 12 },
  emptyTitle: { fontSize: 16, fontWeight: '600', color: '#FFFFFF', marginBottom: 4 },
  emptySubtitle: { fontSize: 12, color: '#6B7FA3', textAlign: 'center' },
  listContainer: { padding: 20, gap: 12, paddingBottom: 32 },
  reportCard: {
    backgroundColor: '#131626',
    borderWidth: 0.5,
    borderColor: '#1E2340',
    borderRadius: 12,
    overflow: 'hidden',
  },
  cardHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    padding: 14,
  },
  ticketId: { fontSize: 13, fontWeight: '700', color: '#6BA3F5', marginBottom: 4 },
  crimeType: { fontSize: 12, color: '#C8D5EF', fontWeight: '500' },
  statusBadge: {
    borderWidth: 1,
    paddingHorizontal: 8,
    paddingVertical: 5,
    borderRadius: 6,
  },
  statusText: { fontSize: 11, fontWeight: '500' },
  divider: { height: 0.5, backgroundColor: '#1E2340' },
  cardInfo: { padding: 14 },
  infoLabel: { fontSize: 11, color: '#6B7FA3', fontWeight: '600', marginBottom: 4 },
  infoValue: { fontSize: 12, color: '#C8D5EF' },
  description: { fontSize: 12, color: '#C8D5EF', lineHeight: 18 },
});
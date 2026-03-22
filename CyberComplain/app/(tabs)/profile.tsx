import { db } from '@/config/firebase';
import { useAuth } from '@/context/AuthContext';
import { useRouter } from 'expo-router';
import { collection, getDocs, query, where } from 'firebase/firestore';
import { useEffect, useState } from 'react';
import { Alert, ScrollView, StatusBar, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

export default function ProfileScreen() {
  const router = useRouter();
  const { user, userInfo, logout } = useAuth();
  const [reportCount, setReportCount] = useState(0);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchReports = async () => {
      try {
        if (user?.uid) {
          const reportsRef = collection(db, 'complaints');
          const q = query(reportsRef, where('userId', '==', user.uid));
          const querySnapshot = await getDocs(q);
          setReportCount(querySnapshot.size);
        }
      } catch (err) {
        console.error('Error fetching reports:', err);
      } finally {
        setLoading(false);
      }
    };

    fetchReports();
  }, [user?.uid]);

  const handleLogout = async () => {
    Alert.alert('Logout', 'Are you sure you want to logout?', [
      { text: 'Cancel', onPress: () => {} },
      {
        text: 'Logout',
        onPress: async () => {
          try {
            await logout();
            router.replace('/login');
          } catch (error) {
            Alert.alert('Error', 'Failed to logout');
          }
        },
      },
    ]);
  };

  return (
    <SafeAreaView style={styles.safe}>
      <StatusBar barStyle="light-content" backgroundColor="#0A0A0F" />
      <ScrollView style={styles.scroll} contentContainerStyle={{ flexGrow: 1 }} showsVerticalScrollIndicator={false}>
        <View style={styles.container}>
          {/* Profile Header */}
          <View style={styles.header}>
            <View style={styles.avatar}>
              <Text style={styles.avatarEmoji}>👤</Text>
            </View>
            <Text style={styles.name}>{userInfo?.fullName || 'User'}</Text>
            <Text style={styles.email}>{userInfo?.email || 'user@example.com'}</Text>
          </View>

          {/* Stats */}
          <View style={styles.statsContainer}>
            <View style={styles.statCard}>
              <Text style={styles.statNumber}>{reportCount}</Text>
              <Text style={styles.statLabel}>Reports Filed</Text>
            </View>
            <View style={styles.statCard}>
              <Text style={styles.statNumber}>3</Text>
              <Text style={styles.statLabel}>Account Level</Text>
            </View>
          </View>

          {/* Account Info */}
          <View style={styles.infoSection}>
            <Text style={styles.sectionTitle}>Account Information</Text>
            <View style={styles.infoCard}>
              <View style={styles.infoRow}>
                <Text style={styles.infoLabel}>📧 Email</Text>
                <Text style={styles.infoValue}>{userInfo?.email}</Text>
              </View>
              <View style={styles.divider} />
              <View style={styles.infoRow}>
                <Text style={styles.infoLabel}>📅 Member Since</Text>
                <Text style={styles.infoValue}>
                  {userInfo?.createdAt ? new Date(userInfo.createdAt).toLocaleDateString() : 'N/A'}
                </Text>
              </View>
              <View style={styles.divider} />
              <View style={styles.infoRow}>
                <Text style={styles.infoLabel}>🔐 Account Status</Text>
                <Text style={[styles.infoValue, styles.activeStatus]}>● Active</Text>
              </View>
            </View>
          </View>

          {/* Action Buttons */}
          <View style={styles.buttonContainer}>
            <TouchableOpacity style={styles.logoutBtn} onPress={handleLogout}>
              <Text style={styles.logoutBtnText}>Logout</Text>
            </TouchableOpacity>
          </View>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: '#0A0A0F' },
  scroll: { flex: 1 },
  container: { flex: 1, padding: 20, backgroundColor: '#0A0A0F', justifyContent: 'space-between' },
  header: { alignItems: 'center', marginBottom: 32, paddingTop: 16 },
  avatar: {
    width: 80,
    height: 80,
    borderRadius: 40,
    backgroundColor: '#1A2D5A',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 12,
  },
  avatarEmoji: { fontSize: 40 },
  name: { fontSize: 20, fontWeight: '700', color: '#FFFFFF', marginBottom: 4 },
  email: { fontSize: 13, color: '#6B7FA3' },
  statsContainer: { flexDirection: 'row', gap: 12, marginBottom: 24 },
  statCard: {
    flex: 1,
    backgroundColor: '#131626',
    borderWidth: 0.5,
    borderColor: '#1E2340',
    borderRadius: 12,
    padding: 16,
    alignItems: 'center',
  },
  statNumber: { fontSize: 24, fontWeight: '700', color: '#6BA3F5', marginBottom: 4 },
  statLabel: { fontSize: 11, color: '#6B7FA3' },
  infoSection: { marginBottom: 32 },
  sectionTitle: { fontSize: 12, color: '#6B7FA3', fontWeight: '600', marginBottom: 12, letterSpacing: 0.05 },
  infoCard: { backgroundColor: '#131626', borderWidth: 0.5, borderColor: '#1E2340', borderRadius: 12, padding: 16 },
  infoRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', paddingVertical: 12 },
  infoLabel: { fontSize: 13, color: '#C8D5EF', fontWeight: '500' },
  infoValue: { fontSize: 13, color: '#6BA3F5', fontWeight: '500', textAlign: 'right', flex: 1, marginLeft: 12 },
  divider: { height: 0.5, backgroundColor: '#1E2340' },
  activeStatus: { color: '#4CAF82' },
  buttonContainer: { gap: 12 },
  logoutBtn: {
    backgroundColor: '#F56B6B',
    borderRadius: 12,
    paddingVertical: 14,
    alignItems: 'center',
  },
  logoutBtnText: { color: '#FFFFFF', fontSize: 15, fontWeight: '600' },
});
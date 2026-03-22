import { useRouter } from 'expo-router';
import {
    ScrollView,
    StatusBar,
    StyleSheet,
    Text,
    TouchableOpacity,
    View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

const CRIME_TYPES = [
  { icon: '🎣', name: 'Phishing', count: '42 reports' },
  { icon: '💳', name: 'Online Fraud', count: '31 reports' },
  { icon: '😡', name: 'Cyberbullying', count: '18 reports' },
  { icon: '🔐', name: 'Hacking', count: '15 reports' },
  { icon: '📧', name: 'Spam / Scam', count: '10 reports' },
  { icon: '🕵️', name: 'Identity Theft', count: '8 reports' },
];

const STATS = [
  { num: '124', label: 'Reports Filed', color: '#6BA3F5' },
  { num: '89', label: 'Resolved', color: '#4CAF82' },
  { num: '12', label: 'Urgent', color: '#F56B6B' },
];

export default function HomeScreen() {
  const router = useRouter();

  return (
    <SafeAreaView style={styles.safe}>
      <StatusBar barStyle="light-content" backgroundColor="#0A0A0F" />
      <ScrollView style={styles.scroll} showsVerticalScrollIndicator={false}>

        <View style={styles.header}>
          <Text style={styles.shieldEmoji}>🛡️</Text>
          <Text style={styles.appTitle}>CyberComplain</Text>
          <Text style={styles.appSubtitle}>Report. Track. Stay Safe.</Text>
          <View style={styles.badgeRow}>
            <View style={[styles.badge, { backgroundColor: '#1A2D5A' }]}>
              <Text style={[styles.badgeText, { color: '#6BA3F5' }]}>Anonymous</Text>
            </View>
            <View style={[styles.badge, { backgroundColor: '#0F2B1C' }]}>
              <Text style={[styles.badgeText, { color: '#4CAF82' }]}>Secure</Text>
            </View>
            <View style={[styles.badge, { backgroundColor: '#2B0F0F' }]}>
              <Text style={[styles.badgeText, { color: '#F56B6B' }]}>24/7</Text>
            </View>
          </View>
        </View>

        <View style={styles.body}>
          <View style={styles.statRow}>
            {STATS.map((s) => (
              <View key={s.label} style={styles.statCard}>
                <Text style={[styles.statNum, { color: s.color }]}>{s.num}</Text>
                <Text style={styles.statLabel}>{s.label}</Text>
              </View>
            ))}
          </View>

          <Text style={styles.sectionTitle}>CHOOSE CRIME TYPE</Text>
          <View style={styles.crimeGrid}>
            {CRIME_TYPES.map((crime) => (
              <TouchableOpacity
                key={crime.name}
                style={styles.crimeCard}
                onPress={() => router.push({ pathname: '/report-form', params: { crimeType: crime.name } })}
                activeOpacity={0.7}
              >
                <Text style={styles.crimeIcon}>{crime.icon}</Text>
                <Text style={styles.crimeName}>{crime.name}</Text>
                <Text style={styles.crimeCount}>{crime.count}</Text>
              </TouchableOpacity>
            ))}
          </View>

          <TouchableOpacity
            style={styles.reportBtn}
            onPress={() => router.push('/report-form')}
            activeOpacity={0.85}
          >
            <Text style={styles.reportBtnText}>⬆  File a New Report</Text>
          </TouchableOpacity>
        </View>

      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: '#0A0A0F' },
  scroll: { flex: 1 },
  header: {
    backgroundColor: '#0F1632',
    paddingHorizontal: 20, paddingTop: 24, paddingBottom: 28,
  },
  shieldEmoji: { fontSize: 40, marginBottom: 10 },
  appTitle: { fontSize: 26, fontWeight: '700', color: '#FFFFFF', letterSpacing: -0.5 },
  appSubtitle: { fontSize: 13, color: '#6B7FA3', marginTop: 4 },
  badgeRow: { flexDirection: 'row', gap: 8, marginTop: 14 },
  badge: { paddingHorizontal: 10, paddingVertical: 4, borderRadius: 20 },
  badgeText: { fontSize: 11, fontWeight: '500' },
  body: { padding: 20 },
  statRow: { flexDirection: 'row', gap: 10, marginBottom: 24 },
  statCard: {
    flex: 1, backgroundColor: '#131626', borderWidth: 0.5,
    borderColor: '#1E2340', borderRadius: 12, padding: 12,
  },
  statNum: { fontSize: 22, fontWeight: '700' },
  statLabel: { fontSize: 10, color: '#6B7FA3', marginTop: 2 },
  sectionTitle: { fontSize: 11, color: '#6B7FA3', fontWeight: '600', letterSpacing: 0.06, marginBottom: 12 },
  crimeGrid: { flexDirection: 'row', flexWrap: 'wrap', gap: 10, marginBottom: 20 },
  crimeCard: {
    width: '47%', backgroundColor: '#131626', borderWidth: 0.5,
    borderColor: '#1E2340', borderRadius: 12, padding: 14,
  },
  crimeIcon: { fontSize: 22, marginBottom: 8 },
  crimeName: { fontSize: 13, color: '#C8D5EF', fontWeight: '500' },
  crimeCount: { fontSize: 10, color: '#6B7FA3', marginTop: 2 },
  reportBtn: {
    backgroundColor: '#2563EB', borderRadius: 14,
    paddingVertical: 16, alignItems: 'center', marginBottom: 12,
  },
  reportBtnText: { color: '#FFFFFF', fontSize: 15, fontWeight: '600' },
});
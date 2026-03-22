import { useRouter, useLocalSearchParams } from 'expo-router';
import { View, Text, StyleSheet, TouchableOpacity, StatusBar } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

export default function SuccessScreen() {
  const router = useRouter();
  const { crimeType, ticketId } = useLocalSearchParams();

  const today = new Date().toLocaleDateString('en-IN', {
    day: '2-digit', month: 'short', year: 'numeric',
  });

  return (
    <SafeAreaView style={styles.safe}>
      <StatusBar barStyle="light-content" backgroundColor="#0A0A0F" />
      <View style={styles.container}>

        <View style={styles.successRing}>
          <Text style={styles.checkmark}>✓</Text>
        </View>

        <Text style={styles.title}>Report Submitted!</Text>
        <Text style={styles.subtitle}>
          Your report has been forwarded to the admin. You will be notified once action is taken.
        </Text>

        <View style={styles.ticketCard}>
          <Text style={styles.ticketId}>{ticketId || 'CC-2026-0000'}</Text>
          <Text style={styles.ticketIdLabel}>Keep this ID for tracking</Text>
          <View style={styles.divider} />
          {[
            { key: 'Type', val: crimeType || 'Unknown' },
            { key: 'Status', val: '● Under Review', green: true },
            { key: 'Filed on', val: today },
            { key: 'Notified via', val: 'Email' },
          ].map((row) => (
            <View key={row.key} style={styles.ticketRow}>
              <Text style={styles.ticketKey}>{row.key}</Text>
              <Text style={[styles.ticketVal, row.green && styles.greenText]}>{row.val}</Text>
            </View>
          ))}
        </View>

        <View style={styles.nextCard}>
          <Text style={styles.nextTitle}>What happens next?</Text>
          <Text style={styles.nextItem}>1. Admin reviews your report within 24 hrs</Text>
          <Text style={styles.nextItem}>2. You'll receive a confirmation email</Text>
          <Text style={styles.nextItem}>3. Action is taken and you are notified</Text>
        </View>

        <TouchableOpacity style={styles.primaryBtn} onPress={() => router.replace('/(tabs)')} activeOpacity={0.85}>
          <Text style={styles.primaryBtnText}>Back to Home</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.secondaryBtn} onPress={() => router.push('/report-form')} activeOpacity={0.7}>
          <Text style={styles.secondaryBtnText}>File Another Report</Text>
        </TouchableOpacity>

      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: '#0A0A0F' },
  container: {
    flex: 1, alignItems: 'center', justifyContent: 'center',
    paddingHorizontal: 24, paddingVertical: 32, gap: 16,
  },
  successRing: {
    width: 80, height: 80, borderRadius: 40,
    backgroundColor: '#0F2B1C', borderWidth: 2, borderColor: '#2D7A55',
    alignItems: 'center', justifyContent: 'center', marginBottom: 4,
  },
  checkmark: { fontSize: 34, color: '#4CAF82' },
  title: { fontSize: 24, fontWeight: '700', color: '#FFFFFF', letterSpacing: -0.4 },
  subtitle: { fontSize: 13, color: '#6B7FA3', textAlign: 'center', lineHeight: 20 },
  ticketCard: {
    width: '100%', backgroundColor: '#131626', borderWidth: 0.5,
    borderColor: '#1E2340', borderRadius: 14, padding: 18,
  },
  ticketId: { fontSize: 18, fontWeight: '700', color: '#6BA3F5' },
  ticketIdLabel: { fontSize: 11, color: '#6B7FA3', marginTop: 2, marginBottom: 14 },
  divider: { height: 0.5, backgroundColor: '#1E2340', marginBottom: 14 },
  ticketRow: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: 10 },
  ticketKey: { fontSize: 12, color: '#6B7FA3' },
  ticketVal: { fontSize: 12, color: '#C8D5EF', fontWeight: '500' },
  greenText: { color: '#4CAF82' },
  nextCard: {
    width: '100%', backgroundColor: '#0D1D3D', borderWidth: 0.5,
    borderColor: '#1A2D5A', borderRadius: 12, padding: 16, gap: 8,
  },
  nextTitle: { fontSize: 12, color: '#6BA3F5', fontWeight: '600', marginBottom: 4 },
  nextItem: { fontSize: 12, color: '#6B7FA3', lineHeight: 18 },
  primaryBtn: {
    width: '100%', backgroundColor: '#2563EB',
    borderRadius: 14, paddingVertical: 16, alignItems: 'center',
  },
  primaryBtnText: { color: '#FFFFFF', fontSize: 15, fontWeight: '600' },
  secondaryBtn: {
    width: '100%', backgroundColor: '#131626', borderWidth: 0.5,
    borderColor: '#1E2340', borderRadius: 14, paddingVertical: 15, alignItems: 'center',
  },
  secondaryBtnText: { color: '#6B7FA3', fontSize: 14, fontWeight: '500' },
});
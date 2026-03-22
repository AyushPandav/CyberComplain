import { useRouter } from 'expo-router';
import {
    StatusBar,
    StyleSheet,
    Text,
    TouchableOpacity,
    View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

export default function LandingPage() {
  const router = useRouter();

  return (
    <SafeAreaView style={styles.safe}>
      <StatusBar barStyle="light-content" backgroundColor="#0A0A0F" />

      <View style={styles.container}>

        {/* Logo */}
        <View style={styles.top}>
          <View style={styles.logoCircle}>
            <Text style={styles.logoEmoji}>🛡️</Text>
          </View>
          <Text style={styles.appName}>CyberComplain</Text>
          <Text style={styles.tagline}>Report. Track. Stay Safe.</Text>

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

        {/* Features */}
        <View style={styles.featuresCard}>
          {[
            { icon: '📋', text: 'File cyber crime reports easily' },
            { icon: '📧', text: 'Reports sent directly to admin' },
            { icon: '🔍', text: 'Track your report status' },
            { icon: '🔒', text: 'Your identity stays protected' },
          ].map((f) => (
            <View key={f.text} style={styles.featureRow}>
              <Text style={styles.featureIcon}>{f.icon}</Text>
              <Text style={styles.featureText}>{f.text}</Text>
            </View>
          ))}
        </View>

        {/* Buttons */}
        <View style={styles.btnGroup}>
          <TouchableOpacity
            style={styles.registerBtn}
            onPress={() => router.push('/register')}
            activeOpacity={0.85}
          >
            <Text style={styles.registerBtnText}>Create an Account</Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.loginBtn}
            onPress={() => router.push('/login')}
            activeOpacity={0.8}
          >
            <Text style={styles.loginBtnText}>Login</Text>
          </TouchableOpacity>
        </View>

      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: '#0A0A0F' },
  container: {
    flex: 1,
    paddingHorizontal: 24,
    paddingVertical: 40,
    justifyContent: 'space-between',
  },
  top: { alignItems: 'center', gap: 10, marginTop: 20 },
  logoCircle: {
    width: 90,
    height: 90,
    borderRadius: 45,
    backgroundColor: '#0F1632',
    borderWidth: 1.5,
    borderColor: '#1A2D5A',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 6,
  },
  logoEmoji: { fontSize: 42 },
  appName: { fontSize: 28, fontWeight: '700', color: '#FFFFFF', letterSpacing: -0.5 },
  tagline: { fontSize: 14, color: '#6B7FA3' },
  badgeRow: { flexDirection: 'row', gap: 8, marginTop: 6 },
  badge: { paddingHorizontal: 12, paddingVertical: 5, borderRadius: 20 },
  badgeText: { fontSize: 11, fontWeight: '600' },

  featuresCard: {
    backgroundColor: '#131626',
    borderWidth: 0.5,
    borderColor: '#1E2340',
    borderRadius: 20,
    padding: 20,
    gap: 14,
  },
  featureRow: { flexDirection: 'row', alignItems: 'center', gap: 14 },
  featureIcon: { fontSize: 20, width: 28, textAlign: 'center' },
  featureText: { fontSize: 14, color: '#C8D5EF', flex: 1 },

  btnGroup: { gap: 12 },
  registerBtn: {
    backgroundColor: '#2563EB',
    borderRadius: 14,
    paddingVertical: 16,
    alignItems: 'center',
  },
  registerBtnText: { color: '#FFFFFF', fontSize: 16, fontWeight: '600' },
  loginBtn: {
    backgroundColor: '#131626',
    borderWidth: 0.5,
    borderColor: '#1E2340',
    borderRadius: 14,
    paddingVertical: 15,
    alignItems: 'center',
  },
  loginBtnText: { color: '#6B7FA3', fontSize: 15, fontWeight: '500' },
});
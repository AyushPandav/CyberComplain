import { useAuth } from '@/context/AuthContext';
import { useRouter } from 'expo-router';
import { useState } from 'react';
import {
    ActivityIndicator,
    Alert,
    KeyboardAvoidingView,
    Platform,
    ScrollView,
    StatusBar,
    StyleSheet,
    Text,
    TextInput,
    TouchableOpacity,
    View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

export default function LoginPage() {
  const router = useRouter();
  const { login: authLogin, error: authError, clearError } = useAuth();
  
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [loggingIn, setLoggingIn] = useState(false);

  const handleLogin = async () => {
    try {
      setLoggingIn(true);
      clearError();

      if (!email || !password) {
        Alert.alert('Error', 'Please enter email and password');
        setLoggingIn(false);
        return;
      }

      await authLogin(email, password);
      router.replace('/(tabs)');
    } catch (error) {
      const errorMessage = error instanceof Error ? error.message : 'Login failed';
      Alert.alert('Login Error', errorMessage);
    } finally {
      setLoggingIn(false);
    }
  };

  return (
    <SafeAreaView style={styles.safe}>
      <StatusBar barStyle="light-content" backgroundColor="#0A0A0F" />
      <KeyboardAvoidingView style={{ flex: 1 }} behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
        <ScrollView contentContainerStyle={styles.scroll} keyboardShouldPersistTaps="handled" showsVerticalScrollIndicator={false}>

          <TouchableOpacity style={styles.backRow} onPress={() => router.back()} disabled={loggingIn}>
            <Text style={styles.backBtn}>← Back</Text>
          </TouchableOpacity>

          <View style={styles.brandSection}>
            <View style={styles.logoCircle}>
              <Text style={styles.logoEmoji}>🛡️</Text>
            </View>
            <Text style={styles.title}>Welcome back</Text>
            <Text style={styles.subtitle}>Login to manage your reports</Text>
          </View>

          <View style={styles.card}>

            <View style={styles.fieldGroup}>
              <Text style={styles.label}>EMAIL ADDRESS</Text>
              <View style={styles.inputRow}>
                <Text style={styles.icon}>✉️</Text>
                <TextInput
                  style={styles.input}
                  placeholder="you@example.com"
                  placeholderTextColor="#3D4F72"
                  keyboardType="email-address"
                  autoCapitalize="none"
                  value={email}
                  onChangeText={setEmail}
                  editable={!loggingIn}
                />
              </View>
            </View>

            <View style={styles.fieldGroup}>
              <Text style={styles.label}>PASSWORD</Text>
              <View style={styles.inputRow}>
                <Text style={styles.icon}>🔒</Text>
                <TextInput
                  style={styles.input}
                  placeholder="••••••••"
                  placeholderTextColor="#3D4F72"
                  secureTextEntry={!showPassword}
                  value={password}
                  onChangeText={setPassword}
                  editable={!loggingIn}
                />
                <TouchableOpacity onPress={() => setShowPassword(!showPassword)} disabled={loggingIn}>
                  <Text style={styles.showHide}>{showPassword ? 'Hide' : 'Show'}</Text>
                </TouchableOpacity>
              </View>
            </View>

            <TouchableOpacity style={{ alignSelf: 'flex-end' }} disabled={loggingIn}>
              <Text style={styles.forgot}>Forgot password?</Text>
            </TouchableOpacity>

            {authError && <Text style={styles.errorMessage}>{authError}</Text>}

            <TouchableOpacity
              style={[styles.loginBtn, (!email || !password || loggingIn) && styles.btnDisabled]}
              onPress={handleLogin}
              disabled={!email || !password || loggingIn}
              activeOpacity={0.85}
            >
              {loggingIn ? (
                <ActivityIndicator color="#FFFFFF" />
              ) : (
                <Text style={styles.loginBtnText}>Login →</Text>
              )}
            </TouchableOpacity>

            <View style={styles.dividerRow}>
              <View style={styles.line} />
              <Text style={styles.orText}>or</Text>
              <View style={styles.line} />
            </View>

            <TouchableOpacity style={styles.guestBtn} onPress={() => router.replace('/(tabs)')} disabled={loggingIn} activeOpacity={0.7}>
              <Text style={styles.guestBtnText}>Continue as Guest</Text>
            </TouchableOpacity>

          </View>

          <View style={styles.bottomRow}>
            <Text style={styles.bottomText}>Don't have an account? </Text>
            <TouchableOpacity onPress={() => router.push('/register')} disabled={loggingIn}>
              <Text style={styles.bottomLink}>Register</Text>
            </TouchableOpacity>
          </View>

        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: '#0A0A0F' },
  scroll: { flexGrow: 1, paddingHorizontal: 24, paddingTop: 20, paddingBottom: 40, gap: 24 },
  backRow: { alignSelf: 'flex-start' },
  backBtn: { color: '#2563EB', fontSize: 15, fontWeight: '500' },
  brandSection: { alignItems: 'center', gap: 8 },
  logoCircle: {
    width: 70, height: 70, borderRadius: 35,
    backgroundColor: '#0F1632', borderWidth: 1.5, borderColor: '#1A2D5A',
    alignItems: 'center', justifyContent: 'center', marginBottom: 4,
  },
  logoEmoji: { fontSize: 30 },
  title: { fontSize: 22, fontWeight: '700', color: '#FFFFFF', letterSpacing: -0.4 },
  subtitle: { fontSize: 13, color: '#6B7FA3' },
  card: {
    backgroundColor: '#131626', borderWidth: 0.5, borderColor: '#1E2340',
    borderRadius: 20, padding: 24, gap: 16,
  },
  fieldGroup: { gap: 8 },
  label: { fontSize: 11, color: '#6B7FA3', fontWeight: '600', letterSpacing: 0.05 },
  inputRow: {
    flexDirection: 'row', alignItems: 'center',
    backgroundColor: '#0D0F1A', borderWidth: 0.5, borderColor: '#1E2340',
    borderRadius: 12, paddingHorizontal: 14, gap: 10,
  },
  icon: { fontSize: 16 },
  input: { flex: 1, color: '#C8D5EF', fontSize: 14, paddingVertical: 12 },
  showHide: { fontSize: 12, color: '#2563EB', fontWeight: '500' },
  forgot: { fontSize: 12, color: '#2563EB', fontWeight: '500' },
  errorMessage: { fontSize: 12, color: '#F56B6B', paddingHorizontal: 12, paddingVertical: 8, backgroundColor: '#1A0A0A', borderRadius: 8 },
  loginBtn: { backgroundColor: '#2563EB', borderRadius: 14, paddingVertical: 16, alignItems: 'center' },
  btnDisabled: { backgroundColor: '#1A2D5A', opacity: 0.6 },
  loginBtnText: { color: '#FFFFFF', fontSize: 15, fontWeight: '600' },
  dividerRow: { flexDirection: 'row', alignItems: 'center', gap: 12 },
  line: { flex: 1, height: 0.5, backgroundColor: '#1E2340' },
  orText: { fontSize: 12, color: '#3D4F72' },
  guestBtn: {
    backgroundColor: '#0D0F1A', borderWidth: 0.5, borderColor: '#1E2340',
    borderRadius: 14, paddingVertical: 15, alignItems: 'center',
  },
  guestBtnText: { color: '#6B7FA3', fontSize: 14, fontWeight: '500' },
  bottomRow: { flexDirection: 'row', justifyContent: 'center', alignItems: 'center' },
  bottomText: { fontSize: 13, color: '#6B7FA3' },
  bottomLink: { fontSize: 13, color: '#2563EB', fontWeight: '600' },
});
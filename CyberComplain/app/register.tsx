import { useAuth } from '@/context/AuthContext';
import { getPasswordStrengthColor, validatePasswordStrength } from '@/utils/passwordValidation';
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

export default function RegisterPage() {
  const router = useRouter();
  const { register: authRegister, loading: authLoading, error: authError, clearError } = useAuth();
  
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [agreed, setAgreed] = useState(false);
  const [registering, setRegistering] = useState(false);

  const passwordValidation = validatePasswordStrength(password);
  const passwordMismatch = confirmPassword.length > 0 && password !== confirmPassword;
  const isPasswordValid = passwordValidation.strength === 'strong' || passwordValidation.strength === 'good';
  const isValid = fullName && email && password && confirmPassword && !passwordMismatch && agreed && isPasswordValid;

  const handleRegister = async () => {
    try {
      setRegistering(true);
      clearError();

      if (!isPasswordValid) {
        Alert.alert('Weak Password', 'Please create a stronger password that meets all requirements.');
        setRegistering(false);
        return;
      }

      if (password !== confirmPassword) {
        Alert.alert('Error', 'Passwords do not match');
        setRegistering(false);
        return;
      }

      await authRegister(fullName, email, password);
      Alert.alert('Success', 'Account created successfully!');
      router.replace('/(tabs)');
    } catch (error) {
      const errorMessage = error instanceof Error ? error.message : 'Registration failed';
      Alert.alert('Registration Error', errorMessage);
    } finally {
      setRegistering(false);
    }
  };

  return (
    <SafeAreaView style={styles.safe}>
      <StatusBar barStyle="light-content" backgroundColor="#0A0A0F" />
      <KeyboardAvoidingView style={{ flex: 1 }} behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
        <ScrollView contentContainerStyle={styles.scroll} keyboardShouldPersistTaps="handled" showsVerticalScrollIndicator={false}>

          <TouchableOpacity style={styles.backRow} onPress={() => router.back()} disabled={registering}>
            <Text style={styles.backBtn}>← Back</Text>
          </TouchableOpacity>

          <View style={styles.brandSection}>
            <View style={styles.logoCircle}>
              <Text style={styles.logoEmoji}>🛡️</Text>
            </View>
            <Text style={styles.title}>Create Account</Text>
            <Text style={styles.subtitle}>Join the fight against cybercrime</Text>
          </View>

          <View style={styles.card}>

            <View style={styles.fieldGroup}>
              <Text style={styles.label}>FULL NAME</Text>
              <View style={styles.inputRow}>
                <Text style={styles.icon}>👤</Text>
                <TextInput
                  style={styles.input}
                  placeholder="Your full name"
                  placeholderTextColor="#3D4F72"
                  value={fullName}
                  onChangeText={setFullName}
                  editable={!registering}
                />
              </View>
            </View>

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
                  editable={!registering}
                />
              </View>
            </View>

            <View style={styles.fieldGroup}>
              <Text style={styles.label}>PASSWORD</Text>
              <View style={styles.inputRow}>
                <Text style={styles.icon}>🔒</Text>
                <TextInput
                  style={styles.input}
                  placeholder="Strong password required"
                  placeholderTextColor="#3D4F72"
                  secureTextEntry={!showPassword}
                  value={password}
                  onChangeText={setPassword}
                  editable={!registering}
                />
                <TouchableOpacity onPress={() => setShowPassword(!showPassword)} disabled={registering}>
                  <Text style={styles.showHide}>{showPassword ? 'Hide' : 'Show'}</Text>
                </TouchableOpacity>
              </View>
              {password.length > 0 && (
                <>
                  <View style={styles.strengthRow}>
                    {[1, 2, 3, 4, 5].map((i) => (
                      <View
                        key={i}
                        style={[
                          styles.strengthBar,
                          i <= passwordValidation.score && { backgroundColor: getPasswordStrengthColor(passwordValidation.strength) },
                        ]}
                      />
                    ))}
                    <Text style={[styles.strengthLabel, { color: getPasswordStrengthColor(passwordValidation.strength) }]}>
                      {passwordValidation.strength.charAt(0).toUpperCase() + passwordValidation.strength.slice(1)}
                    </Text>
                  </View>
                  {passwordValidation.feedback.length > 0 && (
                    <View style={styles.feedbackBox}>
                      {passwordValidation.feedback.map((feedback, index) => (
                        <Text key={index} style={styles.feedbackText}>
                          • {feedback}
                        </Text>
                      ))}
                    </View>
                  )}
                </>
              )}
            </View>

            <View style={styles.fieldGroup}>
              <Text style={styles.label}>CONFIRM PASSWORD</Text>
              <View style={[styles.inputRow, passwordMismatch && styles.inputRowError]}>
                <Text style={styles.icon}>🔒</Text>
                <TextInput
                  style={styles.input}
                  placeholder="Re-enter password"
                  placeholderTextColor="#3D4F72"
                  secureTextEntry={!showPassword}
                  value={confirmPassword}
                  onChangeText={setConfirmPassword}
                  editable={!registering}
                />
              </View>
              {passwordMismatch && <Text style={styles.errorText}>Passwords do not match</Text>}
            </View>

            <TouchableOpacity style={styles.termsRow} onPress={() => setAgreed(!agreed)} disabled={registering} activeOpacity={0.7}>
              <View style={[styles.checkbox, agreed && styles.checkboxActive]}>
                {agreed && <Text style={styles.tick}>✓</Text>}
              </View>
              <Text style={styles.termsText}>
                I agree to the <Text style={styles.termsLink}>Terms of Service</Text> and <Text style={styles.termsLink}>Privacy Policy</Text>
              </Text>
            </TouchableOpacity>

            {authError && <Text style={styles.errorMessage}>{authError}</Text>}

            <TouchableOpacity
              style={[styles.registerBtn, (!isValid || registering) && styles.btnDisabled]}
              onPress={handleRegister}
              disabled={!isValid || registering}
              activeOpacity={0.85}
            >
              {registering ? (
                <ActivityIndicator color="#FFFFFF" />
              ) : (
                <Text style={styles.registerBtnText}>Create Account →</Text>
              )}
            </TouchableOpacity>

          </View>

          <View style={styles.bottomRow}>
            <Text style={styles.bottomText}>Already have an account? </Text>
            <TouchableOpacity onPress={() => router.push('/login')} disabled={registering}>
              <Text style={styles.bottomLink}>Login</Text>
            </TouchableOpacity>
          </View>

          <View style={{ height: 20 }} />

        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: '#0A0A0F' },
  scroll: { flexGrow: 1, paddingHorizontal: 24, paddingTop: 20, paddingBottom: 40, gap: 20 },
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
  inputRowError: { borderColor: '#F56B6B' },
  icon: { fontSize: 16 },
  input: { flex: 1, color: '#C8D5EF', fontSize: 14, paddingVertical: 12 },
  showHide: { fontSize: 12, color: '#2563EB', fontWeight: '500' },
  strengthRow: { flexDirection: 'row', alignItems: 'center', gap: 6 },
  strengthBar: { flex: 1, height: 4, backgroundColor: '#1E2340', borderRadius: 2 },
  strengthLabel: { fontSize: 11, color: '#6B7FA3', minWidth: 50, fontWeight: '600' },
  feedbackBox: {
    backgroundColor: '#0D0F1A', borderRadius: 8, padding: 10, gap: 4,
    borderWidth: 0.5, borderColor: '#1E2340',
  },
  feedbackText: { fontSize: 11, color: '#FFD93D', lineHeight: 16 },
  errorText: { fontSize: 11, color: '#F56B6B' },
  errorMessage: { fontSize: 12, color: '#F56B6B', paddingHorizontal: 12, paddingVertical: 8, backgroundColor: '#1A0A0A', borderRadius: 8 },
  termsRow: { flexDirection: 'row', alignItems: 'flex-start', gap: 10 },
  checkbox: {
    width: 20, height: 20, borderRadius: 6,
    borderWidth: 1, borderColor: '#1E2340', backgroundColor: '#0D0F1A',
    alignItems: 'center', justifyContent: 'center', marginTop: 1,
  },
  checkboxActive: { backgroundColor: '#2563EB', borderColor: '#2563EB' },
  tick: { color: '#fff', fontSize: 11, fontWeight: '700' },
  termsText: { flex: 1, fontSize: 12, color: '#6B7FA3', lineHeight: 18 },
  termsLink: { color: '#2563EB', fontWeight: '500' },
  registerBtn: { backgroundColor: '#2563EB', borderRadius: 14, paddingVertical: 16, alignItems: 'center' },
  btnDisabled: { backgroundColor: '#1A2D5A', opacity: 0.6 },
  registerBtnText: { color: '#FFFFFF', fontSize: 15, fontWeight: '600' },
  bottomRow: { flexDirection: 'row', justifyContent: 'center', alignItems: 'center' },
  bottomText: { fontSize: 13, color: '#6B7FA3' },
  bottomLink: { fontSize: 13, color: '#2563EB', fontWeight: '600' },
});
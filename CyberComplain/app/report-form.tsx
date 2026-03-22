import { API_ENDPOINTS } from '@/config/api';
import { db } from '@/config/firebase';
import { useAuth } from '@/context/AuthContext';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { addDoc, collection, serverTimestamp } from 'firebase/firestore';
import { useState } from 'react';
import {
    ActivityIndicator, Alert,
    ScrollView,
    StatusBar,
    StyleSheet,
    Text,
    TextInput,
    TouchableOpacity,
    View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

const CRIME_TYPES = [
  { icon: '🎣', name: 'Phishing' },
  { icon: '💳', name: 'Fraud' },
  { icon: '😡', name: 'Cyberbullying' },
  { icon: '🔐', name: 'Hacking' },
  { icon: '📧', name: 'Spam/Scam' },
  { icon: '🕵️', name: 'Identity Theft' },
];

export default function ReportFormScreen() {
  const router = useRouter();
  const params = useLocalSearchParams();
  const { user, userInfo } = useAuth();
  const [name, setName] = useState('');
  const [contact, setContact] = useState('');
  const [description, setDescription] = useState('');
  const [date, setDate] = useState('');
  const [selectedCrime, setSelectedCrime] = useState((params.crimeType as string) || '');
  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = async () => {
    try {
      setSubmitting(true);

      if (!user?.uid) {
        Alert.alert('Error', 'You must be logged in to file a report');
        return;
      }

      // Generate ticket ID
      const ticketId = 'CC-2026-' + Math.floor(Math.random() * 9000 + 1000);

      // Prepare report data for Firestore
      const reportData = {
        ticketId,
        crimeType: selectedCrime,
        name: name || 'Anonymous',
        contact: contact || userInfo?.email || '',
        description,
        date: date || '',
        userId: user.uid,
        userEmail: userInfo?.email || user.email || '',
        userName: userInfo?.fullName || 'User',
        status: 'under_review',
        createdAt: serverTimestamp(),
      };

      // 1. Save to Firestore complaints collection
      const complaintsRef = collection(db, 'complaints');
      await addDoc(complaintsRef, reportData);

      console.log(`✅ Report saved to Firestore: ${ticketId}`);

      // 2. Call Express backend API to send email
      try {
        const response = await fetch(API_ENDPOINTS.SEND_REPORT, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify(reportData),
        });

        if (!response.ok) {
          console.error('Email service error:', response.status);
        } else {
          console.log(`✅ Email sent for ticket ${ticketId}`);
        }
      } catch (emailError) {
        console.error('Failed to send email:', emailError);
        // Continue - report is saved in Firestore
      }

      // Navigate to success screen
      router.push({ 
        pathname: '/success', 
        params: { crimeType: selectedCrime, ticketId } 
      });
    } catch (error) {
      console.error('Error submitting report:', error);
      Alert.alert('Error', 'Failed to submit report. Please try again.');
      setSubmitting(false);
    }
  };

  return (
    <SafeAreaView style={styles.safe}>
      <StatusBar barStyle="light-content" backgroundColor="#0A0A0F" />

      <View style={styles.header}>
        <TouchableOpacity onPress={() => router.back()}>
          <Text style={styles.backBtn}>← Back</Text>
        </TouchableOpacity>
        <Text style={styles.headerTitle}>File a Report</Text>
        <View style={{ width: 50 }} />
      </View>

      <ScrollView style={styles.scroll} showsVerticalScrollIndicator={false}>
        <View style={styles.body}>

          <View style={styles.fieldGroup}>
            <Text style={styles.label}>YOUR NAME (OPTIONAL)</Text>
            <TextInput
              style={styles.input}
              placeholder="Anonymous Reporter"
              placeholderTextColor="#3D4F72"
              value={name}
              onChangeText={setName}
            />
          </View>

          <View style={styles.fieldGroup}>
            <Text style={styles.label}>CRIME TYPE</Text>
            <View style={styles.crimeGrid}>
              {CRIME_TYPES.map((c) => (
                <TouchableOpacity
                  key={c.name}
                  style={[styles.crimeOption, selectedCrime === c.name && styles.crimeOptionActive]}
                  onPress={() => setSelectedCrime(c.name)}
                  activeOpacity={0.7}
                >
                  <Text style={styles.crimeOptionIcon}>{c.icon}</Text>
                  <Text style={[styles.crimeOptionText, selectedCrime === c.name && styles.crimeOptionTextActive]}>
                    {c.name}
                  </Text>
                </TouchableOpacity>
              ))}
            </View>
          </View>

          <View style={styles.fieldGroup}>
            <Text style={styles.label}>CONTACT (EMAIL / PHONE)</Text>
            <TextInput
              style={styles.input}
              placeholder="you@example.com"
              placeholderTextColor="#3D4F72"
              keyboardType="email-address"
              value={contact}
              onChangeText={setContact}
            />
          </View>

          <View style={styles.fieldGroup}>
            <Text style={styles.label}>DATE OF INCIDENT</Text>
            <TextInput
              style={styles.input}
              placeholder="e.g. 22 March 2026"
              placeholderTextColor="#3D4F72"
              value={date}
              onChangeText={setDate}
            />
          </View>

          <View style={styles.fieldGroup}>
            <Text style={styles.label}>DESCRIBE THE INCIDENT</Text>
            <TextInput
              style={styles.textarea}
              placeholder="Describe what happened in detail..."
              placeholderTextColor="#3D4F72"
              multiline
              numberOfLines={5}
              textAlignVertical="top"
              value={description}
              onChangeText={setDescription}
            />
          </View>

          <View style={styles.infoBox}>
            <Text style={styles.infoText}>📎  You can attach screenshots after submitting via the report detail page.</Text>
          </View>

          <TouchableOpacity
            style={[styles.submitBtn, (!selectedCrime || !description || submitting) && styles.submitBtnDisabled]}
            onPress={handleSubmit}
            activeOpacity={0.85}
            disabled={!selectedCrime || !description || submitting}
          >
            {submitting ? (
              <ActivityIndicator color="#FFFFFF" />
            ) : (
              <Text style={styles.submitBtnText}>Submit Report →</Text>
            )}
          </TouchableOpacity>

          <View style={{ height: 32 }} />
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: '#0A0A0F' },
  scroll: { flex: 1 },
  header: {
    flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between',
    paddingHorizontal: 20, paddingVertical: 14,
    borderBottomWidth: 0.5, borderBottomColor: '#1E2340',
  },
  backBtn: { color: '#2563EB', fontSize: 15, fontWeight: '500' },
  headerTitle: { fontSize: 16, fontWeight: '600', color: '#FFFFFF' },
  body: { padding: 20, gap: 20 },
  fieldGroup: { gap: 8 },
  label: { fontSize: 11, color: '#6B7FA3', fontWeight: '600', letterSpacing: 0.05 },
  input: {
    backgroundColor: '#131626', borderWidth: 0.5, borderColor: '#1E2340',
    borderRadius: 10, paddingHorizontal: 14, paddingVertical: 12,
    color: '#C8D5EF', fontSize: 14,
  },
  textarea: {
    backgroundColor: '#131626', borderWidth: 0.5, borderColor: '#1E2340',
    borderRadius: 10, paddingHorizontal: 14, paddingVertical: 12,
    color: '#C8D5EF', fontSize: 14, minHeight: 110,
  },
  crimeGrid: { flexDirection: 'row', flexWrap: 'wrap', gap: 8 },
  crimeOption: {
    width: '30%', backgroundColor: '#131626', borderWidth: 0.5,
    borderColor: '#1E2340', borderRadius: 10, paddingVertical: 10, alignItems: 'center', gap: 4,
  },
  crimeOptionActive: { borderColor: '#2563EB', backgroundColor: '#0D1D3D' },
  crimeOptionIcon: { fontSize: 18 },
  crimeOptionText: { fontSize: 10, color: '#6B7FA3', fontWeight: '500', textAlign: 'center' },
  crimeOptionTextActive: { color: '#6BA3F5' },
  infoBox: { backgroundColor: '#0D1D3D', borderWidth: 0.5, borderColor: '#1A2D5A', borderRadius: 10, padding: 12 },
  infoText: { fontSize: 12, color: '#6B7FA3', lineHeight: 18 },
  submitBtn: { backgroundColor: '#2563EB', borderRadius: 14, paddingVertical: 16, alignItems: 'center' },
  submitBtnDisabled: { backgroundColor: '#1A2D5A', opacity: 0.6 },
  submitBtnText: { color: '#FFFFFF', fontSize: 15, fontWeight: '600' },
});
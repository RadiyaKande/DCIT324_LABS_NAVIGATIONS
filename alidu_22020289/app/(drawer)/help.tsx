import { View, Text, StyleSheet } from 'react-native';

const faqs = [
  {
    q: 'How do I register for courses?',
    a: 'Go to the student portal and select "Registration" under the Academics tab.',
  },
  {
    q: 'How do I contact my academic advisor?',
    a: 'Advisor contact details are listed under the Courses tab on the Dashboard.',
  },
  {
    q: 'What do I do if I forget my portal password?',
    a: 'Use the "Forgot Password" link on the portal login page to reset it.',
  },
];

export default function Help() {
  return (
    <View style={styles.container}>
      <Text style={styles.header}>Help & Support</Text>
      {faqs.map((item, index) => (
        <View key={index} style={styles.item}>
          <Text style={styles.question}>Q: {item.q}</Text>
          <Text style={styles.answer}>A: {item.a}</Text>
        </View>
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 16 },
  header: { fontSize: 20, fontWeight: 'bold', marginBottom: 12 },
  item: { marginBottom: 14 },
  question: { fontSize: 15, fontWeight: '600' },
  answer: { fontSize: 14, marginTop: 2, color: '#333' },
});

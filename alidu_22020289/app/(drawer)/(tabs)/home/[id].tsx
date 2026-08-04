import { View, Text, StyleSheet, Pressable } from 'react-native';
import { useLocalSearchParams, useRouter } from 'expo-router';

export default function EventDetails() {
  const { title, date, description } = useLocalSearchParams<{
    title: string;
    date: string;
    description: string;
  }>();
  const router = useRouter();

  return (
    <View style={styles.container}>
      <Text style={styles.title}>{title}</Text>
      <Text style={styles.date}>{date}</Text>
      <Text style={styles.description}>{description}</Text>
      <Pressable onPress={() => router.back()} style={styles.backButton}>
        <Text style={styles.backText}>← Back to Feed</Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 16, gap: 8 },
  title: { fontSize: 22, fontWeight: 'bold' },
  date: { fontSize: 14, color: '#666' },
  description: { fontSize: 16, marginTop: 8 },
  backButton: { marginTop: 24 },
  backText: { color: '#2f6fed', fontSize: 16 },
});

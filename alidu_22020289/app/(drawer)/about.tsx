import { View, Text, StyleSheet } from 'react-native';

export default function About() {
  return (
    <View style={styles.container}>
      <Text style={styles.appName}>Campus Connect</Text>
      <Text style={styles.description}>
        A simple app to help UG students stay on top of courses, timetables, and campus news.
      </Text>
      <Text style={styles.author}>Built by: Alidu Radiyatu</Text>
      <Text style={styles.author}>Student ID: 22020289</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 16, gap: 8 },
  appName: { fontSize: 22, fontWeight: 'bold' },
  description: { fontSize: 15 },
  author: { fontSize: 14, marginTop: 12, color: '#333' },
});

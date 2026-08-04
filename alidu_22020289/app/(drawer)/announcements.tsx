import { View, Text, FlatList, StyleSheet } from 'react-native';

const announcements = [
  {
    title: 'Semester Registration Deadline',
    date: 'Aug 1, 2026',
    text: 'All continuing students must complete registration by this date.',
  },
  {
    title: 'Library Extended Hours',
    date: 'Aug 3, 2026',
    text: 'The Balme Library will now be open until midnight during exams.',
  },
  {
    title: 'Hall Week Celebrations',
    date: 'Aug 15, 2026',
    text: 'Traditional halls will hold their annual week-long celebrations.',
  },
  {
    title: 'ICT Systems Maintenance',
    date: 'Aug 18, 2026',
    text: 'The student portal will be down for maintenance from 12am - 4am.',
  },
  {
    title: 'Scholarship Applications Open',
    date: 'Aug 22, 2026',
    text: 'Apply for the Vice-Chancellor scholarship before the deadline.',
  },
];

export default function Announcements() {
  return (
    <View style={styles.container}>
      <Text style={styles.header}>Announcements</Text>
      <FlatList
        data={announcements}
        keyExtractor={(item) => item.title}
        renderItem={({ item }) => (
          <View style={styles.item}>
            <Text style={styles.title}>{item.title}</Text>
            <Text style={styles.date}>{item.date}</Text>
            <Text style={styles.text}>{item.text}</Text>
          </View>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 16 },
  header: { fontSize: 20, fontWeight: 'bold', marginBottom: 12 },
  item: { paddingVertical: 10, borderBottomWidth: 1, borderBottomColor: '#ddd' },
  title: { fontSize: 16, fontWeight: '600' },
  date: { fontSize: 12, color: '#666' },
  text: { fontSize: 14, marginTop: 4 },
});

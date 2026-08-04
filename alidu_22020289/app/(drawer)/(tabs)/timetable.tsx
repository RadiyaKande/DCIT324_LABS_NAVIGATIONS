import { View, Text, FlatList, StyleSheet } from 'react-native';

const timetable = [
  { day: 'Monday', time: '8:00 - 10:00', course: 'DCIT 324', venue: 'CS Dept. Lab 2' },
  { day: 'Monday', time: '14:00 - 16:00', course: 'DCIT 318', venue: 'JQB 3' },
  { day: 'Tuesday', time: '10:00 - 12:00', course: 'DCIT 306', venue: 'Engineering Aud.' },
  { day: 'Wednesday', time: '9:00 - 11:00', course: 'DCIT 311', venue: 'CS Dept. Lab 1' },
  { day: 'Thursday', time: '13:00 - 15:00', course: 'DCIT 316', venue: 'JQB 5' },
];

export default function Timetable() {
  return (
    <View style={styles.container}>
      <Text style={styles.header}>My Timetable</Text>
      <FlatList
        data={timetable}
        keyExtractor={(item, index) => `${item.day}-${index}`}
        renderItem={({ item }) => (
          <View style={styles.item}>
            <Text style={styles.day}>
              {item.day} • {item.time}
            </Text>
            <Text style={styles.detail}>
              {item.course} — {item.venue}
            </Text>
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
  day: { fontSize: 16, fontWeight: '600' },
  detail: { fontSize: 13, color: '#666' },
});

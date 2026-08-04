import { View, Text, FlatList, StyleSheet } from 'react-native';

const courses = [
  { code: 'DCIT 324', title: 'Mobile Application Development', credits: 3 },
  { code: 'DCIT 318', title: 'Software Engineering', credits: 3 },
  { code: 'DCIT 306', title: 'Computer Networks', credits: 3 },
  { code: 'DCIT 311', title: 'Systems Analysis and Design', credits: 3 },
  { code: 'DCIT 316', title: 'Human-Computer Interaction', credits: 2 },
];

export default function Courses() {
  return (
    <View style={styles.container}>
      <Text style={styles.header}>My Courses</Text>
      <FlatList
        data={courses}
        keyExtractor={(item) => item.code}
        renderItem={({ item }) => (
          <View style={styles.item}>
            <Text style={styles.code}>
              {item.code} — {item.title}
            </Text>
            <Text style={styles.credits}>{item.credits} credit hours</Text>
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
  code: { fontSize: 16, fontWeight: '600' },
  credits: { fontSize: 13, color: '#666' },
});

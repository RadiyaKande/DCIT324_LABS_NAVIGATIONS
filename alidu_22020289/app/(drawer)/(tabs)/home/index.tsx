import { FlatList, Pressable, Text, View, StyleSheet } from 'react-native';
import { useRouter } from 'expo-router';

const events = [
  {
    id: '1',
    title: 'Freshers Orientation',
    date: 'Aug 5, 2026',
    description: 'Welcome session for all new students, held at the Great Hall.',
  },
  {
    id: '2',
    title: 'SRC General Elections',
    date: 'Aug 12, 2026',
    description: 'Voting for new SRC executives at all campus polling stations.',
  },
  {
    id: '3',
    title: 'Career Fair 2026',
    date: 'Aug 20, 2026',
    description: 'Meet recruiters from top companies at the Business School.',
  },
  {
    id: '4',
    title: 'Inter-Hall Games',
    date: 'Sep 2, 2026',
    description: 'Annual sports competition between the traditional halls.',
  },
  {
    id: '5',
    title: 'Guest Lecture: AI in Africa',
    date: 'Sep 10, 2026',
    description: 'A talk by industry experts on AI research and applications.',
  },
];

export default function Feed() {
  const router = useRouter();

  return (
    <View style={styles.container}>
      <Text style={styles.header}>Campus Feed</Text>
      <FlatList
        data={events}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <Pressable
            style={styles.item}
            onPress={() =>
              router.push({
                pathname: '/home/[id]',
                params: {
                  id: item.id,
                  title: item.title,
                  date: item.date,
                  description: item.description,
                },
              })
            }
          >
            <Text style={styles.title}>{item.title}</Text>
            <Text style={styles.date}>{item.date}</Text>
          </Pressable>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 16 },
  header: { fontSize: 20, fontWeight: 'bold', marginBottom: 12 },
  item: { paddingVertical: 12, borderBottomWidth: 1, borderBottomColor: '#ddd' },
  title: { fontSize: 16, fontWeight: '600' },
  date: { fontSize: 13, color: '#666' },
});

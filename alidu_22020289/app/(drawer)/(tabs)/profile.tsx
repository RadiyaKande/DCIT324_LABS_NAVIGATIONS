import { View, Text, Button, StyleSheet } from 'react-native';
import { useRouter } from 'expo-router';
import { useProfile } from '../../../context/ProfileContext';

export default function Profile() {
  const { profile } = useProfile();
  const router = useRouter();

  return (
    <View style={styles.container}>
      <Text style={styles.header}>My Profile</Text>

      <Text style={styles.label}>
        Name: <Text style={styles.value}>{profile.name}</Text>
      </Text>
      <Text style={styles.label}>
        Index Number: <Text style={styles.value}>{profile.indexNumber}</Text>
      </Text>
      <Text style={styles.label}>
        Programme: <Text style={styles.value}>{profile.programme}</Text>
      </Text>
      <Text style={styles.label}>
        Level: <Text style={styles.value}>{profile.level}</Text>
      </Text>
      <Text style={styles.label}>
        Bio: <Text style={styles.value}>{profile.bio}</Text>
      </Text>

      <View style={styles.button}>
        <Button
          title="Edit Profile"
          onPress={() =>
            router.push({
              pathname: '/edit-profile',
              params: { name: profile.name, bio: profile.bio, programme: profile.programme },
            })
          }
        />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 16, gap: 10 },
  header: { fontSize: 20, fontWeight: 'bold', marginBottom: 8 },
  label: { fontSize: 15, fontWeight: '600' },
  value: { fontWeight: '400' },
  button: { marginTop: 16 },
});

import { useState } from 'react';
import { View, Text, TextInput, Button, StyleSheet } from 'react-native';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { useProfile } from '../context/ProfileContext';

export default function EditProfile() {
  const params = useLocalSearchParams<{ name?: string; bio?: string; programme?: string }>();
  const { profile, updateProfile } = useProfile();
  const router = useRouter();

  const [name, setName] = useState(params.name ?? profile.name);
  const [bio, setBio] = useState(params.bio ?? profile.bio);
  const [programme, setProgramme] = useState(params.programme ?? profile.programme);

  const handleSave = () => {
    updateProfile({ name, bio, programme });
    router.back();
  };

  return (
    <View style={styles.container}>
      <Text style={styles.header}>Edit Profile</Text>

      <Text style={styles.label}>Name</Text>
      <TextInput style={styles.input} value={name} onChangeText={setName} />

      <Text style={styles.label}>Bio</Text>
      <TextInput style={styles.input} value={bio} onChangeText={setBio} multiline />

      <Text style={styles.label}>Programme</Text>
      <TextInput style={styles.input} value={programme} onChangeText={setProgramme} />

      <View style={styles.button}>
        <Button title="Save" onPress={handleSave} />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 16, gap: 6 },
  header: { fontSize: 20, fontWeight: 'bold', marginBottom: 12 },
  label: { fontSize: 14, fontWeight: '600', marginTop: 8 },
  input: { borderWidth: 1, borderColor: '#ccc', borderRadius: 6, padding: 8, fontSize: 15 },
  button: { marginTop: 20 },
});

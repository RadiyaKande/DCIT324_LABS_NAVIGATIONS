import { Stack } from 'expo-router';
import { ProfileProvider } from '../context/ProfileContext';

// Root Stack Navigator
// ├── index (Welcome)
// ├── (drawer)  -> "Main" - renders the Drawer Navigator
// └── edit-profile (pushed on top of everything)
export default function RootLayout() {
  return (
    <ProfileProvider>
      <Stack>
        <Stack.Screen name="index" options={{ headerShown: false }} />
        <Stack.Screen name="(drawer)" options={{ headerShown: false }} />
        <Stack.Screen name="edit-profile" options={{ title: 'Edit Profile' }} />
      </Stack>
    </ProfileProvider>
  );
}

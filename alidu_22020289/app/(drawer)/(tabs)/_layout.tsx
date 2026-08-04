import { Tabs } from 'expo-router';

// Bottom Tab Navigator (inside "Dashboard")
// ├── home        -> renders a nested Stack (Feed / EventDetails)
// ├── courses
// ├── timetable
// └── profile
export default function TabsLayout() {
  return (
    <Tabs screenOptions={{ headerShown: true }}>
      <Tabs.Screen name="home" options={{ title: 'Home' }} />
      <Tabs.Screen name="courses" options={{ title: 'Courses' }} />
      <Tabs.Screen name="timetable" options={{ title: 'Timetable' }} />
      <Tabs.Screen name="profile" options={{ title: 'Profile' }} />
    </Tabs>
  );
}

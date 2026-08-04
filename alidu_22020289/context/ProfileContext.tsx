import React, { createContext, useContext, useState, ReactNode } from 'react';

export type Profile = {
  name: string;
  bio: string;
  programme: string;
  indexNumber: string;
  level: string;
};

type ProfileContextType = {
  profile: Profile;
  updateProfile: (updates: Partial<Profile>) => void;
};

const defaultProfile: Profile = {
  name: 'Ama Mensah',
  bio: 'Level 300 Computer Science student, loves mobile dev.',
  programme: 'BSc. Computer Science',
  indexNumber: '10912345',
  level: '300',
};

const ProfileContext = createContext<ProfileContextType | undefined>(undefined);

export function ProfileProvider({ children }: { children: ReactNode }) {
  const [profile, setProfile] = useState<Profile>(defaultProfile);

  const updateProfile = (updates: Partial<Profile>) => {
    setProfile((prev) => ({ ...prev, ...updates }));
  };

  return (
    <ProfileContext.Provider value={{ profile, updateProfile }}>
      {children}
    </ProfileContext.Provider>
  );
}

export function useProfile() {
  const ctx = useContext(ProfileContext);
  if (!ctx) throw new Error('useProfile must be used within a ProfileProvider');
  return ctx;
}

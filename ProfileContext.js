import { createContext, useContext, useState } from 'react';

const ProfileContext = createContext(null);

const defaultProfile = {
  name: 'Francis',
  bio: 'CS student who loves building apps.',
  programme: 'BSc. Computer Science',
  indexNumber: '10912345',
  level: '300',
};

export function ProfileProvider({ children }) {
  const [profile, setProfile] = useState(defaultProfile);

  return (
    <ProfileContext.Provider value={{ profile, setProfile }}>
      {children}
    </ProfileContext.Provider>
  );
}

export function useProfile() {
  const context = useContext(ProfileContext);
  if (!context) {
    throw new Error('useProfile must be used within ProfileProvider');
  }
  return context;
}

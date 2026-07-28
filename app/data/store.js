// app/data/store.js
import { useState, useContext, createContext } from 'react';

export const events = [
  { id: '1', title: 'Freshers Orientation', date: 'Aug 5', description: 'Welcome session for new students in Great Hall.' },
  { id: '2', title: 'SRC Elections', date: 'Aug 10', description: 'Voting opens for all halls and departments.' },
  { id: '3', title: 'Career Fair', date: 'Aug 15', description: 'Companies visiting campus for internships and jobs.' },
  { id: '4', title: 'Sports Gala', date: 'Aug 20', description: 'Inter-hall sports competition at the stadium.' },
  { id: '5', title: 'Cultural Night', date: 'Aug 25', description: 'Music, dance, and food from all regions.' },
];

const defaultProfile = {
  name: 'Francis',
  bio: 'CS student who loves building apps.',
  programme: 'BSc. Computer Science',
  indexNumber: '10912345',
  level: '300',
};

// Simple shared state so Profile + EditProfile stay in sync
const ProfileContext = createContext({ profile: defaultProfile, setProfile: () => {} });

export function ProfileProvider({ children }) {
  const [profile, setProfile] = useState(defaultProfile);
  return (
    <ProfileContext.Provider value={{ profile, setProfile }}>
      {children}
    </ProfileContext.Provider>
  );
}

export function useProfile() {
  return useContext(ProfileContext);
}
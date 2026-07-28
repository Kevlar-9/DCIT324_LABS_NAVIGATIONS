import { NavigationContainer } from '@react-navigation/native';
import { enableScreens } from 'react-native-screens';
import RootStack from './navigation/RootStack';
import { ProfileProvider } from './ProfileContext';

enableScreens();

export default function App() {
  return (
    <ProfileProvider>
      <NavigationContainer>
        <RootStack />
      </NavigationContainer>
    </ProfileProvider>
  );
}

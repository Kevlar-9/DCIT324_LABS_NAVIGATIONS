import { View, Text, Button } from 'react-native';
import { useProfile } from '../ProfileContext';

export default function ProfileScreen({ navigation }) {
  const { profile } = useProfile();

  return (
    <View style={{ flex: 1, padding: 20 }}>
      <Text style={{ fontSize: 24, fontWeight: 'bold', marginBottom: 16 }}>Profile</Text>
      <Text style={{ marginBottom: 8 }}>Name: {profile.name}</Text>
      <Text style={{ marginBottom: 8 }}>Index Number: {profile.indexNumber}</Text>
      <Text style={{ marginBottom: 8 }}>Programme: {profile.programme}</Text>
      <Text style={{ marginBottom: 8 }}>Level: {profile.level}</Text>
      <View style={{ marginTop: 24 }}>
        <Button title="Edit Profile" onPress={() => navigation.navigate('EditProfile', {
          name: profile.name,
          bio: profile.bio,
          programme: profile.programme,
        })} />
      </View>
    </View>
  );
}

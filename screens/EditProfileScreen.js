import { useState } from 'react';
import { View, Text, TextInput, Button, ScrollView } from 'react-native';
import { useProfile } from '../ProfileContext';

export default function EditProfileScreen({ route, navigation }) {
  const { profile, setProfile } = useProfile();
  const { name: initialName, bio: initialBio, programme: initialProgramme } = route.params || profile;

  const [name, setName] = useState(initialName);
  const [bio, setBio] = useState(initialBio);
  const [programme, setProgramme] = useState(initialProgramme);

  return (
    <ScrollView contentContainerStyle={{ flexGrow: 1, padding: 20 }}>
      <Text style={{ fontSize: 24, fontWeight: 'bold', marginBottom: 20 }}>Edit Profile</Text>
      <Text style={{ marginBottom: 8 }}>Name</Text>
      <TextInput
        value={name}
        onChangeText={setName}
        style={{ borderWidth: 1, borderColor: '#ccc', padding: 10, marginBottom: 16 }}
      />
      <Text style={{ marginBottom: 8 }}>Bio</Text>
      <TextInput
        value={bio}
        onChangeText={setBio}
        multiline
        style={{ borderWidth: 1, borderColor: '#ccc', padding: 10, minHeight: 80, marginBottom: 16 }}
      />
      <Text style={{ marginBottom: 8 }}>Programme</Text>
      <TextInput
        value={programme}
        onChangeText={setProgramme}
        style={{ borderWidth: 1, borderColor: '#ccc', padding: 10, marginBottom: 24 }}
      />
      <Button
        title="Save"
        onPress={() => {
          setProfile({ ...profile, name, bio, programme });
          navigation.goBack();
        }}
      />
    </ScrollView>
  );
}

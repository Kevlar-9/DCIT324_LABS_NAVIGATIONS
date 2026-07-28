import { View, Text } from 'react-native';

export default function AboutScreen() {
  return (
    <View style={{ flex: 1, padding: 20, justifyContent: 'center' }}>
      <Text style={{ fontSize: 24, fontWeight: 'bold', marginBottom: 16 }}>About Campus Connect</Text>
      <Text style={{ marginBottom: 16 }}>
        Campus Connect is a sample student app built to demonstrate React Navigation.
      </Text>
      <Text>Name: Francis</Text>
      <Text>Student ID: 10912345</Text>
    </View>
  );
}

import { View, Text, Button } from 'react-native';

export default function WelcomeScreen({ navigation }) {
  return (
    <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center', padding: 20 }}>
      <Text style={{ fontSize: 28, fontWeight: 'bold', marginBottom: 20 }}>Campus Connect</Text>
      <Text style={{ textAlign: 'center', marginBottom: 20 }}>
        A demo app showing stack, tab, and drawer navigation.
      </Text>
      <Button title="Get Started" onPress={() => navigation.navigate('Main')} />
    </View>
  );
}

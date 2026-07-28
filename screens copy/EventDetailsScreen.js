import { View, Text, Button } from 'react-native';

export default function EventDetailsScreen({ route, navigation }) {
  const { event } = route.params || {};

  if (!event) {
    return (
      <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center', padding: 20 }}>
        <Text>No event details available.</Text>
      </View>
    );
  }

  return (
    <View style={{ flex: 1, padding: 20 }}>
      <Text style={{ fontSize: 24, fontWeight: 'bold', marginBottom: 16 }}>{event.title}</Text>
      <Text style={{ marginBottom: 8 }}>Date: {event.date}</Text>
      <Text style={{ marginBottom: 24 }}>{event.description}</Text>
      <Button title="Back" onPress={() => navigation.goBack()} />
    </View>
  );
}

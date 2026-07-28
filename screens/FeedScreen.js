import { ScrollView, View, Text, TouchableOpacity } from 'react-native';

const events = [
  { id: '1', title: 'Freshers Orientation', date: 'Aug 5', description: 'Welcome session for new students in Great Hall.' },
  { id: '2', title: 'SRC Elections', date: 'Aug 10', description: 'Voting opens for all halls and departments.' },
  { id: '3', title: 'Career Fair', date: 'Aug 15', description: 'Companies visiting campus for internships and jobs.' },
  { id: '4', title: 'Sports Gala', date: 'Aug 20', description: 'Inter-hall sports competition at the stadium.' },
  { id: '5', title: 'Cultural Night', date: 'Aug 25', description: 'Music, dance, and food from all regions.' },
];

export default function FeedScreen({ navigation }) {
  return (
    <ScrollView contentContainerStyle={{ padding: 20 }}>
      <Text style={{ fontSize: 24, fontWeight: 'bold', marginBottom: 16 }}>Feed</Text>
      {events.map((event) => (
        <TouchableOpacity
          key={event.id}
          onPress={() => navigation.navigate('EventDetails', { event })}
          style={{ padding: 16, borderWidth: 1, borderColor: '#ccc', borderRadius: 8, marginBottom: 12 }}
        >
          <Text style={{ fontSize: 18, fontWeight: '600' }}>{event.title}</Text>
          <Text style={{ color: '#666' }}>{event.date}</Text>
        </TouchableOpacity>
      ))}
    </ScrollView>
  );
}

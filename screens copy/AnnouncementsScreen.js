import { ScrollView, View, Text } from 'react-native';

const announcements = [
  { id: '1', title: 'Welcome Week', date: 'Aug 1', body: 'Join orientation events and meet new classmates.' },
  { id: '2', title: 'Library Hours Extended', date: 'Aug 3', body: 'The library will stay open late during exam week.' },
  { id: '3', title: 'Career Fair', date: 'Aug 10', body: 'Meet employers and explore internship opportunities.' },
  { id: '4', title: 'Student Council Meeting', date: 'Aug 12', body: 'All students are welcome to attend in the main hall.' },
  { id: '5', title: 'Sports Tryouts', date: 'Aug 15', body: 'Sign up now for the basketball teams.' },
];

export default function AnnouncementsScreen() {
  return (
    <ScrollView contentContainerStyle={{ padding: 20 }}>
      <Text style={{ fontSize: 24, fontWeight: 'bold', marginBottom: 16 }}>Announcements</Text>
      {announcements.map((item) => (
        <View key={item.id} style={{ marginBottom: 16 }}>
          <Text style={{ fontSize: 18, fontWeight: '600' }}>{item.title}</Text>
          <Text style={{ color: '#666', marginBottom: 4 }}>{item.date}</Text>
          <Text>{item.body}</Text>
        </View>
      ))}
    </ScrollView>
  );
}

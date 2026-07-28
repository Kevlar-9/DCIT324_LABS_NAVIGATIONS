import { ScrollView, View, Text } from 'react-native';

const timetable = [
  { day: 'Monday', time: '9:00 - 10:30', course: 'CSC301', venue: 'Room 101' },
  { day: 'Tuesday', time: '11:00 - 12:30', course: 'CSC302', venue: 'Room 205' },
  { day: 'Wednesday', time: '14:00 - 15:30', course: 'CSC303', venue: 'Lab 2' },
  { day: 'Thursday', time: '10:00 - 11:30', course: 'CSC304', venue: 'Room 113' },
  { day: 'Friday', time: '13:00 - 14:30', course: 'CSC305', venue: 'Room 120' },
];

export default function TimetableScreen() {
  return (
    <ScrollView contentContainerStyle={{ padding: 20 }}>
      <Text style={{ fontSize: 24, fontWeight: 'bold', marginBottom: 16 }}>Timetable</Text>
      {timetable.map((item, index) => (
        <View key={index} style={{ marginBottom: 14 }}>
          <Text style={{ fontSize: 18, fontWeight: '600' }}>{item.day}</Text>
          <Text>{item.time} — {item.course}</Text>
          <Text>{item.venue}</Text>
        </View>
      ))}
    </ScrollView>
  );
}

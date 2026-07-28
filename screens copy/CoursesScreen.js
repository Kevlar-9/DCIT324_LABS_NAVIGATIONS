import { ScrollView, View, Text } from 'react-native';

const courses = [
  { code: 'CSC301', title: 'Algorithms', credits: 3 },
  { code: 'CSC302', title: 'Operating Systems', credits: 3 },
  { code: 'CSC303', title: 'Database Systems', credits: 3 },
  { code: 'CSC304', title: 'Software Engineering', credits: 3 },
  { code: 'CSC305', title: 'Computer Networks', credits: 3 },
];

export default function CoursesScreen() {
  return (
    <ScrollView contentContainerStyle={{ padding: 20 }}>
      <Text style={{ fontSize: 24, fontWeight: 'bold', marginBottom: 16 }}>Courses</Text>
      {courses.map((course) => (
        <View key={course.code} style={{ marginBottom: 14 }}>
          <Text style={{ fontSize: 18, fontWeight: '600' }}>{course.code}: {course.title}</Text>
          <Text>{course.credits} credit hours</Text>
        </View>
      ))}
    </ScrollView>
  );
}

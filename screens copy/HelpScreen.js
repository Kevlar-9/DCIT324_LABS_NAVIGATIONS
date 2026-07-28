import { ScrollView, View, Text } from 'react-native';

const faqs = [
  { question: 'How do I edit my profile?', answer: 'Open the Profile tab and tap Edit Profile.' },
  { question: 'Where can I find announcements?', answer: 'Open the Announcements screen from the drawer.' },
  { question: 'How do I view event details?', answer: 'Tap on an event in the Home feed.' },
];

export default function HelpScreen() {
  return (
    <ScrollView contentContainerStyle={{ padding: 20 }}>
      <Text style={{ fontSize: 24, fontWeight: 'bold', marginBottom: 16 }}>Help & Support</Text>
      {faqs.map((item, index) => (
        <View key={index} style={{ marginBottom: 16 }}>
          <Text style={{ fontSize: 18, fontWeight: '600' }}>{item.question}</Text>
          <Text>{item.answer}</Text>
        </View>
      ))}
    </ScrollView>
  );
}

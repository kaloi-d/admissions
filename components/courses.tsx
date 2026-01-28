import { Button, ButtonText } from '@/components/ui/button';
import { StyleSheet } from 'react-native';
import { ThemedText } from './themed-text';
import { ThemedView } from './themed-view';
import { Card } from './ui/card';
import { Heading } from './ui/heading';
import { Text } from './ui/text';

const diplomaCourses = [
  {
    title: 'Diploma in Special Needs Education',
    details: [
      'Entry Requirements: PTE Certificate (KNEC), ECDE Certificate with KCSE D+ (KNEC) or Bachelor’s Degree in Education.',
      'Duration: 2 Years',
      'Modes of Study:      Full-Time | Part-Time',
      'Intakes:         September | August',
      'Fee:     140,300/= | 131,050=/=',
    ],
  },
];

const certificateCourses = [
  {
    title: 'Certificate in Kenya Sign Language',
    details: [
      'Entry Requirements: KCSE Certificate',
      'Duration: 2 Years',
      'Modes of Study: Full-Time | Part-Time | Online',
      'Intakes: September | August',
      'Fee: 66,500/=',
    ],
  },
  {
    title: 'Certificate in Speech & Language Therapy',
    details: [
      'Entry Requirements: KCSE Mean Grade C- (with C- in English/Kiswahili)',
      'Duration: 1 Year',
      'Modes of Study: Full-Time',
      'Intakes: September',
      'Fee: 99,900/=',
    ],
  },
  {
    title: 'Certificate in Functional Assessment',
    details: [
      'Entry Requirements: Diploma in Special Needs Teacher Education or equivalent',
      'Duration: 1 Year',
      'Modes of Study: School-based',
      'Intakes: April | August | December',
      'Fee: 86,350/=',
    ],
  },
  {
    title: 'Certificate in Autism (Online)',
    details: [
      'Entry Requirements: KCSE Mean Grade D+',
      'Duration: 3 Months',
      'Modes of Study: Online',
      'Intakes: TBD',
      'Fee: 66,500/=',
    ],
  },
  {
    title: 'Certificate in Learner Support Assistant (Online)',
    details: [
      'Entry Requirements: KCSE Mean Grade D+',
      'Duration: 3 Months',
      'Modes of Study: Online',
      'Intakes: TBD',
      'Fee: 66,500/=',
    ],
  },
  {
    title: 'Certificate in Braille Proficiency',
    details: [
      'Entry Requirements: KCSE Mean Grade D+',
      'Duration: 3 Sessions',
      'Modes of Study: School-based',
      'Intakes: April | August | December',
      'Fee: 86,350/=',
    ],
  },
  {
    title: 'Certificate in Audiology',
    details: [
      'Entry Requirements: KCSE Mean Grade C',
      'Duration: 1 Year',
      'Modes of Study: School-based',
      'Intakes: August',
      'Fee: 86,350/=',
    ],
  },
];

export default function CoursesUI() {
  return (
    <ThemedView style={styles.container}>
      {/* ================= DIPLOMA ================= */}
      <ThemedText type="title" style={styles.headerTitle}>
        Diploma Courses
      </ThemedText>

      {diplomaCourses.map((course, index) => (
        <><CourseCard key={index} {...course} />
        <Button variant="outline" size="lg" action="primary" style={styles.button}>
      <ButtonText>View</ButtonText>
    </Button>
    <Button variant="solid" size="lg" action="primary">
      <ButtonText>Download</ButtonText>
    </Button></>
      ))}

      {/* ================= CERTIFICATE ================= */}
      <ThemedText type="title" style={styles.headerTitle}>
        Certificate Courses
      </ThemedText>

      {certificateCourses.map((course, index) => (
        <><CourseCard key={index} {...course} />
        <Button variant="outline" size="lg" action="primary">
      <ButtonText>View</ButtonText>
    </Button>
    <Button variant="solid" size="lg" action="primary">
      <ButtonText>Download</ButtonText>
    </Button></>
      ))}
    </ThemedView>
  );
}

/* ================= REUSABLE CARD ================= */
function CourseCard({ title, details }: { title: string; details: string[] }) {
  return (
    <Card size="md" variant="elevated" className="m-3">
      <Heading size="md" className="mb-1">
        {title}
      </Heading>

      <ThemedView style={styles.cardDivider} />

      {details.map((text, index) => (
        <Text key={index} size="sm" style={styles.detailText}>
          {text}
        </Text>
      ))}
    </Card>
  );
}

/* ================= STYLES ================= */
const styles = StyleSheet.create({
  container: {
    padding: 16,
  },
  headerTitle: {
    marginTop: 24,
    marginHorizontal: 20,
  },
  cardDivider: {
    height: 1,
    backgroundColor: '#E5E7EB',
    marginVertical: 12,
  },
  detailText: {
    marginBottom: 4,
  },
  button: {
    marginBottom: 12,
    flex: 1,
    flexDirection: 'row',
    justifyContent: 'center',
  },
});

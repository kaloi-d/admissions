import ParallaxScrollView from '@/components/parallax-scroll-view';
import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import {
  Accordion,
  AccordionContent,
  AccordionContentText,
  AccordionHeader,
  AccordionIcon,
  AccordionItem,
  AccordionTitleText,
  AccordionTrigger,
} from '@/components/ui/accordion';
import { Card } from '@/components/ui/card';
import { Divider } from '@/components/ui/divider';
import { Heading } from '@/components/ui/heading';
import { ChevronDownIcon, ChevronUpIcon } from '@/components/ui/icon';
import { IconSymbol } from '@/components/ui/icon-symbol';
import { Image } from '@/components/ui/image';
import { Text } from '@/components/ui/text';
import { Fonts } from '@/constants/theme';
import { StyleSheet } from 'react-native';


export default function TabTwoScreen() {
  return (
    <ParallaxScrollView
      headerBackgroundColor={{ light: '#D0D0D0', dark: '#353636' }}
      headerImage={
        <IconSymbol
          size={310}
          color="#808080"
          name="chevron.left.forwardslash.chevron.right"
          style={styles.headerImage}
        />
      }>
      <ThemedView style={styles.titleContainer}>
        <ThemedText
          type="title"
          style={{
            fontFamily: Fonts.rounded,
          }}>
          Explore our courses
        </ThemedText>
      </ThemedView>

      <ThemedView style={styles.section}>
        <Image
          size='lg'
          source={{ uri: '/assets/images/courses.jpg',}}
          alt="image"
        />
      </ThemedView>
      
      
      <ThemedView style={styles.headerTitle}>
        <ThemedText type="title">
          Diploma Course
        </ThemedText>
        <ThemedView style={styles.section}>
        <Card size="md" variant="elevated" className="m-3">
          <Heading size="md" className="mb-1">
            Diploma in Special Needs Education
          </Heading>
          <Text size="sm">A comprehensive program designed to equip educators with the skills and knowledge to effectively support students with diverse learning needs.</Text>
          <Text size="sm">Entry Requirements: KCSE Mean Grade C- (Plus D+ in English/Kiswahili and D+ in Mathematics) or its equivalent.</Text>
          <Text size="sm">Duration: 3 Years</Text>
          <Text size="sm">Modes of Study: Full-Time   |   Part-Time</Text>
          <Text size="sm">Intakes:        September   |   August</Text>
          <Text size="sm">Fees Structure</Text>
        </Card>

        <Accordion
      size="lg"
      variant="filled"
      type="multiple"
      isCollapsible={true}
      isDisabled={false}
      className="m-5 w-[90%] border border-outline-200"
    >
      <AccordionItem value="a">
        <AccordionHeader>
          <AccordionTrigger>
          {({ isExpanded }: { isExpanded: boolean }) => {
              return (
                <>
                  <AccordionTitleText>
                    How do I place an order?
                  </AccordionTitleText>
                  {isExpanded ? (
                    <AccordionIcon as={ChevronUpIcon} className="ml-3" />
                  ) : (
                    <AccordionIcon as={ChevronDownIcon} className="ml-3" />
                  )}
                </>
              );
            }}
          </AccordionTrigger>
        </AccordionHeader>
        <AccordionContent>
          <AccordionContentText>
            To place an order, simply select the products you want, proceed to
            checkout, provide shipping and payment information, and finalize
            your purchase.
          </AccordionContentText>
        </AccordionContent>
      </AccordionItem>
      <Divider />
      <AccordionItem value="b">
        <AccordionHeader>
          <AccordionTrigger>
             {({ isExpanded }: { isExpanded: boolean }) => {
              return (
                <>
                  <AccordionTitleText>
                    What payment methods do you accept?
                  </AccordionTitleText>
                  {isExpanded ? (
                    <AccordionIcon as={ChevronUpIcon} className="ml-3" />
                  ) : (
                    <AccordionIcon as={ChevronDownIcon} className="ml-3" />
                  )}
                </>
              );
            }}
          </AccordionTrigger>
        </AccordionHeader>
        <AccordionContent>
          <AccordionContentText>
            We accept all major credit cards, including Visa, Mastercard, and
            American Express. We also support payments through PayPal.
          </AccordionContentText>
        </AccordionContent>
      </AccordionItem>
    </Accordion>
        </ThemedView>
      </ThemedView>

      <ThemedView style={styles.headerTitle}>
        <ThemedText type="title">
          Certificate Courses
        </ThemedText>

                {/* KSL */}
        <ThemedView style={styles.section}>
        <Card size="md" variant="elevated" className="m-3">
          <Heading size="md" className="mb-1">
            Certificate in Kenya Sign Language
          </Heading>
          <Text size="sm">A comprehensive program designed to equip educators with the skills and knowledge to effectively support students with diverse learning needs.</Text>
          <Text size="sm">Entry Requirements: KCSE Mean Grade C- (Plus D+ in English/Kiswahili and D+ in Mathematics) or its equivalent.</Text>
          <Text size="sm">Duration: 3 Months</Text>
          <Text size="sm">Modes of Study: Full-Time   |   Part-Time</Text>
          <Text size="sm">Intakes:        September   |   August</Text>
          <Text size="sm">Fees Structure</Text>
        </Card>
        </ThemedView>

        {/* Speech & Language Therapy */}
        <ThemedView style={styles.section}>
        <Card size="md" variant="elevated" className="m-3">
          <Heading size="md" className="mb-1">
            Certificate in Speech & Language Therapy
          </Heading>
          <Text size="sm">A comprehensive program designed to equip educators with the skills and knowledge to effectively support students with diverse learning needs.</Text>
          <Text size="sm">Entry Requirements: KCSE Mean Grade C- (Plus D+ in English/Kiswahili and D+ in Mathematics) or its equivalent.</Text>
          <Text size="sm">Duration: 3 Years</Text>
          <Text size="sm">Modes of Study: Full-Time   |   Part-Time</Text>
          <Text size="sm">Intakes:        September   |   August</Text>
          <Text size="sm">Fees Structure</Text>
        </Card>
        </ThemedView>

        {/* Functional Assessment */}
        <ThemedView style={styles.section}>
        <Card size="md" variant="elevated" className="m-3">
          <Heading size="md" className="mb-1">
            Certificate in Functional Assessment
          </Heading>
          <Text size="sm">A comprehensive program designed to equip educators with the skills and knowledge to effectively support students with diverse learning needs.</Text>
          <Text size="sm">Entry Requirements: KCSE Mean Grade C- (Plus D+ in English/Kiswahili and D+ in Mathematics) or its equivalent.</Text>
          <Text size="sm">Duration: 3 Years</Text>
          <Text size="sm">Modes of Study: Full-Time   |   Part-Time</Text>
          <Text size="sm">Intakes:        September   |   August</Text>
          <Text size="sm">Fees Structure</Text>
        </Card>
        </ThemedView>

        {/* Autism: Online */} 
        <ThemedView style={styles.section}>
        <Card size="md" variant="elevated" className="m-3">
          <Heading size="md" className="mb-1">
            Certificate in Autism (Online)
          </Heading>
          <Text size="sm">A comprehensive program designed to equip educators with the skills and knowledge to effectively support students with diverse learning needs.</Text>
          <Text size="sm">Entry Requirements: KCSE Mean Grade C- (Plus D+ in English/Kiswahili and D+ in Mathematics) or its equivalent.</Text>
          <Text size="sm">Duration: 3 Years</Text>
          <Text size="sm">Modes of Study: Full-Time   |   Part-Time</Text>
          <Text size="sm">Intakes:        September   |   August</Text>
          <Text size="sm">Fees Structure</Text>
        </Card>
        </ThemedView>

        {/* LSA */}
        <ThemedView style={styles.section}>
        <Card size="md" variant="elevated" className="m-3">
          <Heading size="md" className="mb-1">
            Certificate in Learner Support Assistant (Online)
          </Heading>
          <Text size="sm">A comprehensive program designed to equip educators with the skills and knowledge to effectively support students with diverse learning needs.</Text>
          <Text size="sm">Entry Requirements: KCSE Mean Grade C- (Plus D+ in English/Kiswahili and D+ in Mathematics) or its equivalent.</Text>
          <Text size="sm">Duration: 3 Years</Text>
          <Text size="sm">Modes of Study: Full-Time   |   Part-Time</Text>
          <Text size="sm">Intakes:        September   |   August</Text>
          <Text size="sm">Fees Structure</Text>
        </Card>
        </ThemedView>

        <ThemedView style={styles.section}>
        <Card size="md" variant="elevated" className="m-3">
          <Heading size="md" className="mb-1">
            Certificate in Braille Profeciency
          </Heading>
          <Text size="sm">A comprehensive program designed to equip educators with the skills and knowledge to effectively support students with diverse learning needs.</Text>
          <Text size="sm">Entry Requirements: KCSE Mean Grade C- (Plus D+ in English/Kiswahili and D+ in Mathematics) or its equivalent.</Text>
          <Text size="sm">Duration: 3 Years</Text>
          <Text size="sm">Modes of Study: Full-Time   |   Part-Time</Text>
          <Text size="sm">Intakes:        September   |   August</Text>
          <Text size="sm">Fees Structure</Text>
        </Card>
        </ThemedView>

        <ThemedView style={styles.section}>
        <Card size="md" variant="elevated" className="m-3">
          <Heading size="md" className="mb-1">
            Certificate in Audiology
          </Heading>
          <Text size="sm">A comprehensive program designed to equip educators with the skills and knowledge to effectively support students with diverse learning needs.</Text>
          <Text size="sm">Entry Requirements: KCSE Mean Grade C- (Plus D+ in English/Kiswahili and D+ in Mathematics) or its equivalent.</Text>
          <Text size="sm">Duration: 3 Years</Text>
          <Text size="sm">Modes of Study: Full-Time   |   Part-Time</Text>
          <Text size="sm">Intakes:        September   |   August</Text>
          <Text size="sm">Fees Structure</Text>
        </Card>
        </ThemedView>
      </ThemedView>

      <ThemedView style={styles.titleContainer}>
        <ThemedText
          type="title"
          style={{
            fontFamily: Fonts.rounded,
          }}>
          Students Stats
        </ThemedText>
      </ThemedView>      
      
    </ParallaxScrollView>
  );
}

const styles = StyleSheet.create({
  headerImage: {
    color: '#808080',
    bottom: -90,
    left: -35,
    position: 'absolute',
  },

  titleContainer: {
    flexDirection: 'row',
    gap: 8,
  },

  headerTitle: {
    marginTop: 20,
    marginBottom: 10,
    marginLeft: 15,
    position: 'relative',
  },
  section: {
    marginTop: 16,
    marginHorizontal: 20,
    alignItems: 'center',
  },
});

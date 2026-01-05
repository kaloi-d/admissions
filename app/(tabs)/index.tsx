 
 
import ParallaxScrollView from '@/components/parallax-scroll-view';
import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import { Card } from '@/components/ui/card';
import { Grid, GridItem } from '@/components/ui/grid';
import { Heading } from '@/components/ui/heading';
import { CalendarDaysIcon, Icon } from '@/components/ui/icon';
import { Text } from '@/components/ui/text';
import { Fonts } from '@/constants/theme';
import { Image } from 'expo-image';
import React, { useEffect, useState } from 'react';
import { StyleSheet } from 'react-native';

export default function HomeScreen() {
  const [currentTime, setCurrentTime] = useState(new Date());

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentTime(new Date());
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  const formattedDate = currentTime.toLocaleDateString(undefined, {
    weekday: 'long',
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  });

  const formattedTime = currentTime.toLocaleTimeString();
  const [intakeType, setIntakeType] = useState('School-based');
  const [year, setYear] = useState('2025-26');


  return (
    <ParallaxScrollView
      headerBackgroundColor={{ light: '#A1CEDC', dark: '#1D3D47' }}
      headerImage={
        <Image
          source={require('@/assets/images/kise.jpg')}
          style={styles.headerBackground}
        />
      }
    >
      {/* Welcome */}
      <ThemedView style={styles.section}>
        <ThemedText type="title">Welcome!</ThemedText>
      </ThemedView>

      {/* Current Date & Time */}
      <ThemedView style={styles.dateTimeSection}>
        <ThemedText type="subtitle">{formattedDate}</ThemedText>
        <ThemedText style={styles.timeText}>{formattedTime}</ThemedText>
      </ThemedView>

      {/* Upcoming Events */}
      <ThemedView style={styles.section}>
        <ThemedText type="title">Upcoming Events</ThemedText>
        <Icon
          as={CalendarDaysIcon}
          className="text-typography-900 m-2 w-10 h-10"
        />
      </ThemedView>
          {/*   1    */}
      <ThemedView style={styles.section}>
        <Card size="md" variant="elevated" className="m-3">
          <Text size="3xl" className='text-center color-emerald-700'>Diploma</Text>
          <Heading size="4xl" className="mb-5 p-6 text-center">
            Special Needs Teacher Education Intake
          </Heading>
          <Text size="3xl" className='text-center color-yellow-400'>Fulltime</Text>
          <Text size="3xl" className='text-center'>6th January, 2026</Text>
        </Card>

            {/*   2    */}  
        <Card size="md" variant="elevated" className="m-3">
          <Text size="3xl" className='text-center color-emerald-700'>Certificate</Text>
          <Heading size="4xl" className="mb-5 p-6 text-center">
            Kenya Sign Language Intake
          </Heading>
          <Text size="3xl" className='text-center color-yellow-400'>Fulltime</Text>
          <Text size="3xl" className='text-center'>6th January, 2026</Text>
        </Card>

            {/*   3    */}
        <Card size="md" variant="elevated" className="m-3">
          <Text size="3xl" className='text-center color-emerald-700'>Certificate</Text>
          <Heading size="4xl" className="mb-5 p-6 text-center">
            Kenya Sign Language Intake
          </Heading>
          <Text size="3xl" className='text-center color-yellow-400'>Online</Text>
          <Text size="3xl" className='text-center'>6th January, 2026</Text>
        </Card>

            {/*   4    */}
        <Card size="md" variant="elevated" className="m-3">
          <Text size="3xl" className='text-center color-emerald-700'>Certificate</Text>
          <Heading size="4xl" className="mb-5 p-6 text-center">
            Autism Intake
          </Heading>
          <Text size="3xl" className='text-center color-yellow-400'>Online</Text>
          <Text size="3xl" className='text-center'>6th January, 2026</Text>
        </Card>

        {/*   5    */}
        <Card size="md" variant="elevated" className="m-3">
          <Text size="3xl" className='text-center color-emerald-700'>Certificate</Text>
          <Heading size="4xl" className="mb-5 p-6 text-center">
            Learner Support Assistant Intake
          </Heading>
          <Text size="3xl" className='text-center color-yellow-400'>Online</Text>
          <Text size="3xl" className='text-center'>6th January, 2026</Text>
        </Card>
      </ThemedView>

   
      <ThemedView style={{ height: 72 }} />

        <ThemedText
          type="title"
          style={{ fontFamily: Fonts.rounded, marginBottom: 16 }}
        >
          Students Stats
        </ThemedText>

        <ThemedText
          type="subtitle"
          style={{ fontFamily: Fonts.rounded, marginTop: 16, marginBottom: 16, textAlign: 'center' }}
        >
          Fulltime
        </ThemedText>



        <Grid className="gap-2" _extra={{ className: 'grid-cols-7' }}>

          {/* Table Header */}
          <GridItem className="bg-background-100 p-4 rounded-md" _extra={{ className: 'col-span-3' }}>
            <Text className="font-semibold text-center">Course</Text>
          </GridItem>
          <GridItem className="bg-background-100 p-4 rounded-md" _extra={{ className: 'col-span-2' }}>
            <Text className="font-semibold text-center">Fulltime</Text>
          </GridItem>
          <GridItem className="bg-background-100 p-4 rounded-md" _extra={{ className: 'col-span-2' }}>
            <Text className="font-semibold text-center">Online</Text>
          </GridItem>

          {/* ===== COURSE ROWS ===== */}

          {/* 1. DSNTE */}
          <GridItem className="bg-background-50 p-4 rounded-md" _extra={{ className: 'col-span-3' }}>
            <Text className="text-center">DSNTE</Text>
          </GridItem>
          <GridItem className="bg-background-50 p-4 rounded-md" _extra={{ className: 'col-span-2' }}>
            <Text className="color-amber-500 text-center text-xl">0</Text>
          </GridItem>
          <GridItem className="bg-background-50 p-4 rounded-md" _extra={{ className: 'col-span-2' }}>
            <Text className="color-amber-500 text-center text-xl">0</Text>
          </GridItem>

          {/* 2. Kenya Sign Language */}
          <GridItem className="bg-background-50 p-4 rounded-md" _extra={{ className: 'col-span-3' }}>
            <Text className="text-center">Kenya Sign Language</Text>
          </GridItem>
          <GridItem className="bg-background-50 p-4 rounded-md" _extra={{ className: 'col-span-2' }}>
            <Text className="color-amber-500 text-center text-xl">0</Text>
          </GridItem>
          <GridItem className="bg-background-50 p-4 rounded-md" _extra={{ className: 'col-span-2' }}>
            <Text className="color-amber-500 text-center text-xl">0</Text>
          </GridItem>

          {/* 3. Autism */}
          <GridItem className="bg-background-50 p-4 rounded-md" _extra={{ className: 'col-span-3' }}>
            <Text className="text-center">Autism</Text>
          </GridItem>
          <GridItem className="bg-background-50 p-4 rounded-md" _extra={{ className: 'col-span-2' }}>
            <Text className="color-amber-500 text-center text-xl">0</Text>
          </GridItem>
          <GridItem className="bg-background-50 p-4 rounded-md" _extra={{ className: 'col-span-2' }}>
            <Text className="color-amber-500 text-center text-xl">0</Text>
          </GridItem>

          {/* 4. Learner Support Assistant */}
          <GridItem className="bg-background-50 p-4 rounded-md" _extra={{ className: 'col-span-3' }}>
            <Text className="text-center">Learner Support Assistant</Text>
          </GridItem>
          <GridItem className="bg-background-50 p-4 rounded-md" _extra={{ className: 'col-span-2' }}>
            <Text className="color-amber-500 text-center text-xl">0</Text>
          </GridItem>
          <GridItem className="bg-background-50 p-4 rounded-md" _extra={{ className: 'col-span-2' }}>
            <Text className="color-amber-500 text-center text-xl">0</Text>
          </GridItem>

          {/* 5. Tailoring & Fashion */}
          <GridItem className="bg-background-50 p-4 rounded-md" _extra={{ className: 'col-span-3' }}>
            <Text className="text-center">Tailoring & Fashion</Text>
          </GridItem>
          <GridItem className="bg-background-50 p-4 rounded-md" _extra={{ className: 'col-span-2' }}>
            <Text className="color-amber-500 text-center text-xl">0</Text>
          </GridItem>
          <GridItem className="bg-background-50 p-4 rounded-md" _extra={{ className: 'col-span-2' }}>
            <Text className="color-amber-500 text-center text-xl">0</Text>
          </GridItem>

          {/* 6. Hospitality */}
          <GridItem className="bg-background-50 p-4 rounded-md" _extra={{ className: 'col-span-3' }}>
            <Text className="text-center">Hospitality</Text>
          </GridItem>
          <GridItem className="bg-background-50 p-4 rounded-md" _extra={{ className: 'col-span-2' }}>
            <Text className="color-amber-500 text-center text-xl">0</Text>
          </GridItem>
          <GridItem className="bg-background-50 p-4 rounded-md" _extra={{ className: 'col-span-2' }}>
            <Text className="color-amber-500 text-center text-xl">0</Text>
          </GridItem>

          {/* 7. Electrical Installation */}
          <GridItem className="bg-background-50 p-4 rounded-md" _extra={{ className: 'col-span-3' }}>
            <Text className="text-center">Electrical Installation</Text>
          </GridItem>
          <GridItem className="bg-background-50 p-4 rounded-md" _extra={{ className: 'col-span-2' }}>
            <Text className="color-amber-500 text-center text-xl">0</Text>
          </GridItem>
          <GridItem className="bg-background-50 p-4 rounded-md" _extra={{ className: 'col-span-2' }}>
            <Text className="color-amber-500 text-center text-xl">0</Text>
          </GridItem>

          {/* 8. Plumbing */}
          <GridItem className="bg-background-50 p-4 rounded-md" _extra={{ className: 'col-span-3' }}>
            <Text className="text-center">Plumbing</Text>
          </GridItem>
          <GridItem className="bg-background-50 p-4 rounded-md" _extra={{ className: 'col-span-2' }}>
            <Text className="color-amber-500 text-center text-xl">0</Text>
          </GridItem>
          <GridItem className="bg-background-50 p-4 rounded-md" _extra={{ className: 'col-span-2' }}>
            <Text className="color-amber-500 text-center text-xl">0</Text>
          </GridItem>

        </Grid>

    </ParallaxScrollView>
  );
}

const styles = StyleSheet.create({
  section: {
    marginTop: 16,
    marginHorizontal: 20,
    alignItems: 'center',
  },

  dateTimeSection: {
    marginTop: 20,
    marginHorizontal: 20,
    padding: 16,
    borderRadius: 16,
    alignItems: 'center',
  },

  timeText: {
    marginTop: 4,
    fontSize: 30,
    fontWeight: '900',
  },

  calendarSection: {
    marginTop: 32,
    marginHorizontal: 16,
    padding: 16,
    borderRadius: 16,
    backgroundColor: '#fff',
  },

  calendarTitle: {
    marginBottom: 12,
    textAlign: 'center',
  },

  headerBackground: {
    height: 250,
    width: '100%',
    resizeMode: 'cover',
    position: 'absolute',
    top: 0,
    left: 0,
  },
});

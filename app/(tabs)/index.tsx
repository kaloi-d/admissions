import Footer from '@/components/footer';
import ParallaxScrollView from '@/components/parallax-scroll-view';
import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import { Image } from 'expo-image';
import { useRouter } from 'expo-router';
import React, { useEffect, useState } from 'react';
import { StyleSheet, TouchableOpacity } from 'react-native';

type AppRoute = "/courses" | "/events" | "/stats" | "/login";


export default function HomeScreen() {
  const [currentTime, setCurrentTime] = useState(new Date());
  const router = useRouter();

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
 
  const quickActions: { label: string; image: any; route: AppRoute }[] = [
    {
      label: 'Courses',
      image: require('@/assets/icons/courses.png'),
      route: '/courses',
    },
    {
      label: 'Events',
      image: require('@/assets/icons/events.png'),
      route: '/events',
    },
    {
      label: 'Stats',
      image: require('@/assets/icons/stats.png'),
      route: '/stats',
    },
    {
      label: 'Log In',
      image: require('@/assets/icons/log-in.png'),
      route: '/login',
    },
  ];
  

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

      {/* Current Date & Time */}
      <ThemedView style={styles.dateTimeSection}>
        <ThemedText type="subtitle">{formattedDate}</ThemedText>
        <ThemedText style={styles.timeText}>{formattedTime}</ThemedText>
      </ThemedView>

      <ThemedView style={styles.divider} />

     {/* Control Panel */}
      <ThemedView style={styles.cpSection}>
        <ThemedText type="title" style={{ marginBottom: 16 }}>
          Quick Actions
        </ThemedText>

        <ThemedView style={styles.quickGrid}>
      {quickActions.map((item, index) => (
        <TouchableOpacity
          key={index}
          style={styles.quickButton}
          onPress={() => router.push(item.route)}
        >
              <Image
                source={item.image}
                style={styles.quickIcon}
                contentFit="contain"
              />
              <ThemedText style={styles.quickLabel}>
                {item.label}
              </ThemedText>
            </TouchableOpacity>
          ))}
        </ThemedView>
      </ThemedView>

      <ThemedView style={styles.divider} />

      <Footer />
    </ParallaxScrollView>
  );
}

const styles = StyleSheet.create({
  section: {
    marginTop: 16,
    marginHorizontal: 20,
    alignItems: 'center',
  },

  headerBackground: {
    height: 250,
    width: '100%',
    resizeMode: 'cover',
    position: 'absolute',
    top: 0,
    left: 0,
  },
  
  divider: {
  height: 1,
  backgroundColor: '#E5E7EB',
  marginVertical: 24,
  },

  dateTimeSection: {
    marginTop: 20,
    marginHorizontal: 20,
    padding: 16,
    borderRadius: 16,
    alignItems: 'center',
    borderColor: '#ccc',
    borderWidth: 1,
  },

  timeText: {
    marginTop: 4,
    fontSize: 30,
    fontWeight: '900',
  },

  cpSection: {
    marginTop: 24,
    marginHorizontal: 16,
  },

  quickGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
  },

  quickButton: {
    width: '30%',
    aspectRatio: 1,
    backgroundColor: '#F4F4F5',
    borderRadius: 16,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 16,
    elevation: 2,
  },

  quickIcon: {
    width: 36,
    height: 36,
    marginBottom: 8,
  },

  quickLabel: {
    fontSize: 15,
    textAlign: 'center',
    opacity: 0.8,
    color: '#333',
  },

  cardRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
  },

  cardIcon: {
    width: 36,
    height: 36,
    marginRight: 18,
  },

  cardText: {
    gap: 8,
  },

});

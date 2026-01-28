import CoursesUI from '@/components/courses';
import Footer from '@/components/footer';
import ParallaxScrollView from '@/components/parallax-scroll-view';
import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import { Fonts } from '@/constants/theme';
import { Image } from 'expo-image';
import { StyleSheet } from 'react-native';


export default function TabTwoScreen() {
  return (
    <ParallaxScrollView
      headerBackgroundColor={{ light: '#D0D0D0', dark: '#353636' }}
      headerImage={
        <Image
          source={require('@/assets/images/courses-background.jpg')}
          style={styles.headerImage}
        />
      }>
      <ThemedView style={styles.titleContainer}>
        <ThemedText
          type="title"
          style={{
            fontFamily: Fonts.rounded,
          }}>
          Explore Our Courses
        </ThemedText>
      </ThemedView>

      <CoursesUI />
      <Footer />
      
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

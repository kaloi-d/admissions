import CoursesUI from '@/components/courses';
import ParallaxScrollView from '@/components/parallax-scroll-view';
import { Image } from 'expo-image';
import { StyleSheet } from 'react-native';

export default function StatsScreen() {
  return (
    <ParallaxScrollView
      headerBackgroundColor={{ light: '#A1CEDC', dark: '#1D3D47' }}
      headerImage={
         
        <Image
          source={require('@/assets/images/courses-background.jpg')}
          style={styles.headerBackground}
        />
      }
    >
        <CoursesUI />
    </ParallaxScrollView>
    );
}


const styles = StyleSheet.create({
    headerBackground: {
        width: '100%',
        height: 250,
        resizeMode: 'cover',
    },
});
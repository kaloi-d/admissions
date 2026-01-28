import ParallaxScrollView from '@/components/parallax-scroll-view';
import { ThemedView } from '@/components/themed-view';
import { Image } from 'expo-image';
import { StyleSheet } from 'react-native';

export default function Contacts() {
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
    <ThemedView>

    </ThemedView>
    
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
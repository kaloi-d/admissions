import ParallaxScrollView from '@/components/parallax-scroll-view';
import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import { Grid, GridItem } from '@/components/ui/grid';
import { Text } from '@/components/ui/text';
import { Fonts } from '@/constants/theme';
import { Image } from 'expo-image';
import { StyleSheet } from 'react-native';

export default function StatsScreen() {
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
    headerBackground: {
    height: 250,
    width: '100%',
    resizeMode: 'cover',
    position: 'absolute',
    top: 0,
    left: 0,
  },
});
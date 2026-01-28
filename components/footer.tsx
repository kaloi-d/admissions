import { FontAwesome, Ionicons } from '@expo/vector-icons';
import { Image, Linking, Pressable, StyleSheet, Text, View } from 'react-native';

export default function Footer() {
  return (
    <View style={styles.footer}>
      <View style={styles.container}>

        {/* LEFT */}
        <View style={styles.left}>
          <Image
            source={require('@/assets/images/kise-logo.png')}
            style={styles.logo}
          />
          <View style={styles.location}>
            <Ionicons name="location-outline" size={22} color="#10b981" />
            <Text style={styles.locationText}>Kasarani, Nairobi
               Kenya</Text>
          </View>
        </View>

        {/* RIGHT */}
        <View style={styles.right}>
          <Pressable
            style={styles.contactRow}
            onPress={() => Linking.openURL('tel:+254111055810')}
          >
            <Ionicons name="call-outline" size={22} color="#10b981" />
            <Text style={styles.contactText}>+254 111 055 810</Text>
          </Pressable>

          <Pressable
            style={styles.contactRow}
            onPress={() => Linking.openURL('mailto:info@kise.ac.ke')}
          >
            <Ionicons name="mail-outline" size={22} color="#10b981" />
            <Text style={styles.contactText}>info@kise.ac.ke</Text>
          </Pressable>

          <Pressable
            style={styles.contactRow}
            onPress={() => Linking.openURL('https://wa.me/254708108041')}
          >
            <FontAwesome name="whatsapp" size={22} color="#10b981" />
            <Text style={styles.contactText}>WhatsApp</Text>
          </Pressable>
        </View>

      </View>
    </View>
  );
}
const styles = StyleSheet.create({
  footer: {
    paddingVertical: 30,
    paddingHorizontal: 20,
  },

  container: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    flexWrap: 'wrap',
    gap: 10,
  },

  /* LEFT */
  left: {
    alignItems: 'flex-start',
  },

  logo: {
    width: 90,
    height: 120,
    resizeMode: 'contain',
    marginBottom: 10,
    alignSelf: 'center',
  },

  location: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 20,
  },

  locationText: {
    color: '#e5e7eb',
    fontSize: 19,
    opacity: 0.8,
  },

  /* RIGHT */
  right: {
    gap: 20,
  },

  contactRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 20,
  },

  contactText: {
    color: '#e5e7eb',
    fontSize: 19,
  },
});

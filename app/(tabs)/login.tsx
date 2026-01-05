import ParallaxScrollView from '@/components/parallax-scroll-view';
import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import { Image, StyleSheet, TextInput, TouchableOpacity } from 'react-native';

export default function Login() {
  return (
    <ParallaxScrollView
      headerBackgroundColor={{ light: '#A1CEDC', dark: '#1D3D47' }}
      headerImage={
        <Image
          source={require('@/assets/images/login-background.jpg')}
          style={styles.headerBackground}
        />
      }
    >
      {/* Push content below header */}
      <ThemedView style={styles.content}>
        <ThemedView style={styles.titleContainer}>
          <ThemedText type="title">Log In</ThemedText>
        </ThemedView>

        {/* Form */}
        <ThemedView style={styles.form}>
          <TextInput
            placeholder="Email"
            keyboardType="email-address"
            autoCapitalize="none"
            style={styles.input}
          />

          <TextInput
            placeholder="Password"
            secureTextEntry
            style={styles.input}
          />
        </ThemedView>

        {/* Login Button */}
        <TouchableOpacity style={styles.button}>
          <ThemedText type="defaultSemiBold" style={styles.buttonText}>
            Log In
          </ThemedText>
        </TouchableOpacity>

        {/* Footer */}
        <ThemedText style={styles.footerText}>
          Don’t have an account? Sign up
        </ThemedText>
      </ThemedView>
    </ParallaxScrollView>
  );
}

const styles = StyleSheet.create({
  headerBackground: {
    height: 250,
    width: '100%',
    resizeMode: 'cover',
    position: 'absolute',
    top: 0,
    left: 0,
  },

  content: {
    marginTop: 140,
  },

  titleContainer: {
    alignItems: 'center',
    marginBottom: 24,
  },

  form: {
    paddingHorizontal: 24,
    gap: 16,
  },

  input: {
    height: 50,
    borderWidth: 1,
    borderColor: '#ccc',
    borderRadius: 10,
    paddingHorizontal: 16,
    backgroundColor: '#fff',
  },

  button: {
    marginTop: 24,
    marginHorizontal: 24,
    height: 50,
    borderRadius: 10,
    backgroundColor: '#1D3D47',
    alignItems: 'center',
    justifyContent: 'center',
  },

  buttonText: {
    color: '#fff',
  },

  footerText: {
    textAlign: 'center',
    marginTop: 16,
    opacity: 0.7,
  },
});

import { DarkTheme, DefaultTheme, ThemeProvider } from '@react-navigation/native';
import { Stack } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import 'react-native-reanimated';

import { useColorScheme } from '@/hooks/use-color-scheme';
import { AuthProvider } from '@/contexts/AuthContext';
import { ClassListProvider } from '@/contexts/ClassListContext';
import { StudentProvider } from '@/contexts/StudentContext';

import { GluestackUIProvider } from '@/components/ui/gluestack-ui-provider';
import '@/global.css';

export const unstable_settings = {
  anchor: '(tabs)',
};

export default function RootLayout() {
  const colorScheme = useColorScheme();

  return (
    
    <GluestackUIProvider mode="dark">
      <AuthProvider>
      <StudentProvider>
        <ClassListProvider>
          <ThemeProvider value={colorScheme === 'dark' ? DarkTheme : DefaultTheme}>
            <Stack>
              <Stack.Screen name="(tabs)" options={{ headerShown: false }} />
              <Stack.Screen name="modal" options={{ presentation: 'modal', title: 'Modal' }} />
              <Stack.Screen name="login" options={{ title: 'Login' }} />
            </Stack>
            <StatusBar style="auto" />
          </ThemeProvider>
        </ClassListProvider>
      </StudentProvider>
    </AuthProvider>
    </GluestackUIProvider>
  
  );
}

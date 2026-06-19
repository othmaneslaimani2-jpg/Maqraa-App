import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { useFonts, Inter_400Regular, Inter_500Medium, Inter_600SemiBold, Inter_700Bold } from '@expo-google-fonts/inter';
import { NotoSansArabic_400Regular, NotoSansArabic_500Medium, NotoSansArabic_600SemiBold, NotoSansArabic_700Bold } from '@expo-google-fonts/noto-sans-arabic';
import { LibraryDashboard } from './src/screens/LibraryDashboard';
import { BookDetails } from './src/screens/BookDetails';
import { Statistics } from './src/screens/Statistics';
import { BookOpen, BarChart2, Library } from 'lucide-react-native';

const Tab = createBottomTabNavigator();

export default function App() {
  const [fontsLoaded] = useFonts({
    'Inter': Inter_400Regular,
    'Inter-Medium': Inter_500Medium,
    'Inter-SemiBold': Inter_600SemiBold,
    'Inter-Bold': Inter_700Bold,
    'Noto Sans Arabic': NotoSansArabic_400Regular,
    'Noto Sans Arabic-Medium': NotoSansArabic_500Medium,
    'Noto Sans Arabic-SemiBold': NotoSansArabic_600SemiBold,
    'Noto Sans Arabic-Bold': NotoSansArabic_700Bold,
  });

  if (!fontsLoaded) {
    return null;
  }

  return (
    <SafeAreaProvider>
      <NavigationContainer>
        <Tab.Navigator
          screenOptions={{
            headerShown: false,
            tabBarStyle: {
              backgroundColor: 'rgba(254, 249, 242, 0.9)',
              borderTopColor: 'rgba(236, 231, 225, 0.5)',
              height: 80,
              paddingBottom: 24,
            },
            tabBarActiveTintColor: '#1C5D99',
            tabBarInactiveTintColor: '#424750',
          }}
        >
          <Tab.Screen 
            name="Library" 
            component={LibraryDashboard} 
            options={{
              tabBarIcon: ({ color }) => <Library color={color} size={24} />
            }}
          />
          <Tab.Screen 
            name="Reading" 
            component={BookDetails} 
            options={{
              tabBarIcon: ({ color }) => <BookOpen color={color} size={24} />
            }}
          />
          <Tab.Screen 
            name="Stats" 
            component={Statistics} 
            options={{
              tabBarIcon: ({ color }) => <BarChart2 color={color} size={24} />
            }}
          />
        </Tab.Navigator>
      </NavigationContainer>
    </SafeAreaProvider>
  );
}

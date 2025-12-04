import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { StatusBar } from 'expo-status-bar';
import { StyleSheet, Text, View } from 'react-native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { NavigationContainer } from '@react-navigation/native';
import { Ionicons } from '@expo/vector-icons';

import HomeScreen from './screens/HomeScreen';
import DetailScreen from './screens/DetailScreen';
import SearchScreen from './screens/SearchScreen';
import SettingsScreen from './screens/SettingsScreen';

const HomeStack = createNativeStackNavigator();

function HomeStackNavigator() {
    return (
    <HomeStack.Navigator>
      <HomeStack.Screen name="Home" component={HomeScreen} options={{ title: 'Accueil' }} />
      <HomeStack.Screen name="Détails" component={DetailScreen} />
    </HomeStack.Navigator>
 );
}
const Tab = createBottomTabNavigator();

export default function App() {

 return (
    <NavigationContainer>
      <Tab.Navigator
          screenOptions={({ route }) => ({
          headerShown: false,
          tabBarIcon: ({ focused, color, size }) => {
          let iconName;
          if (route.name === 'Accueil') {
              iconName = focused ? 'home' : 'home-outline'; 
          } else if (route.name === 'Recherche') {
          iconName = focused ? 'search' : 'search-outline';
          } else if (route.name === 'Paramètres') {
          iconName = focused ? 'settings' : 'settings-outline';
          }
        return <Ionicons name={iconName} size={size} color={color} />;
      },
        tabBarActiveTintColor: '#007AFF',
        tabBarInactiveTintColor: 'gray',
        tabBarStyle: { backgroundColor: '#fff', height: 60 },
      })}
      >
      <Tab.Screen name="Accueil" component={HomeStackNavigator} options={{ tabBarLabel: '' }} />
      <Tab.Screen name="Recherche" component={SearchScreen} options={{ tabBarLabel: '' }} />
      <Tab.Screen name="Paramètres" component={SettingsScreen} options={{ tabBarLabel: '' }} />
      </Tab.Navigator>
      </NavigationContainer>
 );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    alignItems: 'center',
    justifyContent: 'center',
  },
});

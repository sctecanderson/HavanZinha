import { Tabs } from 'expo-router';
import { Image, StyleSheet } from 'react-native';

const home = require('../../assets/images/menu/home.png');
const home2 = require('../../assets/images/menu/home2.png');

const game = require('../../assets/images/menu/game.png');
const game2 = require('../../assets/images/menu/game2.png');

const center = require('../../assets/images/menu/center.png');

const conquista = require('../../assets/images/menu/conquista.png');
const conquista2 = require('../../assets/images/menu/conquista2.png');

const perfil = require('../../assets/images/menu/perfil.png');
const perfil2 = require('../../assets/images/menu/perfil2.png');

export default function TabLayout() {
  return (
    <Tabs
      screenOptions={{
        headerShown: false,
        tabBarShowLabel: true,

        tabBarActiveTintColor: '#0C3BDD',
        tabBarInactiveTintColor: '#9A9AA5',

        tabBarStyle: styles.tabBar,

        tabBarLabelStyle: styles.label,
      }}
    >
      <Tabs.Screen
        name="index"
        options={{
          title: 'Início',

          tabBarIcon: ({ focused }) => (
            <Image
              source={focused ? home2 : home}
              style={styles.icon}
            />
          ),
        }}
      />

      <Tabs.Screen
        name="jogos"
        options={{
          title: 'Jogos',

          tabBarIcon: ({ focused }) => (
            <Image
              source={focused ? game2 : game}
              style={styles.icon}
            />
          ),
        }}
      />

      <Tabs.Screen
        name="estudos"
        options={{
          title: 'Estudos',

          tabBarIcon: () => (
            <Image
              source={center}
              style={styles.centerIcon}
            />
          ),
        }}
      />

      <Tabs.Screen
        name="conquista"
        options={{
          title: 'Conquista',

          tabBarIcon: ({ focused }) => (
            <Image
              source={focused ? conquista2 : conquista}
              style={styles.icon}
            />
          ),
        }}
      />

      <Tabs.Screen
        name="perfil"
        options={{
          title: 'Perfil',

          tabBarIcon: ({ focused }) => (
            <Image
              source={focused ? perfil2 : perfil}
              style={styles.icon}
            />
          ),
        }}
      />
    </Tabs>
  );
}

const styles = StyleSheet.create({
  tabBar: {
    height: 85,
    paddingTop: 6,
    paddingBottom: 8,
    borderTopWidth: 0,
    elevation: 0,
    shadowOpacity: 0,
    backgroundColor: '#FFFFFF',
  },

  icon: {
    width: 32,
    height: 32,
    resizeMode: 'contain',
  },

  centerIcon: {
    width: 64,
    height: 64,
    resizeMode: 'contain',
    marginBottom: 42,
  },

  label: {
    fontSize: 12,
    fontWeight: '500',
  },
});
import { Image, StyleSheet, View } from 'react-native';

const logo = require('../assets/images/havan-kids.png');

export default function Splash() {
  return (
    <View style={styles.container}>
      <Image source={logo} style={styles.logo} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FFFFFF',
    alignItems: 'center',
    justifyContent: 'center',
  },

  logo: {
    width: 220,
    height: 220,
    resizeMode: 'contain',
  },
});
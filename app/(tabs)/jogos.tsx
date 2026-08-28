import { ScrollView, StyleSheet, Text, View } from 'react-native';

export default function Jogos() {
  return (
    <ScrollView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>Jogos</Text>
        <Text style={styles.subtitle}>
          Divirta-se aprendendo!
        </Text>
      </View>

      <View style={styles.card}>
        <Text style={styles.cardTitle}>Em breve</Text>
        <Text style={styles.cardText}>
          Jogos educativos estarão disponíveis aqui.
        </Text>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FFFFFF',
    paddingHorizontal: 24,
  },

  header: {
    marginTop: 60,
  },

  title: {
    fontSize: 28,
    fontWeight: '700',
    color: '#525252',
  },

  subtitle: {
    fontSize: 15,
    color: '#828383',
    marginTop: 6,
  },

  card: {
    marginTop: 30,
    height: 180,
    borderRadius: 24,
    backgroundColor: '#EEE AFF'.replace(' ', ''),
    alignItems: 'center',
    justifyContent: 'center',
    padding: 20,
  },

  cardTitle: {
    fontSize: 20,
    fontWeight: '700',
    color: '#525252',
  },

  cardText: {
    fontSize: 14,
    color: '#828383',
    textAlign: 'center',
    marginTop: 8,
  },
});
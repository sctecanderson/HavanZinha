import { ScrollView, StyleSheet, Text, View } from 'react-native';

export default function Conquista() {
  return (
    <ScrollView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>Conquista</Text>
        <Text style={styles.subtitle}>
          Veja suas conquistas!
        </Text>
      </View>

      <View style={styles.card}>
        <Text style={styles.cardTitle}>Suas conquistas</Text>

        <Text style={styles.cardText}>
          Continue estudando para desbloquear novas conquistas.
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
    backgroundColor: '#FFF1DE',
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
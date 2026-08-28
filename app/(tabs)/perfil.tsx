import { ScrollView, StyleSheet, Text, View } from 'react-native';

export default function Perfil() {
  return (
    <ScrollView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>Perfil</Text>
        <Text style={styles.subtitle}>
          Gerencie seu perfil
        </Text>
      </View>

      <View style={styles.profileCard}>
        <View style={styles.avatar}>
          <Text style={styles.avatarText}>👤</Text>
        </View>

        <View>
          <Text style={styles.name}>Olá!</Text>
          <Text style={styles.email}>Seu perfil Havan Kids</Text>
        </View>
      </View>

      <View style={styles.option}>
        <Text style={styles.optionText}>Editar perfil</Text>
        <Text style={styles.arrow}>›</Text>
      </View>

      <View style={styles.option}>
        <Text style={styles.optionText}>Configurações</Text>
        <Text style={styles.arrow}>›</Text>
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

  profileCard: {
    marginTop: 30,
    padding: 20,
    borderRadius: 24,
    backgroundColor: '#EEE9FF',
    flexDirection: 'row',
    alignItems: 'center',
  },

  avatar: {
    width: 64,
    height: 64,
    borderRadius: 32,
    backgroundColor: '#FFFFFF',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 16,
  },

  avatarText: {
    fontSize: 30,
  },

  name: {
    fontSize: 18,
    fontWeight: '700',
    color: '#525252',
  },

  email: {
    fontSize: 13,
    color: '#828383',
    marginTop: 4,
  },

  option: {
    height: 60,
    marginTop: 12,
    paddingHorizontal: 18,
    borderRadius: 18,
    backgroundColor: '#F7F7F7',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },

  optionText: {
    fontSize: 15,
    color: '#525252',
  },

  arrow: {
    fontSize: 24,
    color: '#9A9AA5',
  },
});
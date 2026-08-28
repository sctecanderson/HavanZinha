import { Image, ScrollView, Text, View } from 'react-native';
import { styles } from '../../src/styles/home.styles';
import { Category } from '../../components/category';
import { QuizCard } from '../../components/quizCard';
const music = require('../../assets/images/categories/music.png');
const video = require('../../assets/images/categories/video.png');
const story = require('../../assets/images/categories/story.png');


const havanKids = require('../../assets/images/havan-kids.png');
const america = require('../../assets/images/america.png');
const alemanha = require('../../assets/images/alemanha.png');
const espanha = require('../../assets/images/espanha.png');

export default function HomeScreen() {
  return (
    <ScrollView style={styles.container}>
      <View style={styles.header}>
        <View>
          <Text style={styles.logo}>HAVANzinha</Text>
          <Text style={styles.subtitle}>Bem-vindo à Havan Kids</Text>
        </View>

        <Text style={styles.fire}>🔥3</Text>
      </View>

      <View style={styles.search}>
        <Text style={styles.searchText}>⌕  Procurar</Text>
      </View>
      <View style={styles.banner}>
        <Image source={havanKids} style={styles.bannerImage} />

        <View style={styles.bannerContent}>
          <Text style={styles.bannerTitle}>
            Encontre aulas incríveis para seu filho
          </Text>

          <View style={styles.button}>
            <Text style={styles.buttonText}>Encontre agora</Text>
          </View>
        </View>
      </View>

      <Text style={styles.sectionTitle}>Categorias</Text>

      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={styles.categories}
      >
        <Category image={music} title="Music" />
        <Category image={video} title="Video" />
        <Category image={story} title="Story" />
      </ScrollView>

      <Text style={styles.sectionTitle}>Quiz mais recente</Text>

      <View style={styles.quizList}>
        <QuizCard
          image={america}
          title="Quiz de Inglês"
          subtitle="Pratique suas habilidades em Inglês!"
        />

        <QuizCard
          image={alemanha}
          title="Quiz de Alemão"
          subtitle="Pratique suas habilidades em Alemão!"
        />

        <QuizCard
          image={espanha}
          title="Quiz de Espanhol"
          subtitle="Pratique suas habilidades em Espanhol!"
        />
      </View>
    </ScrollView>
  );
}



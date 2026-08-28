import { Image, Text, View } from 'react-native';
import { styles } from '../src/styles/home.styles';

type QuizCardProps = {
  image: any;
  title: string;
  subtitle: string;
};

export function QuizCard({ image, title, subtitle }: QuizCardProps) {
  return (
    <View style={styles.quizCard}>
      <Image source={image} style={styles.quizImage} />

      <View style={styles.quizText}>
        <Text style={styles.quizTitle}>{title}</Text>
        <Text style={styles.quizSubtitle}>{subtitle}</Text>
      </View>

      <Text style={styles.arrow}>›</Text>
    </View>
  );
}
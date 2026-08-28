import { Image, Text, View } from 'react-native';
import { styles } from '../src/styles/home.styles';

type CategoryProps = {
  image: any;
  title: string;
};

export function Category({ image, title }: CategoryProps) {
  return (
    <View style={styles.category}>
      <Image source={image} style={styles.categoryImage} />
      <Text style={styles.categoryTitle}>{title}</Text>
    </View>
  );
}
import { StyleSheet } from 'react-native';
import { colors } from '@/shared/theme/colors';

export const styles = StyleSheet.create({
  container: {
    overflow: 'hidden',
    backgroundColor: colors.imagePlaceholder,
  },
  image: {
    ...StyleSheet.absoluteFill,
  },
  full: {
    ...StyleSheet.absoluteFill,
  },
});

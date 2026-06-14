import { StyleSheet } from 'react-native';
import { colors } from '@/shared/theme/colors';
import { spacing } from '@/shared/theme/spacing';
import { typography } from '@/shared/theme/typography';

export const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },
  content: {
    padding: spacing.xl,
    gap: spacing.lg,
  },
  title: {
    ...typography.detailTitle,
    color: colors.title,
  },
  body: {
    ...typography.detailBody,
    color: colors.textPrimary,
  },
  imageWrapper: {
    alignItems: 'center',
    paddingVertical: spacing.sm,
  },
  actions: {
    paddingTop: spacing.sm,
  },
});

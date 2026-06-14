import { StyleSheet } from 'react-native';
import { colors } from '@/shared/theme/colors';
import { spacing } from '@/shared/theme/spacing';
import { radii } from '@/shared/theme/radii';
import { typography } from '@/shared/theme/typography';

const LABEL_WIDTH = 50;

export const styles = StyleSheet.create({
  wrapper: {
    alignSelf: 'flex-start',
  },
  button: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
    paddingVertical: spacing.md,
    paddingHorizontal: spacing.lg,
    borderRadius: radii.lg,
    borderWidth: 1,
  },
  save: {
    backgroundColor: colors.background,
    borderColor: colors.accent,
  },
  saved: {
    backgroundColor: colors.accent,
    borderColor: colors.accent,
  },
  label: {
    ...typography.button,
    width: LABEL_WIDTH,
    textAlign: 'left',
  },
  saveLabel: {
    color: colors.accent,
  },
  savedLabel: {
    color: colors.onAccent,
  },
});

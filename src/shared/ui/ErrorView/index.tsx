import { Pressable, StyleSheet, Text, View } from 'react-native';
import { colors } from '@/shared/theme/colors';
import { spacing } from '@/shared/theme/spacing';
import { radii } from '@/shared/theme/radii';
import { typography } from '@/shared/theme/typography';
import { MESSAGES } from '@/constants/messages';

const FALLBACK_MESSAGE = MESSAGES.FALLBACK_ERROR;
const RETRY_LABEL = 'Try again';

type Props = {
  message?: string;
  onRetry: () => void;
};

export const ErrorView = ({ message, onRetry }: Props) => (
  <View style={styles.container}>
    <Text style={styles.message}>{message ?? FALLBACK_MESSAGE}</Text>
    <Pressable style={styles.button} onPress={onRetry}>
      <Text style={styles.buttonLabel}>{RETRY_LABEL}</Text>
    </Pressable>
  </View>
);

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: colors.background,
    padding: spacing.xl,
    gap: spacing.lg,
  },
  message: {
    ...typography.body,
    color: colors.error,
    textAlign: 'center',
  },
  button: {
    paddingVertical: spacing.md,
    paddingHorizontal: spacing.xl,
    backgroundColor: colors.accent,
    borderRadius: radii.md,
  },
  buttonLabel: {
    ...typography.button,
    color: colors.onAccent,
  },
});

export const colors = {
  background: '#FFFFFF',
  divider: '#E6E6E6',
  title: '#242424',
  textPrimary: '#242424',
  textSecondary: '#6B6B6B',
  accent: '#1A8917',
  accentTint: '#F2F9F1',
  onAccent: '#FFFFFF',
  error: '#C0392B',
  imagePlaceholder: '#ECECEC',
} as const;

export type AppColor = (typeof colors)[keyof typeof colors];

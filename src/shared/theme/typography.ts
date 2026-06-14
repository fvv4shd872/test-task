import { Platform } from 'react-native';

const serif = Platform.select({ ios: 'Georgia', android: 'serif', default: 'serif' });

export const typography = {
  title: { fontFamily: serif, fontSize: 19, fontWeight: '700', lineHeight: 25 },
  detailTitle: { fontFamily: serif, fontSize: 26, fontWeight: '700', lineHeight: 33 },
  body: { fontSize: 15, fontWeight: '400', lineHeight: 22 },
  detailBody: { fontSize: 17, fontWeight: '400', lineHeight: 26 },
  meta: { fontSize: 13, fontWeight: '600' },
  button: { fontSize: 15, fontWeight: '600' },
  header: { fontSize: 17, fontWeight: '600' },
  headerBack: { fontSize: 16, fontWeight: '400' },
} as const;

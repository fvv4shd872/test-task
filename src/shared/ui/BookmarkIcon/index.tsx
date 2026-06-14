import Svg, { Path } from 'react-native-svg';

const BOOKMARK_PATH = 'M17 3H7c-1.1 0-1.99.9-1.99 2L5 21l7-3 7 3V5c0-1.1-.9-2-2-2z';

type Props = {
  filled: boolean;
  color: string;
  size?: number;
};

export const BookmarkIcon = ({ filled, color, size = 20 }: Props) => (
  <Svg width={size} height={size} viewBox="0 0 24 24">
    <Path
      d={BOOKMARK_PATH}
      fill={filled ? color : 'none'}
      stroke={color}
      strokeWidth={filled ? 0 : 2}
      strokeLinejoin="round"
    />
  </Svg>
);

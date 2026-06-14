import { Animated, Pressable, Text } from 'react-native';
import { BookmarkIcon } from '@/shared/ui/BookmarkIcon';
import { colors } from '@/shared/theme/colors';
import { useFavouriteButton } from '@/features/posts/ui/FavouriteButton/useFavouriteButton';
import { styles } from '@/features/posts/ui/FavouriteButton/styles';

const LABELS = {
  SAVE: 'Save',
  SAVED: 'Saved',
} as const;

const ICON_SIZE = 18;

type Props = {
  isFavourite: boolean;
  onPress: () => void;
};

export const FavouriteButton = ({ isFavourite, onPress }: Props) => {
  const { animatedStyle, handlePress } = useFavouriteButton(onPress);

  const buttonStyle = isFavourite
    ? [styles.button, styles.saved]
    : [styles.button, styles.save];
  const labelStyle = isFavourite
    ? [styles.label, styles.savedLabel]
    : [styles.label, styles.saveLabel];
  const label = isFavourite ? LABELS.SAVED : LABELS.SAVE;
  const iconColor = isFavourite ? colors.onAccent : colors.accent;

  return (
    <Animated.View style={[styles.wrapper, animatedStyle]}>
      <Pressable testID="favourite-button" style={buttonStyle} onPress={handlePress}>
        <BookmarkIcon filled={isFavourite} color={iconColor} size={ICON_SIZE} />
        <Text style={labelStyle} numberOfLines={1}>
        {label}
      </Text>
      </Pressable>
    </Animated.View>
  );
};

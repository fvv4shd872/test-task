import { memo } from 'react';
import { Pressable, Text, View } from 'react-native';
import { ProgressiveImage } from '@/shared/ui/ProgressiveImage';
import { BookmarkIcon } from '@/shared/ui/BookmarkIcon';
import { IMAGE_SIZE } from '@/constants/config';
import { colors } from '@/shared/theme/colors';
import { radii } from '@/shared/theme/radii';
import type { EnrichedPost } from '@/types/post';
import { styles } from '@/features/posts/ui/PostCard/styles';

const SAVED_LABEL = 'Saved';
const META_ICON_SIZE = 14;

type Props = {
  post: EnrichedPost;
  isFavourite: boolean;
  onPress: () => void;
};

const PostCardComponent = ({ post, isFavourite, onPress }: Props) => {
  const rowStyle = isFavourite ? [styles.row, styles.favouriteRow] : styles.row;

  return (
    <Pressable testID="post-card" style={rowStyle} onPress={onPress}>
      <View style={styles.texts}>
        <Text style={styles.title} numberOfLines={2}>
          {post.title}
        </Text>
        <Text style={styles.body} numberOfLines={5}>
          {post.body}
        </Text>
        {isFavourite ? (
          <View style={styles.meta}>
            <BookmarkIcon filled color={colors.accent} size={META_ICON_SIZE} />
            <Text style={styles.metaLabel}>{SAVED_LABEL}</Text>
          </View>
        ) : null}
      </View>
      <View style={styles.thumb}>
        <ProgressiveImage
          thumbUrl={post.imageThumbUrl}
          size={IMAGE_SIZE.THUMB}
          borderRadius={radii.sm}
        />
      </View>
    </Pressable>
  );
};

export const PostCard = memo(PostCardComponent);

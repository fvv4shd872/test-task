import { ScrollView, Text, View } from 'react-native';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import { ROUTES } from '@/navigation/routes';
import type { RootStackParamList } from '@/navigation/routes';
import { ProgressiveImage } from '@/shared/ui/ProgressiveImage';
import { FavouriteButton } from '@/features/posts/ui/FavouriteButton';
import { EmptyView } from '@/shared/ui/EmptyView';
import { IMAGE_SIZE } from '@/constants/config';
import { radii } from '@/shared/theme/radii';
import { useDetailsScreen } from '@/features/posts/ui/DetailsScreen/useDetailsScreen';
import { styles } from '@/features/posts/ui/DetailsScreen/styles';

type Props = NativeStackScreenProps<RootStackParamList, typeof ROUTES.DETAILS>;

export const DetailsScreen = ({ route }: Props) => {
  const { postId } = route.params;
  const { post, isFavourite, onToggleFavourite } = useDetailsScreen(postId);

  if (!post) {
    return <EmptyView />;
  }

  return (
    <View style={styles.container}>
      <ScrollView contentContainerStyle={styles.content}>
        <Text style={styles.title}>{post.title}</Text>
        <Text style={styles.body}>{post.body}</Text>
        <View style={styles.imageWrapper}>
          <ProgressiveImage
            thumbUrl={post.imageThumbUrl}
            fullUrl={post.imageFullUrl}
            size={IMAGE_SIZE.FULL}
            borderRadius={radii.md}
          />
        </View>
        <View style={styles.actions}>
          <FavouriteButton
            isFavourite={isFavourite}
            onPress={onToggleFavourite}
          />
        </View>
      </ScrollView>
    </View>
  );
};

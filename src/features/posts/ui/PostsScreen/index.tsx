import { FlatList, View } from 'react-native';
import type { ListRenderItem } from 'react-native';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import { ROUTES } from '@/navigation/routes';
import type { RootStackParamList } from '@/navigation/routes';
import { PostCard } from '@/features/posts/ui/PostCard';
import { Spinner } from '@/shared/ui/Spinner';
import { ErrorView } from '@/shared/ui/ErrorView';
import { EmptyView } from '@/shared/ui/EmptyView';
import { usePostsScreen } from '@/features/posts/ui/PostsScreen/usePostsScreen';
import { styles } from '@/features/posts/ui/PostsScreen/styles';
import type { EnrichedPost } from '@/types/post';

type Props = NativeStackScreenProps<RootStackParamList, typeof ROUTES.POSTS>;

const keyExtractor = (item: EnrichedPost) => String(item.id);

export const PostsScreen = ({ navigation }: Props) => {
  const {
    posts,
    favouriteSet,
    isInitialLoading,
    isError,
    error,
    onEndReached,
    onRetry,
  } = usePostsScreen();

  if (isInitialLoading) {
    return <Spinner />;
  }

  if (isError) {
    return <ErrorView message={error} onRetry={onRetry} />;
  }

  const renderItem: ListRenderItem<EnrichedPost> = ({ item }) => (
    <PostCard
      post={item}
      isFavourite={favouriteSet.has(item.id)}
      onPress={() => navigation.navigate(ROUTES.DETAILS, { postId: item.id })}
    />
  );

  return (
    <View style={styles.container}>
      <FlatList
        data={posts}
        keyExtractor={keyExtractor}
        renderItem={renderItem}
        contentContainerStyle={styles.content}
        onEndReached={onEndReached}
        onEndReachedThreshold={0.5}
        ListEmptyComponent={EmptyView}
      />
    </View>
  );
};

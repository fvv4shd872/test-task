import { fireEvent, render } from '@testing-library/react-native';
import { PostCard } from '@/features/posts/ui/PostCard';
import type { EnrichedPost } from '@/types/post';

const post: EnrichedPost = {
  userId: 1,
  id: 1,
  title: 'Hello title',
  body: 'Some body text',
  imageThumbUrl: 'https://picsum.photos/seed/abc/32/32',
  imageFullUrl: 'https://picsum.photos/seed/abc/300/300',
};

describe('PostCard', () => {
  it('renders the title and body', async () => {
    const { getByText } = await render(
      <PostCard post={post} isFavourite={false} onPress={jest.fn()} />,
    );

    expect(getByText('Hello title')).toBeTruthy();
    expect(getByText('Some body text')).toBeTruthy();
  });

  it('calls onPress when the card is tapped', async () => {
    const onPress = jest.fn();
    const { getByTestId } = await render(
      <PostCard post={post} isFavourite={false} onPress={onPress} />,
    );

    fireEvent.press(getByTestId('post-card'));

    expect(onPress).toHaveBeenCalledTimes(1);
  });
});

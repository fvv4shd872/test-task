import { fireEvent, render } from '@testing-library/react-native';
import { FavouriteButton } from '@/features/posts/ui/FavouriteButton';

describe('FavouriteButton', () => {
  it('shows the Save label when the post is not a favourite', async () => {
    const { getByText } = await render(
      <FavouriteButton isFavourite={false} onPress={jest.fn()} />,
    );

    expect(getByText('Save')).toBeTruthy();
  });

  it('shows the Saved label when the post is a favourite', async () => {
    const { getByText } = await render(
      <FavouriteButton isFavourite onPress={jest.fn()} />,
    );

    expect(getByText('Saved')).toBeTruthy();
  });

  it('calls onPress when pressed', async () => {
    const onPress = jest.fn();
    const { getByTestId } = await render(
      <FavouriteButton isFavourite={false} onPress={onPress} />,
    );

    fireEvent.press(getByTestId('favourite-button'));

    expect(onPress).toHaveBeenCalledTimes(1);
  });
});

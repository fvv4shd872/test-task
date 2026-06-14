import { orderPostIds } from '@/features/posts/model/sort';

describe('orderPostIds', () => {
  it('keeps the API order when there are no favourites', () => {
    expect(orderPostIds([1, 2, 3], [])).toEqual([1, 2, 3]);
  });

  it('moves favourites to the top, most recently favourited first', () => {
    expect(orderPostIds([1, 2, 3, 4], [3, 1])).toEqual([3, 1, 2, 4]);
  });

  it('ignores favourite ids that are not part of the list', () => {
    expect(orderPostIds([1, 2], [9, 2])).toEqual([2, 1]);
  });
});

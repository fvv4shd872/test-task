jest.mock('react-native-mmkv', () => {
  const createMMKV = () => {
    const store = new Map<string, string>();

    return {
      set: (key: string, value: string) => {
        store.set(key, String(value));
      },
      getString: (key: string) => store.get(key),
      getBoolean: (key: string) => store.get(key) === 'true',
      remove: (key: string) => store.delete(key),
      clearAll: () => {
        store.clear();
      },
    };
  };

  return { createMMKV };
});

jest.mock('@d11/react-native-fast-image', () => {
  const React = require('react');
  const { Image } = require('react-native');

  const FastImage = (props: Record<string, unknown>) =>
    React.createElement(Image, props);

  FastImage.priority = { low: 'low', normal: 'normal', high: 'high' };
  FastImage.cacheControl = { immutable: 'immutable', web: 'web', cacheOnly: 'cacheOnly' };
  FastImage.resizeMode = {
    contain: 'contain',
    cover: 'cover',
    stretch: 'stretch',
    center: 'center',
  };

  return { __esModule: true, default: FastImage };
});

jest.mock('react-native-svg', () => {
  const React = require('react');
  const { View } = require('react-native');

  const Svg = (props: Record<string, unknown>) =>
    React.createElement(View, props);
  const Path = (props: Record<string, unknown>) =>
    React.createElement(View, props);

  return { __esModule: true, default: Svg, Svg, Path };
});

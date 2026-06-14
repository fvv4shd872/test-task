import { useCallback, useMemo, useRef } from 'react';
import { Animated } from 'react-native';

const FADE_DURATION = 250;

export const useProgressiveImage = () => {
  const opacity = useRef(new Animated.Value(0)).current;

  const onFullLoad = useCallback(() => {
    Animated.timing(opacity, {
      toValue: 1,
      duration: FADE_DURATION,
      useNativeDriver: true,
    }).start();
  }, [opacity]);

  const fadeStyle = useMemo(() => ({ opacity }), [opacity]);

  return { fadeStyle, onFullLoad };
};

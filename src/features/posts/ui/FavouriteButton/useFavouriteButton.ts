import { useCallback, useMemo, useRef } from 'react';
import { Animated, Easing } from 'react-native';

const PRESS_SCALE = 0.97;
const PRESS_IN_DURATION = 70;
const PRESS_OUT_DURATION = 120;

export const useFavouriteButton = (onPress: () => void) => {
  const scale = useRef(new Animated.Value(1)).current;

  const handlePress = useCallback(() => {
    scale.stopAnimation();
    Animated.sequence([
      Animated.timing(scale, {
        toValue: PRESS_SCALE,
        duration: PRESS_IN_DURATION,
        easing: Easing.out(Easing.quad),
        useNativeDriver: true,
      }),
      Animated.timing(scale, {
        toValue: 1,
        duration: PRESS_OUT_DURATION,
        easing: Easing.out(Easing.quad),
        useNativeDriver: true,
      }),
    ]).start();
    onPress();
  }, [onPress, scale]);

  const animatedStyle = useMemo(() => ({ transform: [{ scale }] }), [scale]);

  return { animatedStyle, handlePress };
};

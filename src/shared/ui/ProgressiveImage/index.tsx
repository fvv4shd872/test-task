import { Animated, View } from 'react-native';
import FastImage from '@d11/react-native-fast-image';
import { useProgressiveImage } from '@/shared/ui/ProgressiveImage/useProgressiveImage';
import { styles } from '@/shared/ui/ProgressiveImage/styles';

type Props = {
  thumbUrl: string;
  fullUrl?: string;
  size: number;
  borderRadius?: number;
};

export const ProgressiveImage = ({
  thumbUrl,
  fullUrl,
  size,
  borderRadius = 0,
}: Props) => {
  const { fadeStyle, onFullLoad } = useProgressiveImage();
  const dimensionStyle = { width: size, height: size, borderRadius };

  return (
    <View style={[styles.container, dimensionStyle]}>
      <FastImage
        style={styles.image}
        resizeMode={FastImage.resizeMode.cover}
        source={{
          uri: thumbUrl,
          priority: FastImage.priority.normal,
          cache: FastImage.cacheControl.immutable,
        }}
      />
      {fullUrl ? (
        <Animated.View style={[styles.full, fadeStyle]}>
          <FastImage
            style={styles.image}
            resizeMode={FastImage.resizeMode.cover}
            onLoad={onFullLoad}
            source={{
              uri: fullUrl,
              priority: FastImage.priority.high,
              cache: FastImage.cacheControl.immutable,
            }}
          />
        </Animated.View>
      ) : null}
    </View>
  );
};

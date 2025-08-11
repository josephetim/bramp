import { ImageSourcePropType } from 'react-native';

const generatedImages: Record<string, ImageSourcePropType> = {
  australia: require('./australia.png'),
  brampSplash: require('./bramp-splash.png'),
  cardano: require('./cardano.webp'),
  reactLogo@2x: require('./react-logo@2x.png'),
  reactLogo@3x: require('./react-logo@3x.png'),
  switzerland: require('./switzerland.png'),
};

export default generatedImages;

import React, { useEffect } from 'react';
import { View, Text, StyleSheet, Dimensions } from 'react-native';
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withTiming,
  withDelay,
  withSequence,
  Easing,
  runOnJS,
} from 'react-native-reanimated';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';

const { width, height } = Dimensions.get('window');

interface Props {
  onFinish: () => void;
}

export default function SplashAnimation({ onFinish }: Props) {
  // Icon animations
  const iconScale = useSharedValue(0);
  const iconOpacity = useSharedValue(0);

  // Title animations
  const titleOpacity = useSharedValue(0);
  const titleY = useSharedValue(24);

  // Subtitle animations
  const subtitleOpacity = useSharedValue(0);
  const subtitleY = useSharedValue(16);

  // Shimmer/glow
  const glowOpacity = useSharedValue(0);

  // Overall container fade out
  const containerOpacity = useSharedValue(1);

  const iconStyle = useAnimatedStyle(() => ({
    transform: [{ scale: iconScale.value }],
    opacity: iconOpacity.value,
  }));

  const titleStyle = useAnimatedStyle(() => ({
    opacity: titleOpacity.value,
    transform: [{ translateY: titleY.value }],
  }));

  const subtitleStyle = useAnimatedStyle(() => ({
    opacity: subtitleOpacity.value,
    transform: [{ translateY: subtitleY.value }],
  }));

  const glowStyle = useAnimatedStyle(() => ({
    opacity: glowOpacity.value,
  }));

  const containerStyle = useAnimatedStyle(() => ({
    opacity: containerOpacity.value,
  }));

  useEffect(() => {
    const easeOut = Easing.out(Easing.back(1.2));
    const easeIn = Easing.in(Easing.ease);

    // 1) Icon pops in
    iconScale.value = withTiming(1, { duration: 550, easing: easeOut });
    iconOpacity.value = withTiming(1, { duration: 400 });

    // 2) Glow pulse
    glowOpacity.value = withDelay(
      300,
      withSequence(
        withTiming(0.6, { duration: 600 }),
        withTiming(0.2, { duration: 600 }),
        withTiming(0.5, { duration: 500 }),
      )
    );

    // 3) Title slides up
    titleOpacity.value = withDelay(400, withTiming(1, { duration: 500 }));
    titleY.value = withDelay(400, withTiming(0, { duration: 500, easing: easeOut }));

    // 4) Subtitle follows
    subtitleOpacity.value = withDelay(650, withTiming(1, { duration: 500 }));
    subtitleY.value = withDelay(650, withTiming(0, { duration: 500, easing: easeOut }));

    // 5) Fade out entire splash after 2.4s
    containerOpacity.value = withDelay(
      2400,
      withTiming(0, { duration: 500, easing: easeIn }, (finished) => {
        if (finished) runOnJS(onFinish)();
      })
    );
  }, []);

  return (
    <Animated.View style={[styles.container, containerStyle]}>
      <LinearGradient
        colors={['#1A0A30', '#0F0A14', '#0A0614']}
        style={StyleSheet.absoluteFill}
        start={{ x: 0.3, y: 0 }}
        end={{ x: 0.7, y: 1 }}
      />

      {/* Decorative background circles */}
      <View style={[styles.bgCircle, styles.bgCircleLarge]} />
      <View style={[styles.bgCircle, styles.bgCircleSmall]} />

      {/* Central content */}
      <View style={styles.content}>
        {/* Glow ring behind icon */}
        <Animated.View style={[styles.glow, glowStyle]} />

        {/* Icon */}
        <Animated.View style={[styles.iconWrap, iconStyle]}>
          <LinearGradient
            colors={['#D4A843', '#C4883A']}
            style={styles.iconGradient}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 1 }}
          >
            <Ionicons name="mail" size={42} color="#0F0A14" />
          </LinearGradient>
        </Animated.View>

        {/* App name */}
        <Animated.Text style={[styles.appName, titleStyle]}>
          Manitation
        </Animated.Text>

        {/* Tagline */}
        <Animated.Text style={[styles.tagline, subtitleStyle]}>
          Gözəl dəvətnamələr yaradın
        </Animated.Text>

        {/* Decorative line */}
        <Animated.View style={[styles.dividerRow, subtitleStyle]}>
          <View style={styles.dividerLine} />
          <Ionicons name="diamond" size={8} color="#D4A843" />
          <View style={styles.dividerLine} />
        </Animated.View>
      </View>
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  container: {
    ...StyleSheet.absoluteFillObject,
    alignItems: 'center',
    justifyContent: 'center',
    zIndex: 999,
  },
  bgCircle: {
    position: 'absolute',
    borderRadius: 9999,
    backgroundColor: '#D4A843',
  },
  bgCircleLarge: {
    width: width * 1.4,
    height: width * 1.4,
    top: -width * 0.6,
    left: -width * 0.2,
    opacity: 0.04,
  },
  bgCircleSmall: {
    width: width * 0.9,
    height: width * 0.9,
    bottom: -width * 0.4,
    right: -width * 0.2,
    opacity: 0.03,
  },
  content: {
    alignItems: 'center',
    gap: 16,
  },
  glow: {
    position: 'absolute',
    width: 160,
    height: 160,
    borderRadius: 80,
    backgroundColor: '#D4A843',
    top: -30,
  },
  iconWrap: {
    shadowColor: '#D4A843',
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.5,
    shadowRadius: 20,
    elevation: 16,
  },
  iconGradient: {
    width: 100,
    height: 100,
    borderRadius: 28,
    alignItems: 'center',
    justifyContent: 'center',
  },
  appName: {
    fontSize: 42,
    fontFamily: 'Inter_700Bold',
    color: '#FDF6E3',
    letterSpacing: -1.5,
    marginTop: 4,
  },
  tagline: {
    fontSize: 15,
    fontFamily: 'Inter_400Regular',
    color: '#C9B87A',
    letterSpacing: 0.3,
  },
  dividerRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    marginTop: 4,
  },
  dividerLine: {
    width: 48,
    height: 1,
    backgroundColor: '#D4A84355',
  },
});

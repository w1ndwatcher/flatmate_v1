import { useEffect } from 'react';
import { StyleSheet, View } from 'react-native';
import Animated, {
  Easing,
  useAnimatedStyle,
  useSharedValue,
  withRepeat,
  withTiming,
} from 'react-native-reanimated';
import Svg, { Circle, Ellipse, G, Path, Rect } from 'react-native-svg';

import { Colors } from '@/constants/theme';

const VIEW_BOX = '0 0 360 260';
const LINE = { stroke: Colors.text, strokeWidth: 2.5, strokeLinejoin: 'round' } as const;

/** Our own artwork: two people and a pet outside a home, with a heart drifting above. */
export function WelcomeIllustration({ height }: { height: number }) {
  const lift = useSharedValue(0);

  // Reanimated leaves this still when the phone's reduce-motion setting is on.
  useEffect(() => {
    lift.value = withRepeat(
      withTiming(1, { duration: 1600, easing: Easing.inOut(Easing.quad) }),
      -1,
      true,
    );
  }, [lift]);

  const float = useAnimatedStyle(() => ({ transform: [{ translateY: -6 * lift.value }] }));

  return (
    <View
      accessible
      accessibilityRole="image"
      accessibilityLabel="Two people and a cat outside their home"
      style={{ height }}>
      <Svg width="100%" height="100%" viewBox={VIEW_BOX}>
        <Circle cx={180} cy={128} r={118} fill={Colors.surface} />
        <Path d="M8 229H352" {...LINE} strokeLinecap="round" />

        {/* House */}
        <Rect x={222} y={54} width={18} height={40} fill={Colors.secondary} {...LINE} />
        <Rect x={112} y={104} width={136} height={125} fill={Colors.background} {...LINE} />
        <Path d="M96 110L180 40L264 110Z" fill={Colors.primary} {...LINE} />
        <Circle cx={180} cy={84} r={12} fill={Colors.surface} {...LINE} />
        {[124, 204].map((x) => (
          <G key={x}>
            <Rect x={x} y={126} width={32} height={32} rx={4} fill={Colors.secondary} {...LINE} />
            <Path d={`M${x + 16} 126V158M${x} 142H${x + 32}`} {...LINE} />
          </G>
        ))}
        <Path d="M162 229V184a18 18 0 0 1 36 0V229Z" fill={Colors.secondary} {...LINE} />
        <Circle cx={190} cy={204} r={2.5} fill={Colors.text} />

        {/* Plant */}
        <Path d="M34 208C10 200 12 178 16 170C34 176 40 192 34 208Z" fill={Colors.secondary} {...LINE} />
        <Path d="M34 208C56 198 58 176 54 166C36 174 30 192 34 208Z" fill={Colors.secondary} {...LINE} />
        <Path d="M34 208C24 184 30 164 36 156C46 170 46 190 34 208Z" fill={Colors.secondary} {...LINE} />
        <Path d="M20 206H48L44 229H24Z" fill={Colors.primary} {...LINE} />

        {/* Person waving */}
        <Path d="M80 210V229M98 210V229" {...LINE} strokeWidth={5} strokeLinecap="round" />
        <Path d="M73 188L60 166" {...LINE} strokeWidth={5} strokeLinecap="round" />
        <Path d="M70 212V190a19 19 0 0 1 38 0V212Z" fill={Colors.primary} {...LINE} />
        <Circle cx={89} cy={152} r={17} fill={Colors.surface} {...LINE} />
        <Path d="M72 150C72 128 106 128 106 150C96 148 88 144 85 139C82 146 78 149 72 150Z" fill={Colors.text} />
        <Circle cx={84} cy={154} r={2} fill={Colors.text} />
        <Circle cx={96} cy={154} r={2} fill={Colors.text} />
        <Path d="M84 161Q90 166 96 161" fill="none" {...LINE} strokeWidth={2} />

        {/* Person with a bun */}
        <Path d="M262 210V229M280 210V229" {...LINE} strokeWidth={5} strokeLinecap="round" />
        <Path d="M252 212V188a19 19 0 0 1 38 0V212Z" fill={Colors.secondary} {...LINE} />
        <Circle cx={285} cy={132} r={9} fill={Colors.text} />
        <Circle cx={271} cy={150} r={17} fill={Colors.surface} {...LINE} />
        <Path d="M254 150C252 126 290 126 288 148C276 146 268 141 265 137C262 144 259 148 254 150Z" fill={Colors.text} />
        <Circle cx={265} cy={152} r={2} fill={Colors.text} />
        <Circle cx={277} cy={152} r={2} fill={Colors.text} />
        <Path d="M265 159Q271 164 277 159" fill="none" {...LINE} strokeWidth={2} />

        {/* Cat */}
        <Path d="M335 224C352 222 352 204 344 198" fill="none" {...LINE} strokeWidth={5} strokeLinecap="round" />
        <Ellipse cx={322} cy={214} rx={15} ry={15} fill={Colors.background} {...LINE} />
        <Path d="M308 190L307 172L317 181H325L335 172L334 190Z" fill={Colors.background} {...LINE} />
        <Circle cx={321} cy={191} r={13} fill={Colors.background} {...LINE} />
        <Circle cx={316} cy={190} r={1.8} fill={Colors.text} />
        <Circle cx={326} cy={190} r={1.8} fill={Colors.text} />
        <Path d="M318 196Q321 199 324 196" fill="none" {...LINE} strokeWidth={1.5} />
      </Svg>

      <Animated.View style={[StyleSheet.absoluteFill, float]}>
        <Svg width="100%" height="100%" viewBox={VIEW_BOX}>
          <Path
            d="M296 92C274 78 270 62 280 55C287 50 294 54 296 61C298 54 305 50 312 55C322 62 318 78 296 92Z"
            fill={Colors.primary}
            {...LINE}
          />
        </Svg>
      </Animated.View>
    </View>
  );
}

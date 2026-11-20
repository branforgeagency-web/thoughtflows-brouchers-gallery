// App.js
import React, { useEffect, useMemo, useRef, useState } from "react";
import {
  Animated,
  Easing,
  PanResponder,
  Platform,
  Pressable,
  SafeAreaView,
  StatusBar,
  StyleSheet,
  Text,
  useWindowDimensions,
  View,
} from "react-native";

const BACKGROUND = "#000000";

const STEPS = [
  {
    label: "Bank account",
    icon: "bank",
    color: "#E4D5D0",
  },
  {
    label: "Ownership",
    icon: "ownership",
    color: "#79A9D7",
  },
  {
    label: "Source of Funds",
    icon: "funds",
    color: "#DBAC7A",
  },
  {
    label: "Identity verification",
    icon: "scanner",
    color: "#9659DE",
  },
  {
    label: "Representatives",
    icon: "people",
    color: "#83BDDA",
  },
  {
    label: "UBO",
    icon: "people",
    color: "#A9D78D",
  },
  {
    label: "AML Screening",
    icon: "loading",
    color: "#E5D7D3",
  },
];

const INPUT_RANGE = STEPS.map((_, index) => index);

const SCALE_BY_DISTANCE = [1, 0.91, 0.83, 0.75, 0.69, 0.64, 0.6];
const OPACITY_BY_DISTANCE = [1, 0.96, 0.84, 0.4, 0.22, 0.13, 0.08];

const clamp = (value, min, max) => Math.min(max, Math.max(min, value));

function distanceValue(array, distance) {
  return array[Math.min(distance, array.length - 1)];
}

/* -------------------------------------------------------------------------- */
/*                                   ICONS                                    */
/* -------------------------------------------------------------------------- */

function BankGlyph({ size }) {
  const white = "#FFFFFF";

  return (
    <View
      collapsable={false}
      style={{
        width: size,
        height: size,
        alignItems: "center",
        justifyContent: "center",
      }}
    >
      <View
        style={{
          position: "absolute",
          top: size * 0.205,
          width: 0,
          height: 0,
          borderLeftWidth: size * 0.205,
          borderRightWidth: size * 0.205,
          borderBottomWidth: size * 0.15,
          borderLeftColor: "transparent",
          borderRightColor: "transparent",
          borderBottomColor: white,
        }}
      />

      <View
        style={{
          position: "absolute",
          top: size * 0.38,
          width: size * 0.47,
          height: size * 0.06,
          borderRadius: size,
          backgroundColor: white,
        }}
      />

      {[0.33, 0.44, 0.55, 0.66].map((x, index) => (
        <View
          key={index}
          style={{
            position: "absolute",
            left: size * x,
            top: size * 0.43,
            width: size * 0.055,
            height: size * 0.27,
            borderRadius: size * 0.025,
            backgroundColor: white,
          }}
        />
      ))}

      <View
        style={{
          position: "absolute",
          top: size * 0.7,
          width: size * 0.51,
          height: size * 0.065,
          borderRadius: size,
          backgroundColor: white,
        }}
      />

      <View
        style={{
          position: "absolute",
          top: size * 0.78,
          width: size * 0.59,
          height: size * 0.055,
          borderRadius: size,
          backgroundColor: white,
        }}
      />
    </View>
  );
}

function OwnershipGlyph({ size }) {
  const white = "#FFFFFF";

  return (
    <View
      collapsable={false}
      style={{
        width: size,
        height: size,
        alignItems: "center",
        justifyContent: "center",
      }}
    >
      <View
        style={{
          position: "absolute",
          top: size * 0.24,
          width: 0,
          height: 0,
          borderLeftWidth: size * 0.22,
          borderRightWidth: size * 0.22,
          borderBottomWidth: size * 0.19,
          borderLeftColor: "transparent",
          borderRightColor: "transparent",
          borderBottomColor: white,
        }}
      />

      <View
        style={{
          position: "absolute",
          top: size * 0.39,
          width: size * 0.43,
          height: size * 0.34,
          borderBottomLeftRadius: size * 0.08,
          borderBottomRightRadius: size * 0.08,
          backgroundColor: white,
        }}
      />

      <View
        style={{
          position: "absolute",
          top: size * 0.445,
          width: size * 0.12,
          height: size * 0.12,
          borderRadius: size,
          backgroundColor: "#79A9D7",
        }}
      />

      <View
        style={{
          position: "absolute",
          top: size * 0.545,
          width: size * 0.23,
          height: size * 0.14,
          borderTopLeftRadius: size,
          borderTopRightRadius: size,
          backgroundColor: "#79A9D7",
        }}
      />
    </View>
  );
}

function FundsGlyph({ size }) {
  const white = "#FFFFFF";

  return (
    <View
      collapsable={false}
      style={{
        width: size,
        height: size,
        alignItems: "center",
        justifyContent: "center",
      }}
    >
      <View
        style={{
          position: "absolute",
          left: size * 0.3,
          top: size * 0.22,
          width: size * 0.15,
          height: size * 0.15,
          borderRadius: size,
          backgroundColor: white,
        }}
      />

      <View
        style={{
          position: "absolute",
          left: size * 0.47,
          top: size * 0.28,
          width: size * 0.13,
          height: size * 0.13,
          borderRadius: size,
          backgroundColor: white,
        }}
      />

      <View
        style={{
          position: "absolute",
          left: size * 0.24,
          top: size * 0.52,
          width: size * 0.34,
          height: size * 0.11,
          borderRadius: size,
          backgroundColor: white,
          transform: [{ rotate: "8deg" }],
        }}
      />

      <View
        style={{
          position: "absolute",
          left: size * 0.46,
          top: size * 0.46,
          width: size * 0.28,
          height: size * 0.105,
          borderRadius: size,
          backgroundColor: white,
          transform: [{ rotate: "-18deg" }],
        }}
      />

      <View
        style={{
          position: "absolute",
          left: size * 0.23,
          top: size * 0.61,
          width: size * 0.43,
          height: size * 0.11,
          borderRadius: size,
          backgroundColor: white,
          transform: [{ rotate: "6deg" }],
        }}
      />

      <View
        style={{
          position: "absolute",
          left: size * 0.2,
          top: size * 0.64,
          width: size * 0.12,
          height: size * 0.18,
          borderRadius: size * 0.035,
          backgroundColor: white,
          transform: [{ rotate: "7deg" }],
        }}
      />
    </View>
  );
}

function ScannerGlyph({ size }) {
  const white = "#FFFFFF";
  const thickness = Math.max(1.5, size * 0.035);
  const arm = size * 0.18;

  return (
    <View
      collapsable={false}
      style={{
        width: size,
        height: size,
      }}
    >
      <View
        style={{
          position: "absolute",
          left: size * 0.22,
          top: size * 0.26,
          width: arm,
          height: thickness,
          borderRadius: thickness,
          backgroundColor: white,
        }}
      />
      <View
        style={{
          position: "absolute",
          left: size * 0.22,
          top: size * 0.26,
          width: thickness,
          height: arm,
          borderRadius: thickness,
          backgroundColor: white,
        }}
      />

      <View
        style={{
          position: "absolute",
          right: size * 0.22,
          top: size * 0.26,
          width: arm,
          height: thickness,
          borderRadius: thickness,
          backgroundColor: white,
        }}
      />
      <View
        style={{
          position: "absolute",
          right: size * 0.22,
          top: size * 0.26,
          width: thickness,
          height: arm,
          borderRadius: thickness,
          backgroundColor: white,
        }}
      />

      <View
        style={{
          position: "absolute",
          left: size * 0.22,
          bottom: size * 0.26,
          width: arm,
          height: thickness,
          borderRadius: thickness,
          backgroundColor: white,
        }}
      />
      <View
        style={{
          position: "absolute",
          left: size * 0.22,
          bottom: size * 0.26,
          width: thickness,
          height: arm,
          borderRadius: thickness,
          backgroundColor: white,
        }}
      />

      <View
        style={{
          position: "absolute",
          right: size * 0.22,
          bottom: size * 0.26,
          width: arm,
          height: thickness,
          borderRadius: thickness,
          backgroundColor: white,
        }}
      />
      <View
        style={{
          position: "absolute",
          right: size * 0.22,
          bottom: size * 0.26,
          width: thickness,
          height: arm,
          borderRadius: thickness,
          backgroundColor: white,
        }}
      />

      <View
        style={{
          position: "absolute",
          left: size * 0.34,
          top: size * 0.485,
          width: size * 0.32,
          height: thickness,
          borderRadius: thickness,
          backgroundColor: white,
        }}
      />
    </View>
  );
}

function PeopleGlyph({ size }) {
  const white = "#FFFFFF";

  return (
    <View
      collapsable={false}
      style={{
        width: size,
        height: size,
      }}
    >
      <View
        style={{
          position: "absolute",
          left: size * 0.425,
          top: size * 0.21,
          width: size * 0.17,
          height: size * 0.17,
          borderRadius: size,
          backgroundColor: white,
        }}
      />

      <View
        style={{
          position: "absolute",
          left: size * 0.34,
          top: size * 0.42,
          width: size * 0.34,
          height: size * 0.28,
          borderTopLeftRadius: size,
          borderTopRightRadius: size,
          borderBottomLeftRadius: size * 0.08,
          borderBottomRightRadius: size * 0.08,
          backgroundColor: white,
        }}
      />

      <View
        style={{
          position: "absolute",
          left: size * 0.18,
          top: size * 0.29,
          width: size * 0.13,
          height: size * 0.13,
          borderRadius: size,
          backgroundColor: white,
        }}
      />

      <View
        style={{
          position: "absolute",
          left: size * 0.105,
          top: size * 0.48,
          width: size * 0.24,
          height: size * 0.22,
          borderTopLeftRadius: size,
          borderTopRightRadius: size,
          backgroundColor: white,
        }}
      />

      <View
        style={{
          position: "absolute",
          right: size * 0.18,
          top: size * 0.29,
          width: size * 0.13,
          height: size * 0.13,
          borderRadius: size,
          backgroundColor: white,
        }}
      />

      <View
        style={{
          position: "absolute",
          right: size * 0.105,
          top: size * 0.48,
          width: size * 0.24,
          height: size * 0.22,
          borderTopLeftRadius: size,
          borderTopRightRadius: size,
          backgroundColor: white,
        }}
      />
    </View>
  );
}

function LoadingGlyph({ size, rotation }) {
  return (
    <View
      collapsable={false}
      style={{
        width: size,
        height: size,
        alignItems: "center",
        justifyContent: "center",
      }}
    >
      <Animated.View
        collapsable={false}
        style={{
          width: size * 0.5,
          height: size * 0.5,
          borderRadius: size,
          borderWidth: Math.max(1.4, size * 0.038),
          borderColor: "rgba(255,255,255,0.96)",
          borderTopColor: "rgba(255,255,255,0.18)",
          borderRightColor: "rgba(255,255,255,0.62)",
          transform: [{ rotate: rotation }],
        }}
      />
    </View>
  );
}

function IconTile({ type, color, size, spinnerRotation }) {
  return (
    <View
      collapsable={false}
      style={{
        width: size,
        height: size,
        borderRadius: size * 0.22,
        backgroundColor: color,
        alignItems: "center",
        justifyContent: "center",
        overflow: "hidden",
      }}
    >
      {type === "bank" && <BankGlyph size={size} />}
      {type === "ownership" && <OwnershipGlyph size={size} />}
      {type === "funds" && <FundsGlyph size={size} />}
      {type === "scanner" && <ScannerGlyph size={size} />}
      {type === "people" && <PeopleGlyph size={size} />}
      {type === "loading" && (
        <LoadingGlyph size={size} rotation={spinnerRotation} />
      )}
    </View>
  );
}

/* -------------------------------------------------------------------------- */
/*                                 STACK CARD                                 */
/* -------------------------------------------------------------------------- */

function StackCard({
  item,
  index,
  selectedIndex,
  selection,
  geometry,
  spinnerRotation,
  onSelect,
}) {
  const pressScale = useRef(new Animated.Value(1)).current;

  const {
    cardWidth,
    cardHeight,
    iconSize,
    fontSize,
    horizontalPadding,
    iconGap,
    centerTop,
    nearStep,
    farStep,
  } = geometry;

  const positionForSelection = (focusIndex) => {
    const relative = index - focusIndex;

    if (relative === 0) {
      return 0;
    }

    const distance = Math.abs(relative);
    const offset = nearStep + Math.max(0, distance - 1) * farStep;

    return relative < 0 ? -offset : offset;
  };

  const scaleForSelection = (focusIndex) =>
    distanceValue(SCALE_BY_DISTANCE, Math.abs(index - focusIndex));

  const opacityForSelection = (focusIndex) =>
    distanceValue(OPACITY_BY_DISTANCE, Math.abs(index - focusIndex));

  const translateY = selection.interpolate({
    inputRange: INPUT_RANGE,
    outputRange: INPUT_RANGE.map(positionForSelection),
    extrapolate: "clamp",
  });

  const focusScale = selection.interpolate({
    inputRange: INPUT_RANGE,
    outputRange: INPUT_RANGE.map(scaleForSelection),
    extrapolate: "clamp",
  });

  const focusOpacity = selection.interpolate({
    inputRange: INPUT_RANGE,
    outputRange: INPUT_RANGE.map(opacityForSelection),
    extrapolate: "clamp",
  });

  const targetDistance = Math.abs(index - selectedIndex);
  const isSelected = index === selectedIndex;

  const elevation =
    targetDistance === 0
      ? 5
      : targetDistance === 1
        ? 3
        : targetDistance === 2
          ? 2
          : 1;

  const handlePressIn = () => {
    Animated.timing(pressScale, {
      toValue: 0.986,
      duration: 75,
      easing: Easing.out(Easing.quad),
      useNativeDriver: true,
    }).start();
  };

  const handlePressOut = () => {
    Animated.spring(pressScale, {
      toValue: 1,
      damping: 18,
      stiffness: 280,
      mass: 0.65,
      useNativeDriver: true,
    }).start();
  };

  return (
    <Animated.View
      collapsable={false}
      style={[
        styles.positionLayer,
        {
          top: centerTop,
          width: cardWidth,
          height: cardHeight,
          zIndex: 100 - targetDistance,
          transform: [{ translateY }],
        },
      ]}
    >
      <Animated.View
        collapsable={false}
        style={[
          styles.card,
          {
            width: cardWidth,
            height: cardHeight,
            borderRadius: cardHeight * 0.245,
            opacity: focusOpacity,
            elevation,
            shadowOpacity: isSelected ? 0.16 : 0.07,
            shadowRadius: isSelected ? 30 : 18,
            shadowOffset: {
              width: 0,
              height: isSelected ? 12 : 7,
            },
            transform: [{ scale: focusScale }, { scale: pressScale }],
          },
        ]}
      >
        <Pressable
          accessibilityRole="button"
          accessibilityLabel={item.label}
          accessibilityState={{ selected: isSelected }}
          onPress={() => onSelect(index)}
          onPressIn={handlePressIn}
          onPressOut={handlePressOut}
          style={[
            styles.cardPressable,
            {
              paddingHorizontal: horizontalPadding,
              borderRadius: cardHeight * 0.245,
            },
            Platform.OS === "web" && styles.webPressable,
          ]}
        >
          <IconTile
            type={item.icon}
            color={item.color}
            size={iconSize}
            spinnerRotation={spinnerRotation}
          />

          <Text
            numberOfLines={1}
            maxFontSizeMultiplier={1.1}
            style={{
              flexShrink: 1,
              marginLeft: iconGap,
              color: "#171717",
              fontSize,
              lineHeight: fontSize * 1.13,
              fontWeight: "400",
              letterSpacing: -fontSize * 0.018,
            }}
          >
            {item.label}
          </Text>
        </Pressable>
      </Animated.View>
    </Animated.View>
  );
}

/* -------------------------------------------------------------------------- */
/*                                    APP                                     */
/* -------------------------------------------------------------------------- */

export default function App() {
  const { width, height } = useWindowDimensions();

  const [selectedIndex, setSelectedIndex] = useState(3);
  const [isDragging, setIsDragging] = useState(false);

  const selection = useRef(new Animated.Value(3)).current;
  const spinner = useRef(new Animated.Value(0)).current;

  const dragStartIndex = useRef(3);
  const currentSelection = useRef(3);
  const suppressPressUntil = useRef(0);

  useEffect(() => {
    const listener = selection.addListener(({ value }) => {
      currentSelection.current = value;
    });

    return () => {
      selection.removeListener(listener);
    };
  }, [selection]);

  useEffect(() => {
    spinner.setValue(0);

    const animation = Animated.loop(
      Animated.timing(spinner, {
        toValue: 1,
        duration: 1100,
        easing: Easing.linear,
        useNativeDriver: true,
      })
    );

    animation.start();

    return () => animation.stop();
  }, [spinner]);

  const spinnerRotation = spinner.interpolate({
    inputRange: [0, 1],
    outputRange: ["0deg", "360deg"],
  });

  const geometry = useMemo(() => {
    const cardWidth = Math.min(610, Math.max(250, width - 32));

    const cardHeight = clamp((cardWidth / 610) * 142, 78, 142);

    const iconSize = clamp((cardWidth / 610) * 58, 32, 58);

    const fontSize = clamp((cardWidth / 610) * 40, 21, 40);

    const horizontalPadding = clamp(
      (cardWidth / 610) * 40,
      18,
      40
    );

    const iconGap = clamp((cardWidth / 610) * 27, 12, 27);

    const naturalNearStep = cardHeight * 0.81;
    const naturalFarStep = cardHeight * 0.66;

    const naturalHalfHeight =
      naturalNearStep +
      naturalFarStep * 2 +
      cardHeight * 0.75 * 0.5;

    const availableHalfHeight = Math.max(
      cardHeight * 1.7,
      (height - 40) * 0.46
    );

    const verticalCompression = Math.min(
      1,
      availableHalfHeight / naturalHalfHeight
    );

    const nearStep = naturalNearStep * verticalCompression;
    const farStep = naturalFarStep * verticalCompression;

    const visualHalfHeight =
      nearStep + farStep * 2 + cardHeight * 0.75 * 0.5;

    const stageHeight = Math.max(cardHeight, visualHalfHeight * 2);

    return {
      cardWidth,
      cardHeight,
      iconSize,
      fontSize,
      horizontalPadding,
      iconGap,
      nearStep,
      farStep,
      stageHeight,
      centerTop: stageHeight / 2 - cardHeight / 2,
    };
  }, [width, height]);

  const animateToIndex = (index, velocity = 0) => {
    const target = clamp(index, 0, STEPS.length - 1);

    setSelectedIndex(target);

    Animated.spring(selection, {
      toValue: target,
      velocity,
      stiffness: 260,
      damping: 25,
      mass: 0.72,
      overshootClamping: false,
      restDisplacementThreshold: 0.001,
      restSpeedThreshold: 0.001,
      useNativeDriver: false,
    }).start();
  };

  const selectCard = (index) => {
    if (Date.now() < suppressPressUntil.current) {
      return;
    }

    if (index === selectedIndex) {
      return;
    }

    selection.stopAnimation();
    animateToIndex(index);
  };

  const panResponder = useMemo(() => {
    const shouldStartVerticalDrag = (_, gestureState) => {
      const absY = Math.abs(gestureState.dy);
      const absX = Math.abs(gestureState.dx);

      return absY > 5 && absY > absX;
    };

    return PanResponder.create({
      onStartShouldSetPanResponder: () => false,

      onMoveShouldSetPanResponder: shouldStartVerticalDrag,

      onMoveShouldSetPanResponderCapture: shouldStartVerticalDrag,

      onPanResponderGrant: () => {
        setIsDragging(true);

        selection.stopAnimation((value) => {
          dragStartIndex.current = value;
          currentSelection.current = value;
        });
      },

      onPanResponderMove: (_, gestureState) => {
        const dragDistancePerCard = Math.max(geometry.nearStep, 62);

        // Swipe upward -> focus a card lower in the stack.
        // Swipe downward -> focus a card higher in the stack.
        const nextValue =
          dragStartIndex.current -
          gestureState.dy / dragDistancePerCard;

        const clampedValue = clamp(
          nextValue,
          0,
          STEPS.length - 1
        );

        selection.setValue(clampedValue);
        currentSelection.current = clampedValue;

        const nearestIndex = clamp(
          Math.round(clampedValue),
          0,
          STEPS.length - 1
        );

        setSelectedIndex((previous) =>
          previous === nearestIndex ? previous : nearestIndex
        );
      },

      onPanResponderRelease: (_, gestureState) => {
        setIsDragging(false);

        suppressPressUntil.current = Date.now() + 180;

        const dragDistancePerCard = Math.max(geometry.nearStep, 62);

        // Project the release slightly in the swipe direction.
        const velocityProjection = gestureState.vy * 0.24;

        const projectedValue =
          currentSelection.current - velocityProjection;

        let targetIndex = Math.round(projectedValue);

        // A quick flick should advance at least one card.
        if (Math.abs(gestureState.vy) > 0.65) {
          if (gestureState.vy < 0) {
            targetIndex = Math.max(
              targetIndex,
              Math.ceil(currentSelection.current)
            );
          } else {
            targetIndex = Math.min(
              targetIndex,
              Math.floor(currentSelection.current)
            );
          }
        }

        targetIndex = clamp(
          targetIndex,
          0,
          STEPS.length - 1
        );

        animateToIndex(
          targetIndex,
          -gestureState.vy / dragDistancePerCard
        );
      },

      onPanResponderTerminate: () => {
        setIsDragging(false);

        suppressPressUntil.current = Date.now() + 180;

        const targetIndex = clamp(
          Math.round(currentSelection.current),
          0,
          STEPS.length - 1
        );

        animateToIndex(targetIndex);
      },

      onPanResponderTerminationRequest: () => true,
    });
  }, [geometry.nearStep, selection]);

  return (
    <View style={styles.root}>
      <StatusBar
        barStyle="light-content"
        backgroundColor={BACKGROUND}
        translucent={false}
      />

      <SafeAreaView style={styles.safeArea}>
        <View style={styles.screen}>
          <View
            {...panResponder.panHandlers}
            collapsable={false}
            style={[
              {
                position: "relative",
                width: geometry.cardWidth,
                height: geometry.stageHeight,
              },
              Platform.OS === "web" && {
                cursor: isDragging ? "grabbing" : "grab",
              },
            ]}
          >
            {STEPS.map((item, index) => (
              <StackCard
                key={item.label}
                item={item}
                index={index}
                selectedIndex={selectedIndex}
                selection={selection}
                geometry={geometry}
                spinnerRotation={spinnerRotation}
                onSelect={selectCard}
              />
            ))}
          </View>
        </View>
      </SafeAreaView>
    </View>
  );
}

const styles = StyleSheet.create({
  root: {
    flex: 1,
    backgroundColor: BACKGROUND,
    overflow: "hidden",
  },

  safeArea: {
    flex: 1,
    backgroundColor: BACKGROUND,
  },

  screen: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: BACKGROUND,
    overflow: "hidden",
  },

  positionLayer: {
    position: "absolute",
    left: 0,
  },

  card: {
    backgroundColor: "#FFFFFF",

    shadowColor: "#FFFFFF",
    shadowOffset: {
      width: 0,
      height: 8,
    },
    shadowOpacity: 0.08,
    shadowRadius: 25,
  },

  cardPressable: {
    flex: 1,
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#FFFFFF",
    overflow: "hidden",
  },

  webPressable: {
    cursor: "pointer",
  },
});

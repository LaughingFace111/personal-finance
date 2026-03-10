import React, { PropsWithChildren, useEffect, useState } from 'react';
import { AppState, StyleSheet, View } from 'react-native';
import { BlurView } from 'expo-blur';

export const PrivacyShield = ({ children }: PropsWithChildren) => {
  const [hidden, setHidden] = useState(false);

  useEffect(() => {
    const sub = AppState.addEventListener('change', (state) => {
      setHidden(state !== 'active');
    });

    return () => sub.remove();
  }, []);

  return (
    <View style={styles.container}>
      {children}
      {hidden ? (
        <BlurView intensity={80} tint="dark" style={styles.overlay} />
      ) : null}
    </View>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1 },
  overlay: {
    ...StyleSheet.absoluteFillObject,
    zIndex: 100
  }
});

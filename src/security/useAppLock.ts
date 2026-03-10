import { useEffect, useRef } from 'react';
import { AppState, AppStateStatus } from 'react-native';
import * as LocalAuthentication from 'expo-local-authentication';

export const useAppLock = () => {
  const appState = useRef<AppStateStatus>(AppState.currentState);

  const authenticate = async () => {
    const compatible = await LocalAuthentication.hasHardwareAsync();
    const enrolled = await LocalAuthentication.isEnrolledAsync();
    if (!compatible || !enrolled) return false;

    const result = await LocalAuthentication.authenticateAsync({
      promptMessage: '请验证身份以继续',
      fallbackLabel: '使用设备密码',
      cancelLabel: '取消'
    });
    return result.success;
  };

  useEffect(() => {
    authenticate();

    const sub = AppState.addEventListener('change', async (nextState) => {
      const fromBackground = /inactive|background/.test(appState.current) && nextState === 'active';
      if (fromBackground) {
        await authenticate();
      }
      appState.current = nextState;
    });

    return () => sub.remove();
  }, []);
};

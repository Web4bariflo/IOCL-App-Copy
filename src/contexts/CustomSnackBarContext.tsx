import React, {
  createContext,
  useState,
  useCallback,
  useEffect,
  ReactNode,
} from 'react';

import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Animated,
} from 'react-native';

import { Ionicons } from '@expo/vector-icons';

type SnackBarType = 'success' | 'error' | 'warning' | 'info';

interface SnackBarContextType {
  showSnackBar: (
    message: string,
    type?: SnackBarType
  ) => void;
}

export const CustomSnackBarContext =
  createContext<SnackBarContextType>({
    showSnackBar: () => {},
  });

interface Props {
  children: ReactNode;
}

export const CustomSnackBarProvider = ({
  children,
}: Props) => {
  const [visible, setVisible] = useState(false);
  const [message, setMessage] = useState('');
  const [type, setType] = useState<SnackBarType>('success');

  const [fadeAnim] = useState(new Animated.Value(0));

  const showSnackBar = useCallback(
    (msg: string, snackType: SnackBarType = 'success') => {
      setMessage(msg);
      setType(snackType);
      setVisible(true);
    },
    []
  );

  useEffect(() => {
    if (visible) {
      Animated.timing(fadeAnim, {
        toValue: 1,
        duration: 250,
        useNativeDriver: true,
      }).start();

      const timer = setTimeout(() => {
        Animated.timing(fadeAnim, {
          toValue: 0,
          duration: 250,
          useNativeDriver: true,
        }).start(() => {
          setVisible(false);
        });
      }, 3000);

      return () => clearTimeout(timer);
    }
  }, [visible, message, fadeAnim]);

  const getSnackBarConfig = () => {
    switch (type) {
      case 'success':
        return {
          backgroundColor: '#DCFCE7',
          color: '#15803D',
          icon: 'checkmark-circle' as const,
        };

      case 'error':
        return {
          backgroundColor: '#FEE2E2',
          color: '#DC2626',
          icon: 'close-circle' as const,
        };

      case 'warning':
        return {
          backgroundColor: '#FEF3C7',
          color: '#D97706',
          icon: 'warning' as const,
        };

      case 'info':
        return {
          backgroundColor: '#DBEAFE',
          color: '#2563EB',
          icon: 'information-circle' as const,
        };

      default:
        return {
          backgroundColor: '#DCFCE7',
          color: '#15803D',
          icon: 'checkmark-circle' as const,
        };
    }
  };

  const config = getSnackBarConfig();

  return (
    <CustomSnackBarContext.Provider
      value={{ showSnackBar }}
    >
      <View style={{ flex: 1 }}>
        {children}

        {visible && (
          <Animated.View
            style={[
              styles.snackBar,
              {
                backgroundColor: config.backgroundColor,
                opacity: fadeAnim,
                transform: [
                  {
                    translateY: fadeAnim.interpolate({
                      inputRange: [0, 1],
                      outputRange: [-20, 0],
                    }),
                  },
                ],
              },
            ]}
          >
            <Ionicons
              name={config.icon}
              size={24}
              color={config.color}
            />

            <Text
              style={[
                styles.message,
                { color: config.color },
              ]}
            >
              {message}
            </Text>

            <TouchableOpacity
              onPress={() => setVisible(false)}
            >
              <Ionicons
                name="close"
                size={20}
                color={config.color}
              />
            </TouchableOpacity>
          </Animated.View>
        )}
      </View>
    </CustomSnackBarContext.Provider>
  );
};

const styles = StyleSheet.create({
  snackBar: {
    position: 'absolute',
    top: 50,
    left: 16,
    right: 16,
    minHeight: 55,
    borderRadius: 12,
    paddingHorizontal: 15,
    paddingVertical: 12,
    flexDirection: 'row',
    alignItems: 'center',
    elevation: 6,
    shadowColor: '#000',
    shadowOpacity: 0.15,
    shadowRadius: 5,
    shadowOffset: {
      width: 0,
      height: 3,
    },
    zIndex: 9999,
  },

  message: {
    flex: 1,
    fontSize: 14,
    fontWeight: '600',
    marginHorizontal: 10,
  },
});
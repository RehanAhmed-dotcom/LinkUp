import {StyleSheet, Text, View} from 'react-native';
import React, {useEffect, useState} from 'react';
import StackNavigator from './src/navigation/StackNavigator';
import {Provider} from 'react-redux';
import {PersistGate} from 'reduxjs-toolkit-persist/integration/react';
import persistStore from 'redux-persist/es/persistStore';
import Store from './src/redux/Store';
import {requestNotifications} from 'react-native-permissions';
import AnimatedSplashScreen from './src/screens/auth/AnimatedSplashScreen';
import Toast from 'react-native-toast-message';
import { GoogleSignin } from '@react-native-google-signin/google-signin';
const persistor = persistStore(Store);
const App = () => {
  useEffect(() => {
    requestNotifications(['alert', 'sound']).then(({status, settings}) => {});
  }, []);

  const [splashVisible, setSplashVisible] = useState(true);

  const handleAnimationFinish = () => {
    setSplashVisible(false);
  };

  useEffect(() => {
    GoogleSignin.configure({
      webClientId: '882781982858-s4jm992pkc5e7c0g341h3ciass793qce.apps.googleusercontent.com', // From Firebase Console
    });
  }, []);
  return (
    <Provider store={Store}>
      <PersistGate persistor={persistor}>
        <>
          {splashVisible ? (
            <AnimatedSplashScreen onAnimationFinish={handleAnimationFinish} />
          ) : (
            <StackNavigator />
          )}
          <Toast />
        </>
      </PersistGate>
    </Provider>
  );
};

export default App;

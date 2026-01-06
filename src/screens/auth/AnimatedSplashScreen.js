import React, { useEffect } from 'react';
import { View, StyleSheet } from 'react-native';
import LottieView from 'lottie-react-native';
import {
    widthPercentageToDP as wp,
    heightPercentageToDP as hp,
  } from 'react-native-responsive-screen';
const AnimatedSplashScreen = ({ onAnimationFinish }) => {


  return (
    <View style={styles.container}>
      <LottieView
        source={require('../../assets/animatedSplash2.json')} // replace with your animation file path
        autoPlay
        loop={false}
        resizeMode='cover'
        onAnimationFinish={onAnimationFinish} // Callback to handle when animation finishes
        style={{width:wp(100),height:hp(100)}}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    // backgroundColor: 'red', // Adjust background color as needed
  },
});

export default AnimatedSplashScreen;

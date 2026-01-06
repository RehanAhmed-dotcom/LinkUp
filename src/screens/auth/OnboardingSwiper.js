import {
  Image,
  StyleSheet,
  Text,
  View,
  TouchableOpacity,
  BackHandler,
  Platform,
  KeyboardAvoidingView,
} from 'react-native';
import React, {useEffect, useRef, useState, useCallback} from 'react';
import {images, fonts, Colors, styles} from '../../constant/Style';
import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from 'react-native-responsive-screen';
import SwiperFlatList from 'react-native-swiper-flatlist';

import {useFocusEffect} from '@react-navigation/native';
import Onboarding1 from '../../components/Onboarding1';
import Onboard2 from '../../components/Onboard2';
import Onboarding3 from '../../components/Onboarding3';
import {useDispatch} from 'react-redux';
import {setOnboarding} from '../../redux/OnBoardingSlice';
import {useSafeAreaInsets} from 'react-native-safe-area-context';
// import SplashScreen from 'react-native-splash-screen';
const OnboardingSwiper = ({navigation}) => {
  const dispatch = useDispatch();

  // useEffect(() => {
  //     setTimeout(() => {
  //         SplashScreen.hide();
  //     }, 3000);
  // }, []);
  const swiperRef = useRef(null);
  const [currentIndex, setCurrentIndex] = useState(0);
  const onboardingData = [
    {
      id: '1',
      component: <Onboarding1 />,
    },
    {
      id: '2',
      component: <Onboard2 />,
    },
    {
      id: '3',
      component: <Onboarding3 />,
    },
  ];

  useFocusEffect(
    useCallback(() => {
      const onBackPress = () => {
        if (currentIndex > 0) {
          setCurrentIndex(prevIndex => prevIndex - 1);
          return true; // Prevent default behavior (closing the app)
        } else {
          BackHandler.exitApp();
          return false; // Default behavior (exit the app)
        }
      };

      const backHandler = BackHandler.addEventListener(
        'hardwareBackPress',
        onBackPress,
      );

      return () => backHandler.remove();
    }, [currentIndex]),
  );

  const onNextPress = () => {
    if (currentIndex < onboardingData.length - 1) {
      setCurrentIndex(prevIndex => prevIndex + 1);
      scrollToIndex(currentIndex + 1);
    } else {
      // navigation.navigate('SignUp');
      dispatch(setOnboarding());
    }
  };

  const onBackPress = () => {
    if (currentIndex > 0) {
      setCurrentIndex(prevIndex => prevIndex - 1);
      scrollToIndex(currentIndex - 1);
    }
  };

  const scrollToIndex = index => {
    if (swiperRef.current && index >= 0 && index < onboardingData.length) {
      swiperRef.current.scrollToIndex({index});
    }
  };

  const renderItem = ({item}) => (
    <View style={styles.slideContainer} key={item.id}>
      {React.cloneElement(item.component, {navigation})}
    </View>
  );
  const {top} = useSafeAreaInsets();
  const Wrapper = Platform.OS === 'ios' ? KeyboardAvoidingView : View;
  return (
    <View
      style={{
        flex: 1,
        marginTop: Platform.OS == 'ios' ? top : 0,
        backgroundColor: Colors.background,
      }}>
      <SwiperFlatList
        ref={swiperRef}
        key={currentIndex} // Force re-render when currentIndex changes
        data={onboardingData}
        renderItem={renderItem}
        horizontal
        showPagination={true}
        navigation={navigation}
        index={currentIndex}
        onChangeIndex={({index}) => setCurrentIndex(index)}
        // autoplayLoop
        paginationActiveColor={Colors.buttoncolor}
        paginationStyle={{
          position: 'absolute',
          bottom: wp(30),
          left: wp(3),
          // right: 0,
          zIndex: 100,
        }}
        paginationDefaultColor={Colors.lightgrey}
        paginationStyleItemActive={{
          width: wp(7),
          height: wp(2.5),
          elevation: 2,

          // shadowColor: Colors.black,
        }}
        paginationStyleItemInactive={{
          width: wp(2.5),
          height: wp(2.5),
          elevation: 2,
          // shadowColor: Colors.main,
        }}
      />
      <TouchableOpacity
        onPress={() => dispatch(setOnboarding())}
        activeOpacity={0.7}
        style={{
          position: 'absolute',
          top: wp(5),
          right: wp(4),
          alignSelf: 'flex-end',
        }}>
        <Text
          style={{
            fontSize: 13,
            fontFamily: fonts.medium,
            color: Colors.black,
            alignSelf: 'flex-end',
          }}>
          Skip
        </Text>
      </TouchableOpacity>
      <TouchableOpacity onPress={onNextPress} style={styles.button}>
        <Text style={styles.buttonText}>Next</Text>
      </TouchableOpacity>
    </View>
  );
};

export default OnboardingSwiper;

import {
  Image,
  StyleSheet,
  Text,
  View,
  TouchableOpacity,
  Modal,
  TextInput,
  ScrollView,
  ImageBackground,
  FlatList,
  Switch,
} from 'react-native';
import React, {useState, useEffect} from 'react';
import {images, fonts, Colors, styles} from '../../constant/Style';
import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from 'react-native-responsive-screen';

import LightButton from '../../components/LightButton';
import Header from '../../components/Header';
import FastImage from 'react-native-fast-image';
import {useSafeAreaInsets} from 'react-native-safe-area-context';

const AboutUs = ({navigation}) => {
  const {top} = useSafeAreaInsets();
  return (
    <View style={[styles.mainContainer, {marginTop: top}]}>
      <Header head="About Us" onPress={() => navigation.goBack()} />
      <ScrollView showsVerticalScrollIndicator={false}>
        <View
          style={{
            justifyContent: 'center',
            alignItems: 'center',
            marginTop: wp(4),
          }}>
          <FastImage
            source={require('../../assets/logogif.gif')}
            resizeMode={FastImage.resizeMode.contain}
            style={{
              justifyContent: 'center',
              alignItems: 'center',
              opacity: 0.9,
              width: wp(45),
              height: wp(45),
              borderRadius: wp(18),
              alignSelf: 'center',
            }}
          />
        </View>
        {/* <View>
                    <Text style={styles.infoStyle}>Phone No: 0333 - XXXXXXX</Text>
                    <Text style={styles.infoStyle}>Phone No: 051 - XXXXXXX</Text>
                    <Text style={styles.infoStyle}>Email: linkup@support.com</Text>

                </View> */}
        <View style={{marginHorizontal: wp(5), marginTop: wp(10)}}>
          <Text
            style={[
              styles.infoStyle,
              {fontSize: 15, lineHeight: 26, fontFamily: fonts.medium},
            ]}>
            We’re not just another service platform. We’re your partner in
            success. Our mission is to help service providers like you grow your
            business, attract more customers, and simplify your operations. We
            understand the challenges you face, and we’re here to offer a
            solution that works. From the moment you join, you’ll have access to
            tools designed to make your life easier and your business more
            profitable.
          </Text>
        </View>
      </ScrollView>
    </View>
  );
};

export default AboutUs;

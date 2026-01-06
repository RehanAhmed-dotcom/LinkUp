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
import Entypo from 'react-native-vector-icons/Entypo';
import FastImage from 'react-native-fast-image';

import Header from '../../components/Header';
import PullToRefreshWrapper from '../../components/PullToRefreshWrapper';
import {useSafeAreaInsets} from 'react-native-safe-area-context';

const ContactUs = ({navigation}) => {
  const onRefresh = async () => {
    return new Promise(resolve => setTimeout(resolve, 2000));
  };
  const {top} = useSafeAreaInsets();
  return (
    <View style={[styles.mainContainer, {marginTop: top}]}>
      <Header head="Contact Us" onPress={() => navigation.goBack()} />
      <PullToRefreshWrapper onRefresh={onRefresh}>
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
          <View
            style={{
              width: wp(90),
              height: wp(40),
              borderRadius: wp(3),
              backgroundColor: Colors.white,
              elevation: 2,
              alignSelf: 'center',
              justifyContent: 'space-around',
              paddingHorizontal: wp(7),
              paddingVertical: wp(3),
            }}>
            <View
              style={{
                flexDirection: 'row',
                justifyContent: 'space-between',
                alignItems: 'center',
              }}>
              <Text style={styles.infoStyle}>Phone No:</Text>
              <Text style={styles.infoStyle}>89229584</Text>
            </View>
            {/* <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' }}>
                    <Text style={styles.infoStyle}>Telephone No:</Text>
                    <Text style={styles.infoStyle}>051 - XXXXXXX</Text>
                </View> */}
            <View
              style={{
                flexDirection: 'row',
                justifyContent: 'space-between',
                alignItems: 'center',
              }}>
              <Text style={styles.infoStyle}>Email:</Text>
              <Text style={styles.infoStyle}>admin@linkupbb.com</Text>
            </View>
            <View
              style={{
                flexDirection: 'row',
                justifyContent: 'space-between',
                alignItems: 'center',
              }}>
              <Text style={styles.infoStyle}>Address:</Text>
              <Text style={styles.infoStyle}>Location</Text>
            </View>
          </View>
          <View style={{marginHorizontal: wp(5), marginTop: wp(10)}}>
            <Text
              style={[
                styles.infoStyle,
                {fontSize: 15, lineHeight: 26, fontFamily: fonts.medium},
              ]}>
              We’re not just another service platform. We’re your partner in
              success. Our mission is to help service providers like you grow
              your business, attract more customers, and simplify your
              operations. We understand the challenges you face, and we’re here
              to offer a solution that works. From the moment you join, you’ll
              have access to tools designed to make your life easier and your
              business more profitable.
            </Text>
          </View>
        </ScrollView>
      </PullToRefreshWrapper>
    </View>
  );
};

export default ContactUs;

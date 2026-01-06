import {
  Image,
  StyleSheet,
  Text,
  View,
  TouchableOpacity,
  BackHandler,
  TextInput,
  ScrollView,
  ImageBackground,
  FlatList,
  Switch,
  Modal,
} from 'react-native';
import React, {useState, useEffect} from 'react';
import {images, fonts, Colors, styles} from '../../constant/Style';
import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from 'react-native-responsive-screen';
import Entypo from 'react-native-vector-icons/Entypo';
import AntDesign from 'react-native-vector-icons/AntDesign';
import FontAwesome6 from 'react-native-vector-icons/FontAwesome6';
import Feather from 'react-native-vector-icons/Feather';
import Octicons from 'react-native-vector-icons/Octicons';
import MainButton from '../../components/MainButton';
import MaterialCommunityIcons from 'react-native-vector-icons/MaterialCommunityIcons';
import LightButton from '../../components/LightButton';
import PullToRefreshWrapper from '../../components/PullToRefreshWrapper';
import Toast from 'react-native-toast-message';

const Profile = ({navigation}) => {
  const onRefresh = async () => {
    return new Promise(resolve => setTimeout(resolve, 2000));
  };
  return (
    <View style={[styles.mainContainer]}>
      <View
        style={{
          width: wp(100),
          alignSelf: 'center',
          alignItems: 'center',
          justifyContent: 'center',
          height: wp(20),
          // marginHorizontal: wp(5),
          // paddingHorizontal: wp(5),
          // paddingTop: wp(2),
          backgroundColor: Colors.white,
          borderBottomLeftRadius: wp(8),
          borderBottomRightRadius: wp(8),
          marginBottom: wp(1),
          elevation: 2,
        }}>
        <Text style={styles.headerText}>Profile</Text>
        <TouchableOpacity
          style={{position: 'absolute', right: wp(4)}}
          activeOpacity={0.7}
          onPress={() => navigation.navigate('Notification')}>
          <Image
            source={images.notificationIcon}
            resizeMode="contain"
            style={{
              width: wp(6),
              width: wp(6),
              tintColor: Colors.buttoncolor,
            }}
          />
        </TouchableOpacity>
      </View>
      <PullToRefreshWrapper onRefresh={onRefresh}>
        <ScrollView>
          <View style={{marginTop: wp(20)}}></View>
          <TouchableOpacity
            onPress={() => navigation.navigate('MyAccount')}
            style={[styles.settingVIew, {marginTop: wp(3)}]}
            activeOpacity={0.7}>
            <Text
              style={{
                fontSize: 14,
                fontFamily: fonts.medium,
                color: Colors.black,
              }}>
              My Account
            </Text>
            <Image
              source={images.sendIcon}
              resizeMode="contain"
              style={{
                width: wp(6),
                height: wp(6),
                tintColor: Colors.buttoncolor,
              }}
            />
          </TouchableOpacity>
          <TouchableOpacity
            onPress={() => navigation.navigate('History')}
            style={[styles.settingVIew, {marginTop: wp(3)}]}
            activeOpacity={0.7}>
            <Text
              style={{
                fontSize: 14,
                fontFamily: fonts.medium,
                color: Colors.black,
              }}>
              History
            </Text>
            <Image
              source={images.sendIcon}
              resizeMode="contain"
              style={{
                width: wp(6),
                height: wp(6),
                tintColor: Colors.buttoncolor,
              }}
            />
          </TouchableOpacity>
          <TouchableOpacity
            onPress={() => {
              Toast.show({
                type: 'error',
                text1: 'Coming Soon',
                text2: 'This feature will be available soon',
                topOffset: 80,
              });
              // navigation.navigate('AddCard');
            }}
            style={[styles.settingVIew, {marginTop: wp(3)}]}
            activeOpacity={0.7}>
            <Text
              style={{
                fontSize: 14,
                fontFamily: fonts.medium,
                color: Colors.black,
              }}>
              Payment
            </Text>
            <Image
              source={images.sendIcon}
              resizeMode="contain"
              style={{
                width: wp(6),
                height: wp(6),
                tintColor: Colors.buttoncolor,
              }}
            />
          </TouchableOpacity>
          <TouchableOpacity
            onPress={() => navigation.navigate('ContactUs')}
            style={[styles.settingVIew, {marginTop: wp(3)}]}
            activeOpacity={0.7}>
            <Text
              style={{
                fontSize: 14,
                fontFamily: fonts.medium,
                color: Colors.black,
              }}>
              Contact Us
            </Text>
            <Image
              source={images.sendIcon}
              resizeMode="contain"
              style={{
                width: wp(6),
                height: wp(6),
                tintColor: Colors.buttoncolor,
              }}
            />
          </TouchableOpacity>
          {/* <TouchableOpacity style={[styles.settingVIew, { marginTop: wp(3) }]} activeOpacity={0.7}>
                        <Text style={{ fontSize: 14, fontFamily: fonts.medium, color: Colors.black }}>General</Text>
                        <Image source={images.sendIcon} resizeMode='contain' style={{ width: wp(6), height: wp(6), tintColor: Colors.buttoncolor }} />
                    </TouchableOpacity> */}
          <TouchableOpacity
            onPress={() => navigation.navigate('Settings')}
            style={[styles.settingVIew, {marginTop: wp(3)}]}
            activeOpacity={0.7}>
            <Text
              style={{
                fontSize: 14,
                fontFamily: fonts.medium,
                color: Colors.black,
              }}>
              Settings
            </Text>
            <Image
              source={images.sendIcon}
              resizeMode="contain"
              style={{
                width: wp(6),
                height: wp(6),
                tintColor: Colors.buttoncolor,
              }}
            />
          </TouchableOpacity>
          {/* <View style={{ marginTop: wp(12), marginBottom: wp(4) }}>
                    <MainButton title='LOG OUT' />
                </View> */}
          {/* <TouchableOpacity onPress={() => navigation.navigate('ChangePassword')} style={styles.forgetView} activeOpacity={0.4}>
                    <Text style={styles.forgetText}>Change Password</Text>
                </TouchableOpacity> */}
        </ScrollView>
      </PullToRefreshWrapper>
    </View>
  );
};

export default Profile;

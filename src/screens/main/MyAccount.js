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
import Header from '../../components/Header';
import PullToRefreshWrapper from '../../components/PullToRefreshWrapper';
import {useDispatch, useSelector} from 'react-redux';
import {setUser} from '../../redux/Auth';
import {useSafeAreaInsets} from 'react-native-safe-area-context';

const MyAccount = ({navigation}) => {
  const onRefresh = async () => {
    return new Promise(resolve => setTimeout(resolve, 2000));
  };

  const user = useSelector(state => state.user.user);
  console.log('first', user);
  const dispatch = useDispatch();
  const [confirm2, setconfirm2] = useState(false);

  const {top} = useSafeAreaInsets();
  return (
    <View style={[styles.mainContainer, {marginTop: top}]}>
      <Header head="My Account" onPress={() => navigation.goBack()} />
      <PullToRefreshWrapper onRefresh={onRefresh}>
        <ScrollView>
          <View
            style={{
              justifyContent: 'center',
              alignItems: 'center',
              marginTop: wp(12),
            }}>
            <View>
              <Image
                source={user.image ? {uri: user.image} : images.avatar2}
                resizeMode="cover"
                style={[
                  styles.profileStyle,
                  {
                    justifyContent: 'center',
                    alignItems: 'center',
                    opacity: 0.9,
                  },
                ]}
              />
              {/* <Entypo name='camera' size={26} color={Colors.white} style={{ marginBottom: wp(1) }} /> */}
              <TouchableOpacity
                onPress={() => navigation.navigate('EditProfile')}
                activeOpacity={0.7}
                style={{
                  width: wp(8),
                  height: wp(8),
                  borderRadius: wp(4),
                  backgroundColor: Colors.buttoncolor,
                  justifyContent: 'center',
                  alignItems: 'center',
                  marginLeft: wp(17),
                  marginTop: wp(-6),
                  marginRight: wp(3),
                }}>
                <Entypo name="edit" size={16} color={Colors.white} style={{}} />
              </TouchableOpacity>
            </View>
          </View>
          <View style={{alignSelf: 'center'}}>
            <Text
              style={{
                fontSize: 16,
                fontFamily: fonts.medium,
                color: Colors.black,
                textAlign: 'center',
              }}>
              {user.fullname}
            </Text>
            {/* <Text
              style={{
                fontSize: 12,
                fontFamily: fonts.medium,
                color: Colors.lightblack,
                textAlign: 'center',
              }}>
              {user.username}
            </Text> */}
          </View>
          <View style={[styles.inputView, {marginTop: wp(8)}]}>
            <Text style={styles.labelStyle}>Email Address</Text>
            <View style={styles.inputViewStyle}>
              <TextInput
                placeholderTextColor={Colors.lightgrey}
                keyboardType="email-address"
                style={styles.inputStyle}
                editable={false}
                value={user.email}
              />
              <MaterialCommunityIcons
                name="email-outline"
                size={20}
                color={Colors.buttoncolor}
              />
            </View>
          </View>
          <View style={[styles.inputView, {marginTop: wp(4)}]}>
            <Text style={styles.labelStyle}>Contact Number</Text>
            <View style={styles.inputViewStyle}>
              <TextInput
                placeholderTextColor={Colors.lightgrey}
                keyboardType="number-pad"
                style={styles.inputStyle}
                editable={false}
                value={user.phone_no}
              />
              <Feather name="phone-call" size={18} color={Colors.buttoncolor} />
            </View>
          </View>
          <View
            style={[styles.inputView, {marginTop: wp(4), marginBottom: wp(7)}]}>
            <Text style={styles.labelStyle}>Location</Text>
            <View style={styles.inputViewStyle}>
              <TextInput
                placeholderTextColor={Colors.lightgrey}
                keyboardType="default"
                style={styles.inputStyle}
                editable={false}
                value={user.location}
              />
              <Octicons name="location" size={20} color={Colors.buttoncolor} />
            </View>
          </View>
          <View style={{marginTop: wp(20), marginBottom: wp(4)}}>
            <MainButton
              title="LOG OUT"
              onPress={() => {
                setconfirm2(true);
                // dispatch(setUser(null))
              }}
            />
          </View>
        </ScrollView>
      </PullToRefreshWrapper>
      <Modal
        transparent={true}
        visible={confirm2}
        onRequestClose={() => {
          setconfirm2(false);
        }}
        animationType="none">
        <View
          style={{
            flex: 1,
            justifyContent: 'center',
            alignItems: 'center',
            backgroundColor: 'rgba(0, 0, 0, 0.5)',
          }}>
          <View
            style={{
              width: wp(95),
              height: wp(60),
              borderRadius: wp(4),
              justifyContent: 'space-evenly',
              backgroundColor: Colors.white,
            }}>
            <View style={{alignSelf: 'center', marginHorizontal: wp(10)}}>
              <Text
                style={{
                  fontSize: 16,
                  fontFamily: fonts.semibold,
                  color: Colors.black,
                  textAlign: 'center',
                }}>
                Are you sure you want to log out from the application!
              </Text>
            </View>
            <View
              style={{
                flexDirection: 'row',
                justifyContent: 'space-around',
                alignItems: 'center',
              }}>
              <TouchableOpacity
                onPress={() => {
                  setconfirm2(false);
                  setTimeout(() => {
                    dispatch(setUser(null));
                  }, 1500);
                }}
                style={{
                  width: wp(24),
                  height: wp(9),
                  borderRadius: wp(8),
                  backgroundColor: Colors.buttoncolor,
                  justifyContent: 'center',
                  alignItems: 'center',
                }}>
                <Text
                  style={{
                    fontSize: 15,
                    fontFamily: fonts.medium,
                    color: Colors.white,
                    textAlign: 'center',
                    lineHeight: 20,
                  }}>
                  Yes
                </Text>
              </TouchableOpacity>
              <TouchableOpacity
                onPress={() => {
                  setconfirm2(false);
                }}
                style={{
                  width: wp(24),
                  height: wp(9),
                  borderRadius: wp(8),
                  backgroundColor: Colors.white,
                  justifyContent: 'center',
                  alignItems: 'center',
                  borderWidth: 1,
                  borderColor: Colors.buttoncolor,
                }}>
                <Text
                  style={{
                    fontSize: 15,
                    fontFamily: fonts.medium,
                    color: Colors.black,
                    textAlign: 'center',
                    lineHeight: 20,
                  }}>
                  No
                </Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </Modal>
    </View>
  );
};

export default MyAccount;

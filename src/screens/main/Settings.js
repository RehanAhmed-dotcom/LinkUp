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
  Alert,
  ToastAndroid,
  TouchableNativeFeedback,
} from 'react-native';
import React, {useState, useEffect} from 'react';
import {images, fonts, Colors, styles} from '../../constant/Style';
import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from 'react-native-responsive-screen';
import Feather from 'react-native-vector-icons/Feather';
import Entypo from 'react-native-vector-icons/Entypo';
import LightButton from '../../components/LightButton';
import Header from '../../components/Header';
import PullToRefreshWrapper from '../../components/PullToRefreshWrapper';
import {AllGetAPI, PostAPiwithToken} from '../../components/ApiRoot';
import Loader from '../../components/Loader';
import {useDispatch, useSelector} from 'react-redux';
import {setUser} from '../../redux/Auth';
import MainButton from '../../components/MainButton';
import {useSafeAreaInsets} from 'react-native-safe-area-context';
import Toast from 'react-native-toast-message';
const Settings = ({navigation}) => {
  const onRefresh = async () => {
    return new Promise(resolve => setTimeout(resolve, 2000));
  };
  const user = useSelector(state => state.user.user);
  const [isloading, setIsLoading] = useState(false);
  const dispatch = useDispatch();

  const [confirm2, setconfirm2] = useState(false);
  const [saveCard, setSaveCard] = useState(false);
  const [confirmadd, setcconfirmadd] = useState(false);
  const [feedbackData, setFeedbackData] = useState('');

  const closemodal = () => {
    setcconfirmadd(false);
  };
  const toggleSaveCard = () => {
    setSaveCard(previousState => !previousState);
    if (setSaveCard) {
      Toast.show({
        type: 'success',
        text1: 'Coming Soon',
        text2: 'working...',
        topOffset: 80,
      });
    }
  };
  const close1modal = () => {
    setconfirm2(false);
  };
  const deleteUser = () => {
    setIsLoading(true);

    AllGetAPI({url: 'delete-user', Token: user.api_token})
      .then(res => {
        console.log('API Response: data', res);
        setIsLoading(false);
        dispatch(setUser(null));
      })
      .catch(err => {
        console.log('API Error:', err);
        setIsLoading(false);
      });
  };

  const AddFeedbackApi = () => {
    const formdata = new FormData();
    const token = user.api_token;
    if (!feedbackData) {
      Alert.alert('Feedback is required.');
      return;
    }
    formdata.append('message', feedbackData);
    setIsLoading(true);
    PostAPiwithToken({url: 'giveFeedback', Token: token}, formdata)
      .then(res => {
        if (res.status === 'success') {
          setIsLoading(false);
          setcconfirmadd(false);
          console.log('Response:', res);
          Toast.show({
            type: 'success',
            text1: 'Success',
            text2: res.message,
            topOffset: 80,
          });
          // ToastAndroid.show(res.message, ToastAndroid.SHORT);
          setFeedbackData('');
        } else {
          console.log('API response status not success:', res.data);
          setIsLoading(false);
        }
      })
      .catch(err => {
        setIsLoading(false);
        console.log('API error:', err);
      });
  };
  const {top} = useSafeAreaInsets();
  return (
    <View style={[styles.mainContainer, {marginTop: top}]}>
      <Header head="Settings" onPress={() => navigation.goBack()} />
      <PullToRefreshWrapper onRefresh={onRefresh}>
        <ScrollView>
          {/* <TouchableOpacity style={[styles.settingVIew, { marginTop: wp(3) }]} activeOpacity={0.7}>
                    <Text style={{ fontSize: 14, fontFamily: fonts.regular, color: Colors.black }}>Number Of Services Availed - 10</Text>
                    <Image source={images.sendIcon} resizeMode='contain' style={{ width: wp(6), height: wp(6) }} />
                </TouchableOpacity> */}
          <View style={{marginTop: wp(20)}}></View>
          <TouchableOpacity
            onPress={() => navigation.navigate('ChangePassword')}
            style={[styles.settingVIew, {marginTop: wp(3)}]}
            activeOpacity={0.7}>
            <Text
              style={{
                fontSize: 14,
                fontFamily: fonts.medium,
                color: Colors.black,
              }}>
              Change Password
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
            onPress={() => navigation.navigate('PrivacyPolicy')}
            style={[styles.settingVIew, {marginTop: wp(3)}]}
            activeOpacity={0.7}>
            <Text
              style={{
                fontSize: 14,
                fontFamily: fonts.medium,
                color: Colors.black,
              }}>
              Privacy Policy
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
            onPress={() => navigation.navigate('AboutUs')}
            style={[styles.settingVIew, {marginTop: wp(3)}]}
            activeOpacity={0.7}>
            <Text
              style={{
                fontSize: 14,
                fontFamily: fonts.medium,
                color: Colors.black,
              }}>
              About Link Up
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
            onPress={() => setconfirm2(true)}
            style={[styles.settingVIew, {marginTop: wp(3)}]}
            activeOpacity={0.7}>
            <Text
              style={{
                fontSize: 14,
                fontFamily: fonts.medium,
                color: Colors.black,
              }}>
              Delete Account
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
            onPress={() => setcconfirmadd(true)}
            style={[styles.settingVIew, {marginTop: wp(3)}]}
            activeOpacity={0.7}>
            <Text
              style={{
                fontSize: 14,
                fontFamily: fonts.medium,
                color: Colors.black,
              }}>
              Feedback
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
            style={[styles.settingVIew, {marginTop: wp(3)}]}
            activeOpacity={0.7}>
            <Text
              style={{
                fontSize: 14,
                fontFamily: fonts.medium,
                color: Colors.black,
              }}>
              Light / Dark Mode
            </Text>
            <Switch
              trackColor={{false: '#767577', true: '#2D3D54'}}
              thumbColor={saveCard ? Colors.buttoncolor : '#f4f3f4'}
              ios_backgroundColor="#3e3e3e"
              onValueChange={toggleSaveCard}
              value={saveCard}
            />
          </TouchableOpacity>
          <Modal
            transparent={true}
            visible={confirm2}
            onRequestClose={close1modal}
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
                    Are you sure you want to delete the Account!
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
                      deleteUser(), close1modal();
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
                    onPress={() => close1modal()}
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
          <Modal
            transparent={true}
            visible={confirmadd}
            onRequestClose={closemodal}
            animationType="none">
            <TouchableNativeFeedback onPress={() => closemodal()}>
              <View
                style={{
                  flex: 1,
                  justifyContent: 'center',
                  alignItems: 'center',
                  backgroundColor: 'rgba(0,0,0,0.3)',
                  paddingTop: wp(10),
                }}>
                <View
                  style={{
                    width: wp(90),
                    height: wp(100),
                    borderRadius: wp(3),
                    backgroundColor: Colors.background,
                    alignSelf: 'center',
                    marginVertical: wp(3),
                  }}>
                  <ScrollView>
                    <View style={{marginTop: wp(4)}}>
                      <Text
                        style={{
                          fontSize: 16,
                          fontFamily: fonts.bold,
                          color: Colors.black,
                          alignSelf: 'center',
                        }}>
                        Your FeedBack
                      </Text>
                    </View>
                    <View
                      style={{
                        width: wp(80),
                        height: wp(50),
                        borderRadius: wp(3),
                        elevation: 2,
                        backgroundColor: 'white',
                        alignSelf: 'center',
                        marginVertical: wp(4),
                      }}>
                      <TextInput
                        style={{
                          paddingHorizontal: wp(3),
                          height: wp(52),
                          color: Colors.black,
                          fontFamily: fonts.regular,
                          fontSize: 13,
                          verticalAlign: 'top',
                          paddingVertical: wp(2),
                          marginVertical: wp(2),
                        }}
                        multiline
                        placeholder="Write your feedback..."
                        placeholderTextColor={Colors.lightblack}
                        value={feedbackData}
                        onChangeText={text => setFeedbackData(text)}
                      />
                    </View>
                    <TouchableOpacity
                      onPress={() => AddFeedbackApi()}
                      style={{
                        // marginVertical: wp(10),
                        width: wp(80),
                        height: wp(12),
                        borderRadius: wp(3),
                        backgroundColor: Colors.buttoncolor,
                        justifyContent: 'center',
                        alignItems: 'center',
                        alignSelf: 'center',
                        marginVertical: wp(10),
                      }}>
                      <Text
                        style={{
                          fontSize: 16,
                          fontFamily: fonts.bold,
                          color: Colors.white,
                        }}>
                        ADD FEEDBACK
                      </Text>
                    </TouchableOpacity>
                  </ScrollView>
                </View>
              </View>
            </TouchableNativeFeedback>
          </Modal>
        </ScrollView>
        <Loader visible={isloading} />
      </PullToRefreshWrapper>
    </View>
  );
};

export default Settings;

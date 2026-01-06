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
  ToastAndroid,
  Platform,
  KeyboardAvoidingView,
} from 'react-native';

import React, {useEffect, useRef, useState} from 'react';
import Header from '../../components/Header';
import {images, fonts, Colors, styles} from '../../constant/Style';

import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from 'react-native-responsive-screen';
import MaterialCommunityIcons from 'react-native-vector-icons/MaterialCommunityIcons';
import MainButton from '../../components/MainButton';
import Feather from 'react-native-vector-icons/Feather';
import {Formik} from 'formik';
import * as yup from 'yup';
import {PostAPiwithToken} from '../../components/ApiRoot';
import Loader from '../../components/Loader';
import {setUser} from '../../redux/Auth';
import {useDispatch} from 'react-redux';
import Toast from 'react-native-toast-message';
import {
  SafeAreaInsetsContext,
  useSafeAreaInsets,
} from 'react-native-safe-area-context';

const UpgradePass = ({navigation, route}) => {
  const dispatch = useDispatch();

  const {email, value} = route.params;

  const [isloading, setIsLoading] = useState(false);

  const [show, setshow] = useState(false);
  const [show2, setshow2] = useState(false);
  const [confirm2, setconfirm2] = useState(false);
  const [isPasswordEntered, setIsPasswordEntered] = useState(false);
  const [isRePasswordEntered, setIsRePasswordEntered] = useState(false);
  const _validationSchema = yup.object({
    password: yup
      .string()
      .min(8, 'Password must be at least 8 characters')
      .required('Password is required')
      .matches(
        /^(?=.*[A-Za-z])(?=.*\d)(?=.*[@$!%*#?&])[A-Za-z\d@$!%*#?&]{8,}$/,
        'Must contain at least 8 characters, one uppercase letter, one lowercase letter, one number, and one special character',
      ),
    repassword: yup
      .string()
      .oneOf([yup.ref('password'), null], 'Passwords must match')
      .required('Please confirm your password'),
  });
  useEffect(() => {
    if (confirm2) {
      const timer = setTimeout(() => {
        setconfirm2(false);
        navigation.navigate('Login');
      }, 4000);

      return () => clearTimeout(timer);
    }
  }, [confirm2]);

  const ResetPassApi = (password: string, repassword: string) => {
    const formdata = new FormData();

    formdata.append('password', password);
    formdata.append('password_confirmation', repassword);
    formdata.append('email', email);
    formdata.append('pin', value);
    setIsLoading(true);
    PostAPiwithToken({url: 'reset'}, formdata)
      .then(res => {
        setIsLoading(false);

        if (res.status == 'success') {
          navigation.navigate('Login'),
            Toast.show({
              type: 'success',
              text1: 'Success',
              text2: 'Password updated successfully',
              topOffset: 80,
            });
          // ToastAndroid.show(
          //   'Password updated successfully',
          //   ToastAndroid.SHORT,
          // );

          // dispatch(setUser(res.userdata));
        }
        console.log('res of update ', res);
      })
      .catch(err => {
        Toast.show({
          type: 'error',
          text1: 'Error',
          text2: 'Error changing password',
          topOffset: 80,
        });
        // ToastAndroid.show('Error changing password', ToastAndroid.SHORT);
        setIsLoading(false);

        console.log('api error', err);
      });
  };
  const {top} = useSafeAreaInsets();

  const Wrapper = Platform.OS === 'ios' ? KeyboardAvoidingView : View;
  return (
    <Formik
      initialValues={{
        password: '',
        repassword: '',
      }}
      validateOnMount={true}
      onSubmit={values => {
        // console.log('values', values);
        ResetPassApi(values.password, values.repassword);
        setconfirm2(true);
      }}
      validationSchema={_validationSchema}>
      {({
        handleChange,
        handleBlur,
        handleSubmit,
        values,
        touched,
        errors,
        isValid,
      }) => (
        <View
          style={[
            styles.mainContainer,
            {marginTop: Platform.OS == 'ios' ? top : 0},
          ]}>
          <Header head="Upgrade Password" onPress={() => navigation.goBack()} />
          <Wrapper behavior="padding" style={{flex: 1}}>
            <ScrollView showsVerticalScrollIndicator={false}>
              <View style={styles.paraContainer}>
                <Text
                  style={{
                    fontSize: 14,
                    color: Colors.black,
                    fontFamily: fonts.medium,
                    textAlign: 'center',
                    lineHeight: 22,
                  }}>
                  Your identity has been verified! Set your new password
                </Text>
              </View>
              <View style={[styles.inputView, {marginTop: wp(13)}]}>
                <Text style={styles.labelStyle}>New Password</Text>
                <View style={styles.inputViewStyle}>
                  <TextInput
                    placeholder="Password"
                    placeholderTextColor={Colors.lightgrey}
                    keyboardType="default"
                    secureTextEntry={!show}
                    style={styles.inputStyle}
                    onChangeText={text => {
                      handleChange('password')(text);
                      setIsPasswordEntered(text.length > 0); // Update isPasswordEntered state
                    }}
                    onBlur={handleBlur('password')}
                    value={values.password}
                  />
                  {isPasswordEntered && (
                    <TouchableOpacity
                      onPress={() => setshow(!show)}
                      style={{paddingRight: wp(3)}}>
                      <Feather
                        name={!show ? 'eye-off' : 'eye'}
                        size={20}
                        color={Colors.buttoncolor}
                      />
                    </TouchableOpacity>
                  )}
                </View>
                {errors.password && touched.password && (
                  <Text style={[styles.errortxt]}>{errors.password}</Text>
                )}
              </View>
              <View style={[styles.inputView, {marginTop: wp(4)}]}>
                <Text style={styles.labelStyle}>Confirm New Password</Text>
                <View style={styles.inputViewStyle}>
                  <TextInput
                    placeholder="Password"
                    placeholderTextColor={Colors.lightgrey}
                    keyboardType="default"
                    secureTextEntry={!show2}
                    style={styles.inputStyle}
                    onChangeText={text => {
                      handleChange('repassword')(text);
                      setIsRePasswordEntered(text.length > 0); // Update isPasswordEntered state
                    }}
                    onBlur={handleBlur('repassword')}
                    value={values.repassword}
                  />
                  {isRePasswordEntered && (
                    <TouchableOpacity
                      onPress={() => setshow2(!show2)}
                      style={{paddingRight: wp(3)}}>
                      <Feather
                        name={!show2 ? 'eye-off' : 'eye'}
                        size={20}
                        color={Colors.buttoncolor}
                      />
                    </TouchableOpacity>
                  )}
                </View>
                {errors.repassword && touched.repassword && (
                  <Text style={[styles.errortxt]}>{errors.repassword}</Text>
                )}
              </View>
              <View
                style={{
                  alignSelf: 'center',
                  marginTop: wp(50),
                  marginBottom: wp(5),
                }}>
                <MainButton
                  title="UPDATE PASSWORD"
                  onPress={() => {
                    handleSubmit();
                  }}
                />
              </View>
              <Modal
                transparent={true}
                visible={confirm2}
                // onRequestClose={close1modal}
                animationType="none">
                <View
                  style={{
                    flex: 1,
                    justifyContent: 'center',
                    alignItems: 'center',
                    backgroundColor: 'rgba(0, 0, 0, 0.5)',
                  }}>
                  <ImageBackground
                    source={images.modalbackcomplete}
                    resizeMode="contain"
                    style={{
                      width: wp(95),
                      height: wp(130),
                      borderRadius: wp(8),
                      paddingBottom: wp(6),
                    }}>
                    <View style={{marginTop: wp(45)}}>
                      <Image
                        source={images.tickImage}
                        resizeMode="contain"
                        style={{
                          width: wp(28),
                          height: wp(28),
                          alignSelf: 'center',
                        }}
                      />
                    </View>
                    <View
                      style={{
                        position: 'absolute',
                        bottom: wp(30),
                        alignSelf: 'center',
                        marginHorizontal: wp(10),
                      }}>
                      <Text
                        style={{
                          fontSize: 15,
                          fontFamily: fonts.semibold,
                          color: Colors.black,
                          textAlign: 'center',
                        }}>
                        Thank You!
                      </Text>
                      <Text
                        style={{
                          fontSize: 12,
                          fontFamily: fonts.medium,
                          color: Colors.black,
                          textAlign: 'center',
                          lineHeight: 20,
                        }}>
                        Your Password update successfully!
                      </Text>
                    </View>
                  </ImageBackground>
                </View>
              </Modal>
            </ScrollView>
          </Wrapper>

          <Loader visible={isloading} />
        </View>
      )}
    </Formik>
  );
};

export default UpgradePass;

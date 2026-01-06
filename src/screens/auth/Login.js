import {
  Image,
  StyleSheet,
  Text,
  View,
  TouchableOpacity,
  BackHandler,
  TextInput,
  ScrollView,
  ToastAndroid,
  KeyboardAvoidingView,
  Platform,
} from 'react-native';
import React, { useEffect, useRef, useState } from 'react';
import { images, fonts, Colors, styles } from '../../constant/Style';

import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from 'react-native-responsive-screen';
import AntDesign from 'react-native-vector-icons/AntDesign';
import FontAwesome6 from 'react-native-vector-icons/FontAwesome6';
import Feather from 'react-native-vector-icons/Feather';
import MaterialCommunityIcons from 'react-native-vector-icons/MaterialCommunityIcons';
import MainButton from '../../components/MainButton';
import { Formik } from 'formik';
import * as yup from 'yup';
import { useDispatch, useSelector } from 'react-redux';
import {
  clearCredentials,
  rememberCredentials,
  setCredentials,
  setUser,
} from '../../redux/Auth';
import Loader from '../../components/Loader';
import { PostAPiwithFrom, PostAPiwithToken } from '../../components/ApiRoot';
import FastImage from 'react-native-fast-image';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import Toast from 'react-native-toast-message';
import { GoogleSignin, statusCodes } from '@react-native-google-signin/google-signin';

// import SplashScreen from 'react-native-splash-screen';
const Login = ({ navigation }) => {
  const dispatch = useDispatch();
  const [isloading, setIsLoading] = useState(false);
  const {
    email: savedEmail,
    password: savedPassword,
    rememberMe,
  } = useSelector(state => state.user);
  const [show, setshow] = useState(false);
  const [check, setcheck] = useState(rememberMe);
  const [isPasswordEntered, setIsPasswordEntered] = useState(false);
  const [rember, setremberme] = useState('');
  console.log('remberrrr', rember);

  // useEffect(() => {
  //   setTimeout(() => {
  //     SplashScreen.hide();
  //   }, 3000);
  // }, []);

  const toglecheck = () => {
    setcheck(!check);
  };

  const _validation = yup.object({
    email: yup
      .string()
      .email(`well that's not an email`)
      .required('please! enter your email')
      .matches(/^[^\s@]+@[^\s@]+\.[^\s@]+$/, 'Invalid email format'),
    password: yup
      .string()
      .min(8, 'Password must be at least 8 characters')
      .required('Password is required')
      .matches(
        /^(?=.*[A-Za-z])(?=.*\d)(?=.*[@$!%*#?&\-_\s])[A-Za-z\d@$!%*#?&\-_\s]{8,}$/,
        'Must contain at least 8 characters, one uppercase letter, one lowercase letter, one number, and one special character',
      ),
  });

  const LoginApi = (email, password) => {
    const formdata = new FormData();
    formdata.append('email', email);
    formdata.append('password', password);
    formdata.append('type', 'User');

    setIsLoading(true);
    PostAPiwithToken({ url: 'login' }, formdata)
      .then(res => {
        if (res.status == 'success') {
          setIsLoading(false);
          // Alert.alert('Login', res.message);

          Toast.show({
            type: 'success',
            text1: 'Success',
            text2: 'Login successful!',
            topOffset: 80,
          });
          // ToastAndroid.show('Login successful!', ToastAndroid.SHORT);
          dispatch(setUser(res.userdata));
          // console.log('my data', res)
          if (check) {
            dispatch(setCredentials({ email, password, rememberMe: check }));
          } else {
            dispatch(clearCredentials());
          }
          navigation.navigate('BottomNavigation');
        } else {
          Toast.show({
            type: 'error',
            text1: 'Error',
            text2: res.message,
            topOffset: 80,
          });
          // ToastAndroid.show(res.message, ToastAndroid.SHORT);
          setIsLoading(false);
        }
        console.log('res of register ', res.userdata);
      })
      .catch(err => {
        console.log('api error', err);
        setIsLoading(false);
      });
  };

  const SignIn = async da => {
    PostAPiwithFrom({url: 'login', email: da?.data?.user?.email, password: da?.data?.user?.id})
      .then(res => {
        Toast.show({
          type: 'success',
          text1: 'Success',
          text2: 'Your Account has been SignIn!',
          topOffset: 80,
        });
        console.log('Login Response Data', res);
        if (res.status == 'success') {
          dispatch(setUser(res.userdata));
          // navigation.navigate('Index');
        }
      })
      .catch(err => {
        console.log('err in login', err);
      });
  };
  const LoginwithGoogle = async data  => {
     const email=data?.data?.user?.email
     const password=data?.data?.user?.id

    const formdata = new FormData();
    formdata.append('email', email);
    formdata.append('password', password);
    formdata.append('type', 'User');

    setIsLoading(true);
    PostAPiwithToken({ url: 'login' }, formdata)
      .then(res => {
        if (res.status == 'success') {
          setIsLoading(false);
          SignIn(data);
          // Alert.alert('Login', res.message);

          Toast.show({
            type: 'success',
            text1: 'Success',
            text2: 'Login successful!',
            topOffset: 80,
          });
          // ToastAndroid.show('Login successful!', ToastAndroid.SHORT);
          dispatch(setUser(res.userdata));
          // console.log('my data', res)
          if (check) {
            dispatch(setCredentials({ email, password, rememberMe: check }));
          } else {
            dispatch(clearCredentials());
          }
          navigation.navigate('BottomNavigation');
        } else {
          Toast.show({
            type: 'error',
            text1: 'Error',
            text2: res.message,
            topOffset: 80,
          });
          // ToastAndroid.show(res.message, ToastAndroid.SHORT);
          setIsLoading(false);
        }
        console.log('res of register ', res.userdata);
      })
      .catch(err => {
        console.log('api error', err);
        setIsLoading(false);
      });
  };
 

  useEffect(() => {
    GoogleSignin.configure()

  }, [])
  const signInGoogle = async () => {
    try {
      await GoogleSignin.hasPlayServices();
      await GoogleSignin.signOut();
      const userInfo = await GoogleSignin.signIn();
      LoginwithGoogle(userInfo);
    } catch (error) {
      if (error.code === statusCodes.SIGN_IN_CANCELLED) {

      } else if (error.code === statusCodes.IN_PROGRESS) {
      } else if (error.code === statusCodes.Play_SERVICES_NOT_AVAILABLE) {
      } else {

      }
    }
  }


  return (
    <Formik
      initialValues={{
        email: savedEmail || '',
        password: savedPassword || '',
      }}
      validateOnMount={true}
      onSubmit={values => {
        // console.log('values', values);
        // navigation.navigate('BottomNavigation')
        LoginApi(values.email, values.password);
      }}
      validationSchema={_validation}>
      {({
        handleChange,
        handleBlur,
        handleSubmit,
        values,
        touched,
        errors,
        isValid,
        setValues,
      }) => {
        useEffect(() => {
          if (rememberMe) {
            setValues({ email: savedEmail, password: savedPassword });
          }
        }, [rememberMe, savedEmail, savedPassword, setValues]);
        const { top } = useSafeAreaInsets();
        const Wrapper = Platform.OS === 'ios' ? KeyboardAvoidingView : View;
        return (
          <View style={styles.mainContainer}>
            <Wrapper behavior="padding" style={{ flex: 1 }}>
              <ScrollView>
                <View
                  style={{
                    marginTop: wp(15),
                    alignSelf: 'center',
                    justifyContent: 'center',
                    alignItems: 'center',
                  }}>
                  <Text style={styles.LoginText}>Log In</Text>
                  <Text
                    style={[
                      styles.paraText,
                      {
                        marginHorizontal: wp(25),
                        textAlign: 'center',
                        marginTop: wp(2),
                      },
                    ]}>
                    Welcome Back, Please login to continue
                  </Text>
                </View>
                <View
                  style={{
                    justifyContent: 'center',
                    alignItems: 'center',
                    marginTop: wp(6),
                  }}>
                  <FastImage
                    source={require('../../assets/logogif.gif')}
                    resizeMode={FastImage.resizeMode.contain}
                    style={[styles.logoStyle2, { borderRadius: wp(3) }]}
                  />
                </View>

                <View style={[styles.inputView, { marginTop: wp(4) }]}>
                  <Text style={styles.labelStyle}>Email Address</Text>
                  <View style={styles.inputViewStyle}>
                    <TextInput
                      placeholder="e-mail"
                      placeholderTextColor={Colors.lightgrey}
                      keyboardType="email-address"
                      autoCapitalize="none"
                      style={styles.inputStyle}
                      onChangeText={handleChange('email')}
                      onBlur={handleBlur('email')}
                      value={values.email}
                    />
                    <MaterialCommunityIcons
                      name="email-outline"
                      size={20}
                      color={Colors.buttoncolor}
                    />
                  </View>
                  {errors.email && touched.email && (
                    <Text style={[styles.errortxt]}>{errors.email}</Text>
                  )}
                </View>
                <View style={[styles.inputView, { marginTop: wp(4) }]}>
                  <Text style={styles.labelStyle}>Password</Text>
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
                        style={{ paddingRight: wp(3) }}>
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
                <View style={styles.checkrow}>
                  <View style={{ flexDirection: 'row' }}>
                    <TouchableOpacity
                      onPress={() => {
                        toglecheck();
                      }}>
                      <AntDesign
                        name={check ? 'checksquare' : 'checksquareo'}
                        size={18}
                        color={check ? Colors.buttoncolor : 'grey'}
                      />
                    </TouchableOpacity>

                    <View style={{}}>
                      <Text
                        style={{
                          fontSize: 12,
                          color: Colors.lightblack,
                          fontFamily: fonts.medium,
                          paddingLeft: wp(1),
                        }}>
                        Remember Me{' '}
                      </Text>
                    </View>
                  </View>

                  <TouchableOpacity
                    onPress={() => navigation.navigate('Forget')}
                    style={{ marginLeft: wp(3) }}>
                    <Text
                      style={[
                        styles.textStyle,
                        {
                          color: Colors.buttoncolor,
                          fontSize: 12,
                          fontFamily: fonts.bold,
                        },
                      ]}>
                      Forgot Password?
                    </Text>
                  </TouchableOpacity>
                </View>

                <View style={{ marginTop: wp(20) }}>
                  <MainButton
                    title="LOG IN"
                    onPress={() => {
                      handleSubmit();
                    }}
                  />
                </View>
                 <View
                style={{
                  flexDirection: 'row',
                  justifyContent: 'space-evenly',
                  alignItems: 'center',
                  marginHorizontal: wp(12),
                  marginTop: wp(3),
                }}>
                <View
                  style={{
                    width: wp(30),
                    height: wp(0.4),
                    backgroundColor: Colors.grey,
                  }}></View>
                <Text
                  style={{
                    fontSize: 14,
                    fontFamily: fonts.regular,
                    color: Colors.black,
                  }}>
                  OR
                </Text>
                <View
                  style={{
                    width: wp(30),
                    height: wp(0.4),
                    backgroundColor: Colors.grey,
                  }}></View>
              </View>
                <TouchableOpacity
                  onPress={() => signInGoogle()}
                  style={[styles.singpassbutton, { flexDirection: 'row' }]}>
                  <Image source={images.google} resizeMode='contain' style={{ width: wp(5), height: wp(5), marginRight: wp(2) }} />

                  <Text style={[styles.titleText, { color: Colors.black }]}>
                    Google
                  </Text>
                </TouchableOpacity>
                <View style={[styles.bottomView, { marginTop: wp(4) }]}>
                  <Text style={styles.bottomText}>Don’t have an account?</Text>
                  <TouchableOpacity
                    activeOpacity={0.4}
                    onPress={() => navigation.navigate('SignUp')}>
                    <Text
                      style={[
                        styles.bottomText,
                        { color: Colors.buttoncolor, fontFamily: fonts.bold },
                      ]}>
                      {' '}
                      Sign Up
                    </Text>
                  </TouchableOpacity>
                </View>
              </ScrollView>
            </Wrapper>

            <Loader visible={isloading} />
          </View>
        );
      }}
    </Formik>
  );
};

export default Login;

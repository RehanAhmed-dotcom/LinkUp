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
  Platform,
  KeyboardAvoidingView,
} from 'react-native';
import React, {useState} from 'react';
import Toast from 'react-native-toast-message';
import Header from '../../components/Header';
import {images, fonts, Colors, styles} from '../../constant/Style';

import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from 'react-native-responsive-screen';
import MaterialCommunityIcons from 'react-native-vector-icons/MaterialCommunityIcons';
import MainButton from '../../components/MainButton';
import {Formik} from 'formik';
import * as yup from 'yup';
import Loader from '../../components/Loader';
import {PostAPiwithToken} from '../../components/ApiRoot';
import {
  SafeAreaInsetsContext,
  useSafeAreaInsets,
} from 'react-native-safe-area-context';
const Forget = ({navigation}) => {
  const _validation = yup.object({
    email: yup
      .string()
      .email(`well that's not an email`)
      .required('please! enter your email')
      .matches(/^[^\s@]+@[^\s@]+\.[^\s@]+$/, 'Invalid email format'),
  });
  const [isloading, setIsLoading] = useState(false);

  const _apiforget = (email: string) => {
    const formdata = new FormData();
    formdata.append('email', email);
    setIsLoading(true);
    PostAPiwithToken({url: 'forgot'}, formdata)
      .then(res => {
        setIsLoading(false);

        if (res.status == 'success') {
          // Alert.alert('Login', res.message);
          navigation.navigate('Verification', {email});
          Toast.show({
            type: 'success',
            text1: 'Success',
            text2: res.message,
            topOffset: 80,
          });
          // ToastAndroid.show(
          //   'Verification code sent to your email!',
          //   ToastAndroid.SHORT,
          // );
          console.log('first,', res);
        } else {
          Toast.show({
            type: 'error',
            text1: 'email error!',
            text2: 'enter valid email address',
            topOffset: 80,
          });
          // ToastAndroid.show(
          //   'We can not find a user with that e-mail address!',
          //   ToastAndroid.SHORT,
          // );
          setIsLoading(false);
        }
        // console.log('res of forgot ', res);
      })
      .catch(err => {
        console.log('api error', err);
        setIsLoading(false);
      });
  };
  const {top} = useSafeAreaInsets();
  const Wrapper = Platform.OS === 'ios' ? KeyboardAvoidingView : View;
  return (
    <Formik
      initialValues={{
        email: '',
      }}
      validateOnMount={true}
      onSubmit={values => {
        // console.log('values', values);
        _apiforget(values.email);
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
      }) => (
        <View
          style={[
            styles.mainContainer,
            {marginTop: Platform.OS == 'ios' ? top : 0},
          ]}>
          <Header head="Forgot Password" onPress={() => navigation.goBack()} />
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
                  To reset your password, you need your email or mobile number
                  that can be authenticated
                </Text>
              </View>
              <View style={[styles.inputView, {marginTop: wp(22)}]}>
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
              <View
                style={{
                  alignSelf: 'center',
                  marginTop: wp(60),
                  marginBottom: wp(5),
                }}>
                <MainButton
                  title="SEND"
                  onPress={() => {
                    handleSubmit();
                  }}
                />
              </View>
            </ScrollView>
          </Wrapper>

          <Loader visible={isloading} />
        </View>
      )}
    </Formik>
  );
};

export default Forget;

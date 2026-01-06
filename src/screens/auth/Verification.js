import {
  Image,
  StyleSheet,
  Text,
  View,
  TouchableOpacity,
  ToastAndroid,
  TextInput,
  ScrollView,
  Platform,
  KeyboardAvoidingView,
} from 'react-native';
import React, {useEffect, useState} from 'react';
import Header from '../../components/Header';
import {images, fonts, Colors, styles} from '../../constant/Style';

import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from 'react-native-responsive-screen';
import AntDesign from 'react-native-vector-icons/AntDesign';
import MainButton from '../../components/MainButton';
import {
  CodeField,
  Cursor,
  useBlurOnFulfill,
  useClearByFocusCell,
} from 'react-native-confirmation-code-field';
import Loader from '../../components/Loader';
import {PostAPiwithToken} from '../../components/ApiRoot';
import Toast from 'react-native-toast-message';
import {
  SafeAreaInsetsContext,
  useSafeAreaInsets,
} from 'react-native-safe-area-context';

const CELL_COUNT = 4;

const Verification = ({navigation, route}) => {
  const {email} = route.params;

  const [isloading, setIsLoading] = useState(false);

  const [counter, setcounter] = useState(60);
  const [refresh, setRefresh] = useState(false);
  const [value, setValue] = useState('');
  const ref = useBlurOnFulfill({value, cellCount: CELL_COUNT});
  const [props, getCellOnLayoutHandler] = useClearByFocusCell({
    value,
    setValue,
  });
  useEffect(() => {
    const timer =
      counter > 0 && setInterval(() => setcounter(counter - 1), 1000);
    return () => clearInterval(timer);
  }, [counter]);

  const verifyApi = async () => {
    setIsLoading(true);

    const response = await fetch(
      'https://racinggamesapk.net/linkupmobileapp/api/confirm-code',
      {
        method: 'POST',
        headers: {
          Accept: 'application/json',
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          pin: value,
          email,
        }),
      },
    )
      .then(response => response.json())
      .then(response => {
        setIsLoading(false);

        console.log('response', response);
        if (response.status == 'success') {
          navigation.navigate('UpgradePass', {value, email});
        } else {
          Toast.show({
            type: 'error',
            text1: 'Error',
            text2: 'Incorrect code, please try again!',
            topOffset: 80,
          });
          // ToastAndroid.show(
          //   'Incorrect code, please try again!',
          //   ToastAndroid.SHORT,
          // );
        }
      })
      .catch(error => {
        setIsLoading(false);
        console.error('Error:', error);
        Toast.show({
          type: 'error',
          text1: 'Error',
          text2: 'An error occurred. Please try again later.',
          topOffset: 80,
        });
        // ToastAndroid.show(
        //   'An error occurred. Please try again later.',
        //   ToastAndroid.SHORT,
        // );
      });
  };
  const _apiresend = () => {
    const formdata = new FormData();
    formdata.append('email', email);
    setIsLoading(true);
    PostAPiwithToken({url: 'forgot'}, formdata)
      .then(res => {
        setIsLoading(false);

        if (res.status == 'success') {
          setcounter(60);
          Toast.show({
            type: 'success',
            text1: 'Success',
            text2: 'Verification code resent to your email!',
            topOffset: 80,
          });
          // Alert.alert('Login', res.message);
          // ToastAndroid.show(
          //   'Verification code resent to your email!',
          //   ToastAndroid.SHORT,
          // );
        } else {
          Toast.show({
            type: 'error',
            text1: 'Error',
            text2: 'We can not find a user with that e-mail address!',
            topOffset: 80,
          });
          // ToastAndroid.show(
          //   'We can not find a user with that e-mail address!',
          //   ToastAndroid.SHORT,
          // );
          setIsLoading(false);
        }
        console.log('res of forgot ', res);
      })
      .catch(err => {
        console.log('api error', err);
        setIsLoading(false);
      });
  };
  const {top} = useSafeAreaInsets();

  const Wrapper = Platform.OS === 'ios' ? KeyboardAvoidingView : View;
  return (
    <View
      style={[
        styles.mainContainer,
        {marginTop: Platform.OS == 'ios' ? top : 0},
      ]}>
      <Header head="Verification" onPress={() => navigation.goBack()} />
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
              Enter the security code we sent to your Email Address {email}
            </Text>
          </View>
          <View style={[styles.pinView, {marginTop: wp(28)}]}>
            <CodeField
              ref={ref}
              {...props}
              value={value}
              onChangeText={setValue}
              cellCount={CELL_COUNT}
              rootStyle={styles.codeFieldRoot}
              keyboardType="number-pad"
              textContentType="oneTimeCode"
              renderCell={({index, symbol, isFocused}) => (
                <Text
                  key={index}
                  style={[styles.cell, isFocused && styles.focusCell]}
                  onLayout={getCellOnLayoutHandler(index)}>
                  {symbol || (isFocused ? <Cursor /> : null)}
                </Text>
              )}
            />
          </View>
          {counter == 0 ? (
            <View style={styles.counterContainer}>
              <Text style={styles.resendPrompt}>
                If you did not receive the code, please
              </Text>
              <TouchableOpacity
                onPress={() => _apiresend()}
                style={[styles.counterresend, {}]}>
                <Text style={[styles.counter_txt, {color: Colors.buttoncolor}]}>
                  Resend
                </Text>
                <AntDesign
                  name="right"
                  size={12}
                  style={{color: Colors.blue, marginLeft: wp(1)}}
                />
              </TouchableOpacity>
            </View>
          ) : (
            <View style={[styles.counter, {marginRight: wp(7)}]}>
              <Text style={styles.counter_txt}>{'0:' + counter}</Text>
            </View>
          )}
          <View
            style={{
              alignSelf: 'center',
              marginTop: wp(50),
              marginBottom: wp(5),
            }}>
            <MainButton title="VERIFY" onPress={() => verifyApi()} />
          </View>
        </ScrollView>
      </Wrapper>
      <Loader visible={isloading} />
    </View>
  );
};

export default Verification;

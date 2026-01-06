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
  ToastAndroid,
  Platform,
  KeyboardAvoidingView,
  Alert,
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
import Loader from '../../components/Loader';
import {useSelector} from 'react-redux';
import {Formik} from 'formik';
import * as Yup from 'yup';
import {useSafeAreaInsets} from 'react-native-safe-area-context';
import Toast from 'react-native-toast-message';
const ChangePassword = ({navigation}) => {
  const user = useSelector(state => state.user.user);
  console.log('my data', user);

  const [isloading, setIsLoading] = useState(false);

  const [show, setshow] = useState(false);
  const [show2, setshow2] = useState(false);
  const [show3, setshow3] = useState(false);

  const [confirm2, setconfirm2] = useState(false);

  useEffect(() => {
    if (confirm2) {
      const timer = setTimeout(() => {
        setconfirm2(false);
        navigation.navigate('Settings');
      }, 4000);

      return () => clearTimeout(timer);
    }
  }, [confirm2]);

  const validationSchema = Yup.object().shape({
    oldPassword: Yup.string().required('Enter Old Password'),
    newPassword: Yup.string()
      .min(8, 'Minimum 8 characters')
      .required('Enter New Password'),
    confirmPassword: Yup.string()
      .oneOf([Yup.ref('newPassword'), null], 'Passwords do not match')
      .required('Confirm New Password'),
  });

  const ChangePassApi = async values => {
    const token = user.api_token;
    setIsLoading(true);
    try {
      const response = await fetch(
        'https://linkupbb.com/app/api/change-password',
        {
          method: 'POST',
          headers: {
            Accept: 'application/json',
            'Content-Type': 'application/json',
            Authorization: `Bearer ${token}`,
          },
          body: JSON.stringify({
            old_password: values.oldPassword,
            password: values.newPassword,
            password_confirmation: values.confirmPassword,
          }),
        },
      );
      const jsonResponse = await response.json();
      console.log('JSON resp', jsonResponse);
      if (jsonResponse.status === 'success') {
        setIsLoading(false);
        // dispatch(setUser(jsonResponse.userdata));
        setconfirm2(true);
        Toast.show({
          type: 'success',
          text1: 'Success',
          text2: 'Password changed successfully!',
          topOffset: 80,
        });
        // ToastAndroid.show('Password changed successfully!', ToastAndroid.SHORT);
      } else {
        setIsLoading(false);
        if (jsonResponse.message.old_password) {
          Alert.alert('Error', jsonResponse.message.old_password[0]);
        } else if (jsonResponse.message.password) {
          Alert.alert('Error', jsonResponse.message.password[0]);
        }
        // Toast.show({
        //   type: 'error',
        //   text1: 'Error',
        //   text2: 'Old password is incorrect!',
        //   topOffset: 80,
        // });
        // ToastAndroid.show('Old password is incorrect!', ToastAndroid.SHORT);
      }
    } catch (error) {
      setIsLoading(false);
      console.error('error', error);
    }
  };
  const {top} = useSafeAreaInsets();
  const Wrapper = Platform.OS === 'ios' ? KeyboardAvoidingView : View;
  return (
    <View style={[styles.mainContainer, {marginTop: top}]}>
      <Header head="Change Password" onPress={() => navigation.goBack()} />
      <Wrapper behavior="padding" style={{flex: 1}}>
        <ScrollView showsVerticalScrollIndicator={false}>
          <Formik
            initialValues={{
              oldPassword: '',
              newPassword: '',
              confirmPassword: '',
            }}
            validationSchema={validationSchema}
            onSubmit={ChangePassApi}>
            {({
              handleChange,
              handleBlur,
              handleSubmit,
              values,
              errors,
              touched,
            }) => (
              <>
                <View
                  style={{
                    justifyContent: 'center',
                    alignItems: 'center',
                    marginTop: wp(6),
                  }}>
                  <View
                    style={{
                      borderBottomWidth: 1,
                      borderBottomColor: Colors.grey,
                      paddingBottom: wp(2),
                    }}>
                    <Image
                      source={images.changepassPIc}
                      resizeMode="cover"
                      style={{
                        justifyContent: 'center',
                        alignItems: 'center',
                        opacity: 0.9,
                        width: wp(35),
                        height: wp(35),
                        borderRadius: wp(18),
                        alignSelf: 'center',
                      }}
                    />
                  </View>
                </View>
                <View style={[styles.inputView, {marginTop: wp(13)}]}>
                  <Text style={styles.labelStyle}>Old Password</Text>
                  <View style={styles.inputViewStyle}>
                    <TextInput
                      placeholder="Password"
                      placeholderTextColor={Colors.lightgrey}
                      keyboardType="default"
                      secureTextEntry={!show}
                      style={styles.inputStyle}
                      value={values.oldPassword}
                      onChangeText={handleChange('oldPassword')}
                      onBlur={handleBlur('oldPassword')}
                    />
                    {values.oldPassword && (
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
                  {errors.oldPassword && touched.oldPassword && (
                    <Text style={styles.errortxt}>{errors.oldPassword}</Text>
                  )}
                </View>
                <View style={[styles.inputView, {marginTop: wp(4)}]}>
                  <Text style={styles.labelStyle}>New Password</Text>
                  <View style={styles.inputViewStyle}>
                    <TextInput
                      placeholder="Password"
                      placeholderTextColor={Colors.lightgrey}
                      keyboardType="default"
                      secureTextEntry={!show2}
                      style={styles.inputStyle}
                      value={values.newPassword}
                      onChangeText={handleChange('newPassword')}
                      onBlur={handleBlur('newPassword')}
                    />
                    {values.newPassword && (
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
                  {errors.newPassword && touched.newPassword && (
                    <Text style={styles.errortxt}>{errors.newPassword}</Text>
                  )}
                </View>
                <View style={[styles.inputView, {marginTop: wp(4)}]}>
                  <Text style={styles.labelStyle}>Confirm New Password</Text>
                  <View style={styles.inputViewStyle}>
                    <TextInput
                      placeholder="Password"
                      placeholderTextColor={Colors.lightgrey}
                      keyboardType="default"
                      secureTextEntry={!show3}
                      style={styles.inputStyle}
                      value={values.confirmPassword}
                      onChangeText={handleChange('confirmPassword')}
                      onBlur={handleBlur('confirmPassword')}
                    />
                    {values.confirmPassword && (
                      <TouchableOpacity
                        onPress={() => setshow3(!show3)}
                        style={{paddingRight: wp(3)}}>
                        <Feather
                          name={!show3 ? 'eye-off' : 'eye'}
                          size={20}
                          color={Colors.buttoncolor}
                        />
                      </TouchableOpacity>
                    )}
                  </View>
                  {errors.confirmPassword && touched.confirmPassword && (
                    <Text style={styles.errortxt}>
                      {errors.confirmPassword}
                    </Text>
                  )}
                </View>
                <View
                  style={{
                    alignSelf: 'center',
                    marginTop: wp(14),
                    marginBottom: wp(5),
                  }}>
                  <MainButton title="UPDATE" onPress={handleSubmit} />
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
                          Your Password Updated successfully!
                        </Text>
                      </View>
                    </ImageBackground>
                  </View>
                </Modal>
              </>
            )}
          </Formik>
        </ScrollView>
      </Wrapper>
      <Loader visible={isloading} />
    </View>
  );
};

export default ChangePassword;

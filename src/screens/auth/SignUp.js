import {
  Image,
  StyleSheet,
  Text,
  View,
  TouchableOpacity,
  Linking,
  TextInput,
  ScrollView,
  ToastAndroid,
  Platform,
  KeyboardAvoidingView,
} from 'react-native';
import React, { useEffect, useRef, useState } from 'react';
import { images, fonts, Colors, styles } from '../../constant/Style';

import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from 'react-native-responsive-screen';
import AntDesign from 'react-native-vector-icons/AntDesign';
import FontAwesome6 from 'react-native-vector-icons/FontAwesome';
import Feather from 'react-native-vector-icons/Feather';
import Octicons from 'react-native-vector-icons/Octicons';
import MainButton from '../../components/MainButton';
import MaterialCommunityIcons from 'react-native-vector-icons/MaterialCommunityIcons';
import ImageCropPicker from 'react-native-image-crop-picker';

import { Formik } from 'formik';
import * as yup from 'yup';
import { useDispatch } from 'react-redux';
import { setUser } from '../../redux/Auth';
import { PostAPiwithFrom, PostAPiwithToken } from '../../components/ApiRoot';
import Loader from '../../components/Loader';
import Toast from 'react-native-toast-message';
import { GoogleSignin, statusCodes } from '@react-native-google-signin/google-signin';

import PhoneInput from 'react-native-phone-number-input';
import DocumentPicker from 'react-native-document-picker';
import FileViewer from 'react-native-file-viewer';


// import SplashScreen from 'react-native-splash-screen';
const SignUp = ({ navigation, route }) => {
  // const { type } = route.params;

  // console.log('typeeeeeeeee', type)

  const dispatch = useDispatch();

  const [isloading, setIsLoading] = useState(false);

  const [show, setshow] = useState(false);
  const [show2, setshow2] = useState(false);

  const [check, setcheck] = useState(false);
  const [isPasswordEntered, setIsPasswordEntered] = useState(false);
  const [isRePasswordEntered, setIsRePasswordEntered] = useState(false);
  const [documents, setDocuments] = useState([]);

  console.log('docccccccument', documents)

  const [value, setValue] = useState('');
  const [formattedValue, setFormattedValue] = useState('');
  const phoneInput = useRef(null);

  // useEffect(() => {
  //   setTimeout(() => {
  //     SplashScreen.hide();
  //   }, 3000);
  // }, []);
  const toglecheck = () => {
    setcheck(!check);
  };

  const [image, setimage] = useState();

  const upload = async setFieldValue => {
    try {
      const image = await ImageCropPicker.openPicker({
        width: 400,
        height: 400,
        cropping: true,
        compressImageQuality: 1,
      });
      console.log('image', image);
      if (image && image.path) {
        setFieldValue('image', image.path); // Update Formik field 'image' with the selected image path
      } else {
        console.error('No image path found');
      }
    } catch (error) {
      console.error('Error picking image:', error);
    }
  };

 
  const _validationSchema = yup.object({
    fullname: yup.string().required('Fullname is required.'),
    // username: yup.string().required('Username is required'),
    // .min(5, ('Username must be at least 5 characters long'))
    // .max(20, ('Username cannot be more than 20 characters long'))
    // .matches(
    //     /^[a-z0-9_\-]+$/,
    //     ('Username must only contain lowercase letters numbers underscores or dashes'),
    // ),
    email: yup
      .string()
      .email(`well that's not an email`)
      .required('Please! enter your email')
      .matches(/^[^\s@]+@[^\s@]+\.[^\s@]+$/, 'Invalid email format'),
    password: yup
      .string()
      .min(8, 'Password must be at least 8 characters')
      .required('Password is required')
      .matches(
        /^(?=.*[A-Za-z])(?=.*\d)(?=.*[@$!%*#?&\-_\s])[A-Za-z\d@$!%*#?&\-_\s]{8,}$/,
        'Must contain at least 8 characters, one uppercase letter, one lowercase letter, one number, and one special character',
      ),
    repassword: yup
      .string()
      .oneOf([yup.ref('password'), null], 'Passwords must match')
      .required('Please confirm your password'),
    // image: yup.string().required('Please select an image'),
    mobile: yup.string().required('Mobile number is required'),

    address: yup.string().required('Address  is required'),

    terms: yup
      .boolean()
      .oneOf([true], 'You must accept the terms and conditions')
      .required('You must accept the terms and conditions'),
    // document: yup
    //   .array()
    //   .min(1, 'Please upload a document') // This checks for at least one document
    //   .required('Please upload a document') // This ensures it is required
    //   .test(
    //     'fileType',
    //     'Unsupported file format. Only PDF, PNG, or JPG files are allowed.',
    //     value => value && value.every(file =>
    //       ['application/pdf', 'image/png', 'image/jpeg'].includes(file.type))
    //   )
    //   .test(
    //     'fileSize',
    //     'File size is too large. Maximum size allowed is 5MB.',
    //     value => value && value.every(file => file.size <= 5 * 1024 * 1024)
    //   ),

  });

  // const _registerAPI = (
  //   fullname,
  //   username,
  //   email,
  //   password,
  //   repassword,
  //   mobile,
  //   address,
  //   image,
  //   documents

  // ) => {
  //   const formdata = new FormData();
  //   formdata.append('fullname', fullname);
  //   formdata.append('username', username); 
  //   formdata.append('email', email);
  //   formdata.append('password', password);
  //   formdata.append('password_confirmation', repassword);
  //   formdata.append('phone_no', mobile);
  //   formdata.append('location', address);
  //   formdata.append('type', 'User');
  
    
  //   if (image) {
  //     formdata.append('image', {
  //       uri: image,
  //       type: 'image/jpeg',
  //       name: `image${new Date().getTime()}.jpg`,
  //     });
  //   }
  
  
  //   setIsLoading(true);
  
  //   PostAPiwithFrom({ url: 'register' }, formdata)
  //     .then(res => {
  //       setIsLoading(false);
  //       if (res.status === 'success') {
  //         dispatch(setUser(res.userdata));
  //         Toast.show({
  //           type: 'success',
  //           text1: 'Success',
  //           text2: 'Your Account has been created!',
  //           topOffset: 80,
  //         });
  //         console.log('Registration successful:', res);
  //       } else {
  //         Toast.show({
  //           type: 'error',
  //           text1: 'Error',
  //           text2: res.message.email || res.message,
  //           topOffset: 80,
  //         });
  //         console.log('Registration error:', res);
  //       }
  //     })
  //     .catch(err => {
  //       console.log('API error:', err);
  //       setIsLoading(false);
  //     });
  // };


  const _registerAPI = (
    fullname,
    // username,
    email,
    password,
    repassword,
    mobile,
    address,
    image,
    // document,
  ) => {
    const formdata = new FormData();
    formdata.append('fullname', fullname);
    // formdata.append('username', username);
    formdata.append('email', email);
    formdata.append('password', password);
    formdata.append('password_confirmation', repassword);
    formdata.append('phone_no', mobile);
    formdata.append('location', address);
    formdata.append('type', 'User');

    {
      image &&
        formdata.append('image', {
          uri: image,
          type: 'image/jpeg',
          name: `image${new Date()}.jpg`,
        });
    }
    // if (document) {
    //   document.forEach((doc) => {
    //     formdata.append(`documents[]`, {
    //       uri: doc.uri,
    //       type: doc.type,
    //       name: doc.name,
    //     });
    //   });
    // }
    setIsLoading(true);

    PostAPiwithToken({ url: 'register' }, formdata)


      .then(res => {
        setIsLoading(false);

        console.log('response data-------', res);
        if (res.status == 'success') {
          setIsLoading(false);

          Toast.show({
            type: 'success',
            text1: 'Success',
            text2: res.message,
            topOffset: 80,
          });
          console.log('mydata', res);
          dispatch(setUser(res.userdata));
          navigation.dispatch(StackActions.replace('BottomNavigation'));
          // navigation.navigate('Login_P');

        } else {
          setIsLoading(false);

          Toast.show({
            type: 'error',
            text1: 'Error',
            text2: res.message.email
              ? res?.message?.email
              : res.message?.email
                ? res.message?.email
                : res.message,
            topOffset: 80,
          });
        }
        console.log('res of register ', res);
        setIsLoading(false);
      })
      .catch(err => {
        console.log('api error', err);
        setIsLoading(false);
      });
  };

  const SignIn = async da => {
    PostAPiwithFrom({ url: 'login', email: da.user.email, password: da.user.id })
      .then(res => {
        AndroidToast(res.message);
        console.log('Login Response Data', res);
        if (res.status == 'success') {
          // dispatch(setUser(res.userdata));
          navigation.navigate('Index');
          navigation.navigate('CompleteProfile_U',{response:res.userdata});
        }
      })
      .catch(err => {
        console.log('err in login', err);
      });
  };

  const registerGoogle = async data => {
    console.log('dataaaaaaaaaaa', data)
    setIsLoading(true);
    const formdata = new FormData();
    formdata.append('fullname', data?.data?.user?.name),
      formdata.append('username', null),
      formdata.append('email', data?.data.user?.email),
      formdata.append('password', data?.data?.user?.id),
      formdata.append('password_confirmation', data?.data?.user?.id),
      formdata.append('phone_no', null);
    formdata.append('location', null);
    formdata.append('type', 'User');
    if (data?.data?.user?.photo) {
      formdata.append('image', {
        uri: data?.data?.user?.photo,
        type: 'image/jpeg',
        name: `image${new Date().getTime()}.jpg`, // Ensure unique name
      });
    }
    PostAPiwithFrom({ url: 'register' }, formdata)
      .then(res => {
        setIsLoading(false);
        console.log('SingIn response', res);
        if (res.status === 'error') {
          // Safely check if `res.message` and its properties exist
          if (res.message?.email === 'The email has already been taken.') {
            SignIn(data);
          } else {
            // Show toast with a relevant error message
            Toast.show({
              type: 'error',
              text1: 'Error',
              text2: res.message?.email || res.message?.fullname || 'Something went wrong!',
              topOffset: 80,
            });
          }
        } else if (res.status === 'success') {
          Toast.show({
            type: 'success',
            text1: 'Success',
            text2: 'Your Account has been created!',
            topOffset: 80,
          });
          navigation.navigate('CompleteProfile_U',{response:res.userdata});
          
        }
      })
      .catch(err => {
        console.log('err in register', err);
        setIsLoading(false);

        Toast.show({
          type: 'error',
          text1: 'Error',
          text2: res.message.fullname
            ? res.message.fullname
            : res.message.email
              ? res.message.email
              : res.message.email
                ? res.message.email
                : res.message,
          topOffset: 80,
        });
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
      registerGoogle(userInfo);
    } catch (error) {
      if (error.code === statusCodes.SIGN_IN_CANCELLED) {

      } else if (error.code === statusCodes.IN_PROGRESS) {
      } else if (error.code === statusCodes.Play_SERVICES_NOT_AVAILABLE) {
      } else {

      }
    }
  }
  const handleSingpassSignUp = () => {
    Linking.openURL('https://www.singpass.gov.sg'); // Replace with the actual Singpass URL if different
  };
  const Wrapper = Platform.OS === 'ios' ? KeyboardAvoidingView : View;
  return (
    <Formik
      initialValues={{
        fullname: '',
        // username: '',
        email: '',
        password: '',
        repassword: '',
        mobile: '',
        address: '',
        // image: '',
        // document: '',
        // document: [],
        terms: false,
      }}
      validateOnMount={true}
      onSubmit={values => {
        // console.log('values', values);
        // navigation.navigate('AddServices_P')
        _registerAPI(
          values.fullname,
          // values.username,
          values.email,
          values.password,
          values.repassword,
          values.mobile,
          values.address,
          values.image,
          // values.document
        );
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
        setFieldValue,
      }) => (
        <View style={styles.mainContainer}>
          <Wrapper behavior="padding" style={{ flex: 1 }}>
            <ScrollView>
              {/* <TouchableOpacity
                onPress={() => dispatch(setService2(null))}
                style={{
                  marginTop: Platform.OS == 'ios' ? top : wp(4),
                  marginLeft: wp(4),
                  width: wp(10),
                }}>
                <AntDesign name="left" size={22} color={Colors.black} />
              </TouchableOpacity> */}
              <View
                style={{
                  justifyContent: 'center',
                  alignItems: 'center',
                  marginTop: wp(6),
                }}>
                <TouchableOpacity onPress={() => upload(setFieldValue)}>
                  <Image
                    source={values.image ? { uri: values.image } : images.avatar}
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
                </TouchableOpacity>
                {/* {errors.image && touched.image && (
                                <Text style={[styles.imageerr]}>{errors.image}</Text>
                            )} */}
              </View>
              <View
                style={{
                  marginTop: wp(7),
                  alignSelf: 'center',
                  justifyContent: 'center',
                  alignItems: 'center',
                }}>
                <Text style={styles.LoginText}>Hello User!</Text>
                <Text style={styles.paraText}>
                  Signup for better Experience
                </Text>
              </View>
              <View style={[styles.inputView, { marginTop: wp(6) }]}>
                <Text style={styles.labelStyle}>Full Name</Text>
                <View style={styles.inputViewStyle}>
                  <TextInput
                    placeholder="FullName"
                    placeholderTextColor={Colors.lightgrey}
                    keyboardType="default"
                    style={styles.inputStyle}
                    onChangeText={handleChange('fullname')}
                    onBlur={handleBlur('fullname')}
                    value={values.fullname}
                  />
                  {/* <FontAwesome6 name='user' size={18} color={Colors.buttoncolor} /> */}
                </View>
                {errors.fullname && touched.fullname && (
                  <Text style={[styles.errortxt]}>{errors.fullname}</Text>
                )}
              </View>
              {/* <View style={[styles.inputView, { marginTop: wp(6) }]}>
                <Text style={styles.labelStyle}>User Name</Text>
                <View style={styles.inputViewStyle}>
                  <TextInput
                    placeholder="username"
                    placeholderTextColor={Colors.lightgrey}
                    keyboardType="default"
                    style={styles.inputStyle}
                    onChangeText={handleChange('username')}
                    onBlur={handleBlur('username')}
                    value={values.username}
                    autoCapitalize="none"
                  />
                </View>
                {errors.username && touched.username && (
                  <Text style={[styles.errortxt]}>{errors.username}</Text>
                )}
              </View> */}
              <View style={[styles.inputView, { marginTop: wp(4) }]}>
                <Text style={styles.labelStyle}>Email Address</Text>
                <View style={styles.inputViewStyle}>
                  <TextInput
                    placeholder="e-mail"
                    placeholderTextColor={Colors.lightgrey}
                    keyboardType="email-address"
                    style={styles.inputStyle}
                    autoCapitalize="none"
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
              {/* <View style={[styles.inputView, { marginTop: wp(4) }]}>
                <Text style={styles.labelStyle}>Document</Text>
                <View style={{
                  alignItems: 'center',
                  width: wp(90),
                  borderRadius: wp(2),
                  backgroundColor: Colors.white,
                  alignSelf: 'center',
                  paddingLeft: wp(3),
                  flexDirection: 'row',
                  paddingVertical: wp(3),
                  elevation: 2,
                }}>
                  <FlatList
                    data={documentWithFooter}
                    numColumns={3}
                    keyExtractor={(item, index) => index.toString()}
                    renderItem={({ item, index }) => (
                      item.isFooter ? (
                        <TouchableOpacity style={{
                          flexDirection: 'row',
                          alignItems: 'center',
                          backgroundColor: Colors.buttoncolor,
                          justifyContent: documentWithFooter.length === 0 ? 'center' : 'flex-start',
                          borderRadius: wp(2),
                          paddingHorizontal: wp(2),
                          paddingVertical: wp(1.5),
                        }} onPress={pickDocument}>
                          <Image source={images.pngImg} resizeMode='contain' style={{ width: wp(6), height: wp(6), marginRight: wp(2), tintColor: 'white' }} />
                          <Image source={images.jpgImg} resizeMode='contain' style={{ width: wp(6), height: wp(6), marginRight: wp(2), tintColor: 'white' }} />
                          <Image source={images.pdfImg} resizeMode='contain' style={{ width: wp(6), height: wp(6), tintColor: 'white' }} />
                        </TouchableOpacity>
                      ) : (
                        <View style={{
                          backgroundColor: Colors.buttoncolor,
                          paddingHorizontal: wp(2),
                          paddingVertical: wp(1.5),
                          borderRadius: wp(2),
                          marginRight: wp(2),
                          marginBottom: wp(2),
                          alignItems: 'center',
                          position: 'relative',
                        }}>
                          <TouchableOpacity onPress={() => openDocument(item.uri)}>
                            <Text style={{ fontSize: 14, color: 'black', alignSelf: 'center' }}>
                              {item.name.length > 9 ? item.name.slice(0, 9) + '...' : item.name}
                            </Text>
                          </TouchableOpacity>
                          <TouchableOpacity
                            onPress={() => deleteDocument(index)}
                            style={{
                              position: 'absolute',
                              top:wp(-1),
                              right: wp(-0.3),
                              borderRadius:100,
                              backgroundColor:'white',
                              elevation:4,
                              padding:1
                            }}
                          >
                            <AntDesign name='close' size={14} color={Colors.buttoncolor}/>
                          </TouchableOpacity>
                        </View>
                      )
                    )}
                    showsHorizontalScrollIndicator={false}
                  />
                </View>
                {errors.document && touched.document && (
                  <Text style={styles.errortxt}>{errors.document}</Text>
                )}
              </View> */}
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
              <View style={[styles.inputView, { marginTop: wp(4) }]}>
                <Text style={styles.labelStyle}>Confirm Password</Text>
                <View style={styles.inputViewStyle}>
                  <TextInput
                    placeholder="Confirm Password"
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
                      style={{ paddingRight: wp(3) }}>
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
              <View style={[styles.inputView, { marginTop: wp(4) }]}>
                <Text style={styles.labelStyle}>Contact Number</Text>
                <View style={{ width: wp(90), justifyContent: 'center', alignItems: 'center', alignSelf: 'center', backgroundColor: 'white' }}>
                  {/* <TouchableOpacity style={{ flexDirection: 'row', alignItems: 'center' }} onPress={() => setshowCountryPicker(true)}>
                    <CountryPicker
                      countryCode={countryCode}
                      withFlag
                      withFilter
                      withCallingCode
                      withAlphaFilter
                      withEmoji
                      withModal
                      visible={showCountryPicker}
                      onSelect={(country) => {
                        setCountryCode(country.cca2);
                        setCallingCode(country.callingCode[0]);
                        setshowCountryPicker(false);
                      }}
                      onClose={() => setshowCountryPicker(false)}
                    />
                    <Text style={{ fontSize: 16, color: Colors.black, marginRight: wp(1), marginLeft: wp(-2) }}>+{callingCode}</Text>
                  </TouchableOpacity> */}
                  {/* <TouchableOpacity onPress={() => setshowCountryPicker(true)} style={{ }}>
                    <AntDesign name='down' size={18} color="#1A1E25" />
                  </TouchableOpacity> */}
                  {/* <TextInput
                    placeholder="Number"
                    placeholderTextColor={Colors.lightgrey}
                    keyboardType="number-pad"
                    style={[styles.inputStyle, { width: wp(53) }]}
                    onChangeText={handleChange('mobile')}
                    onBlur={handleBlur('mobile')}
                    value={values.mobile}
                  /> */}
                  <PhoneInput
                    ref={phoneInput} // Updated to use useRef hook
                    defaultValue={value}
                    defaultCode="RO"
                    layout="second"
                    onChangeText={text => {
                      setValue(text);
                    }}
                    onChangeFormattedText={text => {
                      // setFormattedValue(text);
                      handleChange('mobile')(text);
                    }}
                    withDarkTheme={false}
                    withShadow
                    placeholder="Enter Number"
                    placeholderTextColor={Colors.lightgrey}
                    containerStyle={{
                      width: wp(90),
                      height: wp(13),
                      borderRadius: wp(2),
                      backgroundColor: Colors.white,
                      alignSelf: 'center',
                      // paddingLeft: wp(3),
                      flexDirection: 'row',
                      alignItems: 'center',
                      elevation: 4,

                    }}
                    textContainerStyle={{
                      width: wp(100),
                      backgroundColor: Colors.white,
                      // flex: 1,
                      // marginLeft:wp(-3),
                      color: 'black',
                      height: wp(13),
                      borderRadius: 12,
                      paddingLeft: wp(-2)
                    }}
                    textInputStyle={{
                      color: 'black',
                      fontFamily: fonts.medium,
                      // placeholderTextColor: 'black',
                    }}
                    codeTextStyle={{
                      color: 'black',
                      fontFamily: fonts.regular,
                    }}
                    textInputProps={{
                      placeholder: 'Enter Number',
                      placeholderTextColor: Colors.lightgrey,
                      fontFamily: fonts.regular,
                      height: wp(12),
                      fontSize: 14,
                    }}
                  />
                  <View style={{ position: 'absolute', right: wp(4) }}>
                    <Feather
                      name="phone-call"
                      size={18}
                      color={Colors.buttoncolor}

                    />
                  </View>
                </View>
                {errors.mobile && touched.mobile && (
                  <Text style={[styles.errortxt]}>{errors.mobile}</Text>
                )}
              </View>
              <View style={[styles.inputView, { marginTop: wp(4) }]}>
                <Text style={styles.labelStyle}>Location</Text>
                <View style={styles.inputViewStyle}>
                  <TextInput
                    placeholder="Location"
                    placeholderTextColor={Colors.lightgrey}
                    keyboardType="default"
                    style={styles.inputStyle}
                    onChangeText={handleChange('address')}
                    onBlur={handleBlur('address')}
                    value={values.address}
                  />
                  <Octicons
                    name="location"
                    size={20}
                    color={Colors.buttoncolor}
                  />
                </View>
                {errors.address && touched.address && (
                  <Text style={[styles.errortxt]}>{errors.address}</Text>
                )}
              </View>

              <View>
                <View style={styles.checkrow}>
                  <View style={{ flexDirection: 'row' }}>
                    <TouchableOpacity
                      onPress={() => setFieldValue('terms', !values.terms)}>
                      <AntDesign
                        name={values.terms ? 'checksquare' : 'checksquareo'}
                        size={18}
                        color={values.terms ? Colors.buttoncolor : 'grey'}
                      />
                    </TouchableOpacity>
                    <View style={{ flexDirection: 'row', alignItems: 'center' }}>
                      <Text
                        style={{
                          fontSize: 11,
                          color: Colors.lightblack,
                          fontFamily: fonts.medium,
                          paddingLeft: wp(1),
                        }}>
                        By signing up, you agree to the{' '}
                      </Text>
                      <TouchableOpacity
                        onPress={() => navigation.navigate('Terms')}>
                        <Text
                          style={[
                            styles.textStyle,
                            { color: Colors.buttoncolor, fontSize: 14 },
                          ]}>
                          Terms & Conditions
                        </Text>
                      </TouchableOpacity>
                    </View>
                  </View>
                  {/* <TouchableOpacity
                    onPress={() => navigation.navigate('License')}>
                    <Text
                      style={[
                        styles.textStyle,
                        {color: Colors.buttoncolor, fontSize: 14},
                      ]}>
                      App License
                    </Text>
                  </TouchableOpacity> */}
                </View>
                {errors.terms && touched.terms && (
                  <Text style={[styles.errortxt, { marginLeft: wp(6) }]}>
                    {errors.terms}
                  </Text>
                )}
              </View>
              <View style={{ marginTop: wp(10) }}>
                <MainButton
                  title="SIGN UP"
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
              <TouchableOpacity

                style={[styles.singpassbutton, { flexDirection: 'row' }]}>
                <Image source={images.facebook} resizeMode='contain' style={{ width: wp(5), height: wp(5), marginRight: wp(2) }} />

                <Text style={[styles.titleText, { color: Colors.black }]}>
                  Facebook
                </Text>
              </TouchableOpacity>
              <View style={[styles.bottomView, { marginTop: wp(4) }]}>
                <Text style={styles.bottomText}>Already have an account?</Text>
                <TouchableOpacity
                  activeOpacity={0.4}
                  onPress={() => navigation.navigate('Login')}>
                  <Text
                    style={[styles.bottomText, { color: Colors.buttoncolor }]}>
                    {' '}
                    Log In
                  </Text>
                </TouchableOpacity>
              </View>
            </ScrollView>
          </Wrapper>
          <Loader visible={isloading} />
        </View>
      )}
    </Formik>
  );
};

export default SignUp;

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
  ToastAndroid,
  Platform,
  KeyboardAvoidingView,
} from 'react-native';
import React, {useState, useEffect} from 'react';
import {images, fonts, Colors, styles} from '../../constant/Style';
import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from 'react-native-responsive-screen';
import Entypo from 'react-native-vector-icons/Entypo';
import AntDesign from 'react-native-vector-icons/AntDesign';
import FontAwesome6 from 'react-native-vector-icons/FontAwesome';
import Feather from 'react-native-vector-icons/Feather';
import Octicons from 'react-native-vector-icons/Octicons';
import MainButton from '../../components/MainButton';
import MaterialCommunityIcons from 'react-native-vector-icons/MaterialCommunityIcons';
import LightButton from '../../components/LightButton';
import Header from '../../components/Header';
import ImageCropPicker from 'react-native-image-crop-picker';
import {useDispatch, useSelector} from 'react-redux';
import Loader from '../../components/Loader';
import {setUser} from '../../redux/Auth';
import {useSafeAreaInsets} from 'react-native-safe-area-context';
import Toast from 'react-native-toast-message';

const EditProfile = ({navigation}) => {
  const dispatch = useDispatch();

  const user = useSelector(state => state.user.user);
  console.log('first', user);
  const [image, setimage] = useState();

  const [isloading, setIsLoading] = useState(false);

  const [confirm2, setconfirm2] = useState(false);

  const [fullname, setFullname] = useState(user.fullname);
  const [username, setUsername] = useState(user.username);
  const [address, setAddress] = useState(user.location);
  const [email, setEmail] = useState(user.email);
  const [phone_no, setPhone_no] = useState(user.phone_no);

  const upload = async () => {
    try {
      const image = await ImageCropPicker.openPicker({
        width: 300,
        height: 400,
        cropping: true,
      });
      console.log('image', image);
      if (image && image.path) {
        setimage(image.path); // Update state with the selected image path
      } else {
        console.error('No image path found');
      }
    } catch (error) {
      console.error('Error picking image:', error);
    }
  };

  useEffect(() => {
    if (confirm2) {
      const timer = setTimeout(() => {
        setconfirm2(false);
        navigation.navigate('MyAccount');
      }, 4000);

      return () => clearTimeout(timer);
    }
  }, [confirm2]);

  const EditProfileApi = async () => {
    try {
      const token = user.api_token;
      const formdata = new FormData();

      // Add image to formdata if it's provided
      if (image) {
        formdata.append('image', {
          uri: image,
          type: 'image/jpg',
          name: `image${new Date()}.jpg`,
        });
      }
      if (fullname) {
        formdata.append('fullname', fullname);
      }
      // Add username to formdata if it's provided
      if (username) {
        formdata.append('username', username);
      }

      // Add address to formdata if it's provided
      if (address) {
        formdata.append('location', address);
      }
      if (phone_no) {
        formdata.append('phone_no', phone_no);
      }

      // Only make the request if at least one field is provided
      if (image || fullname || username || phone_no || address) {
        setIsLoading(true);

        const res = await fetch(
          'https://racinggamesapk.net/linkupmobileapp/api/edit',
          {
            method: 'Post',
            body: formdata,
            headers: {
              Accept: 'application/json',
              'content-type': 'multipart/form-data',
              Authorization: `Bearer ${token}`,
            },
          },
        );

        const responseJson = await res.json();
        // console.log('responsejson', responseJson);

        if (responseJson.status == 'success') {
          setIsLoading(false);

          dispatch(setUser(responseJson.userdata));
          Toast.show({
            type: 'success',
            text1: 'Success',
            text2: responseJson.message,
            topOffset: 80,
          });
          // ToastAndroid.show('Edit Profile successfully', ToastAndroid.SHORT);
          setconfirm2(true);
          // navigation.navigate('Profile');
          console.log('edit profile data', responseJson);
        } else {
          setIsLoading(false);
          Toast.show({
            type: 'error',
            text1: 'Error',
            text2: 'username must be unique',
            topOffset: 80,
          });
          setIsLoading(false);
          console.log('error', responseJson);
          // ToastAndroid.show('Error creating user account!', ToastAndroid.SHORT);
        }
      } else {
        Toast.show({
          type: 'error',
          text1: 'Error',
          text2: 'No data provided for update',
          topOffset: 80,
        });
        // If no fields are provided, show a message to the user
        // ToastAndroid.show('No data provided for update', ToastAndroid.SHORT);
        setIsLoading(false);
      }
    } catch (error) {
      console.error('error', error);
    }
  };
  const {top} = useSafeAreaInsets();
  const Wrapper = Platform.OS === 'ios' ? KeyboardAvoidingView : View;
  return (
    <View style={[styles.mainContainer, {marginTop: top}]}>
      <Header head="Edit Profile" onPress={() => navigation.goBack()} />
      <Wrapper behavior="padding" style={{flex: 1}}>
        <ScrollView showsVerticalScrollIndicator={false}>
          <View
            style={{
              justifyContent: 'center',
              alignItems: 'center',
              marginTop: wp(8),
            }}>
            {image ? (
              <View>
                <Image
                  source={image ? {uri: image} : images.avatar2}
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
                <TouchableOpacity
                  onPress={upload}
                  style={{
                    position: 'absolute',
                    justifyContent: 'center',
                    alignItems: 'center',
                    alignSelf: 'center',
                    width: wp(22),
                    height: wp(22),
                    borderRadius: wp(11),
                    backgroundColor: 'rgba(0,0,0,.4)',
                  }}>
                  <Feather name="camera" size={25} color={'white'} />
                </TouchableOpacity>
              </View>
            ) : (
              <View>
                <Image
                  source={user.image ? {uri: user.image} : images.avatar}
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
                <TouchableOpacity
                  onPress={upload}
                  style={{
                    position: 'absolute',
                    justifyContent: 'center',
                    alignItems: 'center',
                    alignSelf: 'center',
                    width: wp(22),
                    height: wp(22),
                    borderRadius: wp(11),
                    backgroundColor: 'rgba(0,0,0,.4)',
                  }}>
                  <Feather name="camera" size={25} color={'white'} />
                </TouchableOpacity>
              </View>
            )}
          </View>
          <View style={[styles.inputView, {marginTop: wp(13)}]}>
            <Text style={styles.labelStyle}>Full Name</Text>
            <View style={styles.inputViewStyle}>
              <TextInput
                placeholderTextColor={Colors.lightgrey}
                keyboardType="default"
                style={styles.inputStyle}
                value={fullname}
                onChangeText={setFullname}
              />
              <FontAwesome6 name="user" size={18} color={Colors.buttoncolor} />
            </View>
          </View>
          {/* <View style={[styles.inputView, {marginTop: wp(4)}]}>
            <Text style={styles.labelStyle}>User Name</Text>
            <View style={styles.inputViewStyle}>
              <TextInput
                placeholderTextColor={Colors.lightgrey}
                keyboardType="default"
                style={styles.inputStyle}
                value={username}
                onChangeText={setUsername}
              />
              <FontAwesome6 name="user" size={18} color={Colors.buttoncolor} />
            </View>
          </View> */}
          <View style={[styles.inputView, {marginTop: wp(4)}]}>
            <Text style={styles.labelStyle}>Email Address</Text>
            <View style={styles.inputViewStyle}>
              <TextInput
                placeholderTextColor={Colors.lightgrey}
                keyboardType="email-address"
                style={styles.inputStyle}
                value={email}
                onChangeText={setEmail}
                editable={false}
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
                value={phone_no}
                onChangeText={setPhone_no}
              />
              <Feather name="phone-call" size={18} color={Colors.buttoncolor} />
            </View>
          </View>
          <View style={[styles.inputView, {marginTop: wp(4)}]}>
            <Text style={styles.labelStyle}>Location</Text>
            <View style={styles.inputViewStyle}>
              <TextInput
                placeholderTextColor={Colors.lightgrey}
                keyboardType="default"
                style={styles.inputStyle}
                value={address}
                onChangeText={setAddress}
              />
              <Octicons name="location" size={20} color={Colors.buttoncolor} />
            </View>
          </View>
          <View style={{marginTop: wp(20), marginBottom: wp(5)}}>
            <MainButton title="UPDATE PROFILE" onPress={EditProfileApi} />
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
                    style={{width: wp(28), height: wp(28), alignSelf: 'center'}}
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
                    Your Profile Updated successfully!
                  </Text>
                </View>
              </ImageBackground>
            </View>
          </Modal>
          <View
            style={{
              marginBottom: wp(10),
            }}></View>
        </ScrollView>
      </Wrapper>
      <Loader visible={isloading} />
    </View>
  );
};

export default EditProfile;

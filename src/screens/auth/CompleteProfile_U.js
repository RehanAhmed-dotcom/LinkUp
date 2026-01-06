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
    KeyboardAvoidingView,
    Platform,
} from 'react-native';
import React, { useState, useEffect, useRef } from 'react';
import { images, fonts, Colors, styles } from '../../constant/Style';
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
import { useDispatch, useSelector } from 'react-redux';
import Loader from '../../components/Loader';
import { setProviderUser, setUser } from '../../redux/Auth';
import ImageCropPicker from 'react-native-image-crop-picker';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import PhoneInput from 'react-native-phone-number-input';
const CompleteProfile_U = ({ navigation, route }) => {
    const [image, setimage] = useState();
    const [confirm2, setconfirm2] = useState(false);
    const { response } = route.params;
    console.log('responseeeeee', response)

    const dispatch = useDispatch();
    const [isloading, setIsLoading] = useState(false);
    const [fullname, setFullname] = useState(response?.fullname);
    const [address, setAddress] = useState('');
    const [email, setEmail] = useState(response?.email);
    const [phone_no, setPhone_no] = useState('');



    const [value, setValue] = useState('');
    console.log('jdjjjjjjjjjjjjjjjsjdjs', value);
    const [formattedValue, setFormattedValue] = useState('');
    const phoneInput = useRef(null);
    const upload = () => {
        ImageCropPicker.openPicker({
            width: 300,
            height: 400,
            cropping: true,
        })
            .then(image => {
                console.log(image);
                setimage(image.path);
            })
            .catch(err => console.log(err));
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
        // if ( !address || !phone_no) {
        //     ToastAndroid.show("Please fill all fields", ToastAndroid.SHORT);
        //     return;
        // }
        try {
            const token = response?.api_token;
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

            formdata.append('username', null);


            // Add address to formdata if it's provided
            if (address) {
                formdata.append('location', address);
            }
            if (phone_no) {
                formdata.append('phone_no', phone_no);
            }

            // Only make the request if at least one field is provided
            if ( phone_no && address) {
            

                setIsLoading(true);

                const res = await fetch(
                    'https://racinggamesapk.net/linkupmobileapp/api/edit',
                    {
                        method: 'Post',
                        body: formdata,
                        headers: {
                            Accept: 'application/json',
                            'conten-type': 'multipart/form-data',
                            Authorization: `Bearer ${token}`,
                        },
                    },
                );

                const responseJson = await res.json();
                console.log('responsejson', responseJson);

                if (responseJson.status == 'success') {
                    setIsLoading(false);

                    dispatch(setUser(responseJson.userdata, response));

                    // setconfirm2(true);
                    navigation.navigate('BottomNavigation');
                    console.log('edit profile data', responseJson);
                }
            } else {
                // If no fields are provided, show a message to the user
                ToastAndroid.show("Please fill all fields", ToastAndroid.SHORT);
                setIsLoading(false);
            }
        } catch (error) {
            console.error('error', error);
        }
    };
    const Wrapper = Platform.OS === 'ios' ? KeyboardAvoidingView : View;
    const { top, bottom } = useSafeAreaInsets();
  return (
    <View
    style={[
        styles.mainContainer,
        { paddingTop: Platform.OS == 'ios' ? top : 0 },
    ]}>
    <Header head="Complete Profile" onPress={() => navigation.goBack()} />
    <Wrapper style={{ flex: 1 }} behavior="padding">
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
                            source={image ? { uri: image } : images.avatar2}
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
                                top: wp(8),
                            }}>
                            <Feather name="camera" size={25} color={'white'} />
                        </TouchableOpacity>
                    </View>
                ) : (
                    <View>
                        <Image
                            source={response?.image ? { uri: response?.image } : images.avatar2}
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
                                top: wp(8),
                            }}>
                            <Feather name="camera" size={25} color={'white'} />
                        </TouchableOpacity>
                    </View>
                )}
            </View>
            <View style={[styles.inputView, { marginTop: wp(13) }]}>
                <Text style={styles.labelStyle}>Full Name</Text>
                <View style={styles.inputViewStyle}>
                    <TextInput
                        placeholderTextColor={Colors.lightgrey}
                        keyboardType="default"
                        style={styles.inputStyle}
                        value={fullname}
                        onChangeText={setFullname}
                        editable={false}

                    // onChangeText={handleChange('username')}
                    // value={username}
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
            <View style={[styles.inputView, { marginTop: wp(4) }]}>
                <Text style={styles.labelStyle}>Email Address</Text>
                <View style={styles.inputViewStyle}>
                    <TextInput
                        placeholderTextColor={Colors.lightgrey}
                        keyboardType="email-address"
                        style={styles.inputStyle}
                        editable={false}
                        value={email}
                        onChangeText={setEmail}
                    />
                    <MaterialCommunityIcons
                        name="email-outline"
                        size={20}
                        color={Colors.buttoncolor}
                    />
                </View>
            </View>

            <View style={[styles.inputView, { marginTop: wp(4) }]}>
                <Text style={styles.labelStyle}>Contact Number</Text>
                <View style={{ width: wp(90), justifyContent: 'center', alignItems: 'center', alignSelf: 'center', backgroundColor: 'white' }}>

                    <PhoneInput
                        ref={phoneInput} // Updated to use useRef hook
                        defaultValue={value}
                        defaultCode="RO"
                        layout="second"
                        onChangeText={text => {
                            setValue(text);
                        }}
                        onChangeFormattedText={text => {
                            setPhone_no(text);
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

            </View>
            <View style={[styles.inputView, { marginTop: wp(4) }]}>
                <Text style={styles.labelStyle}>Location</Text>
                <View style={styles.inputViewStyle}>
                    <TextInput
                        placeholderTextColor={Colors.lightgrey}
                        placeholder='Enter Location'

                        keyboardType="default"
                        style={styles.inputStyle}
                        value={address}
                        onChangeText={text => setAddress(text)}
                    />
                    <Octicons name="location" size={20} color={Colors.buttoncolor} />
                </View>
            </View>
            <View style={{ marginTop: wp(10), marginBottom: wp(5) }}>
                <MainButton
                    title="COMPLETE PROFILE"
                    onPress={() => EditProfileApi()}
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
                        <View style={{ marginTop: wp(45) }}>
                            <Image
                                source={images.tickImage}
                                resizeMode="contain"
                                style={{ width: wp(28), height: wp(28), alignSelf: 'center' }}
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
                                Your Profile Completed successfully!
                            </Text>
                        </View>
                    </ImageBackground>
                </View>
            </Modal>
        </ScrollView>
    </Wrapper>
    <Loader visible={isloading} />
</View>
  )
}

export default CompleteProfile_U
import {
  Image,
  StyleSheet,
  Text,
  View,
  TouchableOpacity,
  TextInput,
  ScrollView,
  ImageBackground,
  FlatList,
  Modal,
  ToastAndroid,
} from 'react-native';
import React, {useState, useEffect} from 'react';
import Header from '../../components/Header';
import {images, fonts, Colors, styles} from '../../constant/Style';
import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from 'react-native-responsive-screen';
import Feather from 'react-native-vector-icons/Feather';
import MaterialIcons from 'react-native-vector-icons/MaterialIcons';
import {RadioButton} from 'react-native-paper';
import MainButton from '../../components/MainButton';
import {useSelector} from 'react-redux';
import {PostAPiwithToken} from '../../components/ApiRoot';
import Loader from '../../components/Loader';
import moment from 'moment';
import Toast from 'react-native-toast-message';

const EditRunnerJob = ({navigation, route}) => {
  const user = useSelector(state => state.user.user);

  const {item} = route.params;
  console.log('dataaaaaa', item);

  const [heading, setHeading] = useState(item.title);
  const [text, setText] = useState(item.description);
  const [price, setPrice] = useState(item.fee);
  const [isloading, setIsLoading] = useState(false);

  const [confirm2, setconfirm2] = useState(false);

  useEffect(() => {
    if (confirm2) {
      const timer = setTimeout(() => {
        setconfirm2(false);
        // navigation.goBack()
        navigation.navigate('Runner');
      }, 4000);

      return () => clearTimeout(timer);
    }
  }, [confirm2]);

  const AddPostApi = () => {
    const formdata = new FormData();
    const token = user.api_token;
    const now = moment();
    formdata.append('job_id', item.id);
    const date = now.format('YYYY-MM-DD'); // Format the date part
    const time = now.format('HH:mm:ss');
    formdata.append('title', heading);
    formdata.append('description', text);
    formdata.append('fee', price);
    formdata.append('date', date);
    formdata.append('time', time);

    setIsLoading(true);
    PostAPiwithToken({url: 'editJob', Token: token}, formdata)
      .then(res => {
        console.log('Response:', res);

        if (res.status === 'success') {
          setIsLoading(false);
          // navigation.navigate('Runner')
          setconfirm2(true);
        } else {
          //   console.log('API response status not success:', res.data);
          Toast.show({
            type: 'error',
            text1: 'Error',
            text2: res.message,
            topOffset: 80,
          });
          // ToastAndroid.show(res.message, ToastAndroid.SHORT);
          setIsLoading(false);
        }
      })
      .catch(err => {
        setIsLoading(false);
        console.log('API error:', err);
      });
  };

  return (
    <View style={[styles.mainContainer]}>
      <Header head="Edit Post" onPress={() => navigation.goBack()} />
      <ScrollView>
        <View style={[styles.inputView, {marginTop: wp(6)}]}>
          <Text style={styles.labelStyle}>Title/Name</Text>
          <View
            style={[
              styles.inputViewStyle,
              {paddingLeft: wp(0), marginBottom: wp(1)},
            ]}>
            <TextInput
              placeholderTextColor={Colors.lightgrey}
              keyboardType="default"
              style={[styles.inputStyle, {width: wp(88), paddingLeft: wp(3)}]}
              value={heading}
              onChangeText={text => setHeading(text)}
            />
          </View>
        </View>
        <View style={[styles.inputView, {}]}>
          <Text style={styles.labelStyle}>Descrition</Text>
          <View
            style={{
              width: wp(90),
              height: wp(35),
              borderRadius: wp(3),
              elevation: 2,
              backgroundColor: 'white',
              alignSelf: 'center',
            }}>
            <TextInput
              style={{
                paddingHorizontal: wp(3),
                height: wp(32),
                color: Colors.black,
                fontFamily: fonts.regular,
                fontSize: 14,
                verticalAlign: 'top',
                paddingVertical: wp(2),
                marginVertical: wp(2),
                paddingTop: wp(-3),
              }}
              multiline
              placeholderTextColor={Colors.lightblack}
              value={text}
              onChangeText={text => setText(text)}
            />
          </View>
        </View>
        <View style={[styles.inputView, {}]}>
          <Text style={styles.labelStyle}>Fee</Text>
          <View
            style={[
              styles.inputViewStyle,
              {paddingLeft: wp(0), marginBottom: wp(1)},
            ]}>
            <TextInput
              placeholderTextColor={Colors.lightgrey}
              keyboardType="number-pad"
              style={[styles.inputStyle, {width: wp(88), paddingLeft: wp(3)}]}
              value={price}
              onChangeText={text => setPrice(text)}
            />
          </View>
        </View>

        <View style={{marginTop: wp(25), marginBottom: wp(5)}}>
          <MainButton title="UPDATE POST" onPress={() => AddPostApi()} />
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
                  Your Runner Post has been Updated successfully!
                </Text>
              </View>
            </ImageBackground>
          </View>
        </Modal>
        <Loader visible={isloading} />
      </ScrollView>
    </View>
  );
};

export default EditRunnerJob;

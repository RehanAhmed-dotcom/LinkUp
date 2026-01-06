import {
  Image,
  StyleSheet,
  Text,
  View,
  TouchableOpacity,
  BackHandler,
  TextInput,
  ScrollView,
  ImageBackground,
  FlatList,
} from 'react-native';
import React, {useState} from 'react';
import {images, fonts, Colors, styles} from '../../constant/Style';
import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from 'react-native-responsive-screen';
import Feather from 'react-native-vector-icons/Feather';
import Entypo from 'react-native-vector-icons/Entypo';
import Header from '../../components/Header';
import MaterialCommunityIcons from 'react-native-vector-icons/MaterialCommunityIcons';
import Octicons from 'react-native-vector-icons/Octicons';
import LightButton from '../../components/LightButton';
const Help = ({navigation}) => {
  const [question, setQuestion] = useState('');

  return (
    <View style={[styles.mainContainer]}>
      <ScrollView>
        <Header head="Help" onPress={() => navigation.goBack()} />
        {/* <View style={{ borderWidth: 0.4, borderColor: '#DBDBDB', width: wp(90), alignSelf: 'center' }}>
                </View> */}
        <View style={styles.helptopView}>
          <View style={{width: wp(77)}}>
            <Text
              style={{
                fontSize: 14,
                fontFamily: fonts.semibold,
                color: Colors.black,
              }}
              numberOfLines={1}>
              What is UX design?
            </Text>
            <Text
              style={{
                fontSize: 12,
                fontFamily: fonts.medium,
                color: Colors.lightblack,
                lineHeight: 19,
              }}
              numberOfLines={3}>
              UX design stands for User Experience design. It is the process of
              designing digital or physical products that are easy to use,
              intuitive, and enjoyable for the user.
            </Text>
          </View>
          <View style={{alignItems: 'flex-end'}}>
            <Image
              source={images.topIcon}
              style={{width: wp(7), height: wp(7), paddingRight: wp(3)}}
            />
          </View>
        </View>
        <View style={[styles.helptop2View, {marginTop: wp(3)}]}>
          <View style={{width: wp(77)}}>
            <Text
              style={{
                fontSize: 14,
                fontFamily: fonts.semibold,
                color: Colors.black,
              }}
              numberOfLines={2}>
              What is the different between Ux and UI UI design?
            </Text>
          </View>
          <View style={{alignItems: 'flex-end'}}>
            <Image
              source={images.topIcon}
              style={{width: wp(7), height: wp(7), paddingRight: wp(3)}}
            />
          </View>
        </View>
        <View style={[styles.helptop2View, {marginTop: wp(3)}]}>
          <View style={{width: wp(77)}}>
            <Text
              style={{
                fontSize: 14,
                fontFamily: fonts.semibold,
                color: Colors.black,
              }}
              numberOfLines={2}>
              What is a wireframe?
            </Text>
          </View>
          <View style={{alignItems: 'flex-end'}}>
            <Image
              source={images.topIcon}
              style={{width: wp(7), height: wp(7), paddingRight: wp(3)}}
            />
          </View>
        </View>
        <View style={styles.helptop2View}>
          <View style={{width: wp(77)}}>
            <Text
              style={{
                fontSize: 14,
                fontFamily: fonts.semibold,
                color: Colors.black,
              }}
              numberOfLines={2}>
              What is user testing?
            </Text>
          </View>
          <View style={{alignItems: 'flex-end'}}>
            <Image
              source={images.topIcon}
              style={{width: wp(7), height: wp(7), paddingRight: wp(3)}}
            />
          </View>
        </View>
        <View style={[styles.helptop2View, {height: wp(27)}]}>
          <View style={{width: wp(80)}}>
            <Text
              style={{
                fontSize: 13,
                fontFamily: fonts.semibold,
                color: Colors.black,
                lineHeight: 20,
              }}
              numberOfLines={3}>
              If you have any concerns about services or any thing you need from
              us, please send us your any questions
            </Text>
          </View>
        </View>
        <View
          style={{
            height: wp(28),
            width: wp(90),
            borderRadius: wp(2),
            marginBottom: wp(1),
            paddingHorizontal: wp(3),
            marginTop: wp(3),
            backgroundColor: Colors.white,
            elevation: 2,
            alignSelf: 'center',
          }}>
          <TextInput
            style={{
              paddingHorizontal: wp(3),
              height: wp(18),
              width: wp(80),
              color: Colors.black,
              fontFamily: fonts.regular,
              fontSize: 13,
              verticalAlign: 'top',
            }}
            multiline
            placeholder="Write your feedback"
            numberOfLines={4}
            placeholderTextColor={Colors.lightblack}
            value={question}
            onChangeText={text => setQuestion(text)}
          />
          <View
            style={{
              width: wp(8),
              height: wp(8),
              borderRadius: wp(4),
              marginBottom: wp(2),
              backgroundColor: Colors.buttoncolor,
              alignSelf: 'flex-end',
              justifyContent: 'center',
              alignItems: 'center',
            }}>
            <Image
              source={images.sendIcon}
              style={{width: wp(4), height: wp(4), tintColor: Colors.white}}
            />
          </View>
        </View>
      </ScrollView>
    </View>
  );
};

export default Help;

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
  Modal,
  Switch,
} from 'react-native';
import React, {useState, useEffect} from 'react';
import {images, fonts, Colors, styles} from '../../constant/Style';
import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from 'react-native-responsive-screen';
import Feather from 'react-native-vector-icons/Feather';
import Entypo from 'react-native-vector-icons/Entypo';
import Header from '../../components/Header';
import MaterialCommunityIcons from 'react-native-vector-icons/MaterialCommunityIcons';
import MainButton from '../../components/MainButton';
import {useSafeAreaInsets} from 'react-native-safe-area-context';

const MyCard = ({navigation}) => {
  const [saveCard, setSaveCard] = useState(false);

  const toggleSaveCard = () => {
    setSaveCard(previousState => !previousState);
  };

  const handleSaveCard = () => {
    // Implement save card functionality here
    console.log('Save Card');
  };

  const [confirm, setconfirm] = useState(false);
  useEffect(() => {
    if (confirm) {
      const timer = setTimeout(() => {
        setconfirm(false);
        navigation.navigate('AddCard');
      }, 5000);

      return () => clearTimeout(timer);
    }
  }, [confirm]);
  const {top} = useSafeAreaInsets();
  return (
    <View style={[styles.mainContainer, {marginTop: top}]}>
      <ScrollView>
        <Header head="Add Card" onPress={() => navigation.goBack()} />
        {/* <View
          style={{
            borderWidth: 0.4,
            borderColor: '#DBDBDB',
            width: wp(90),
            alignSelf: 'center',
          }}></View> */}
        <View>
          <Image
            source={images.cardpic}
            resizeMode="contain"
            style={{
              width: wp(90),
              height: wp(50),
              alignSelf: 'center',
              marginTop: wp(5),
            }}
          />
        </View>
        <View
          style={[
            styles.inputViewStyle,
            {elevation: 2, marginBottom: wp(2), marginTop: wp(5)},
          ]}>
          <Image
            source={images.carduser}
            resizeMode="contain"
            style={{width: wp(5), height: wp(5), tintColor: Colors.black}}
          />
          <TextInput
            placeholder="Card holder name"
            placeholderTextColor={Colors.lightgrey}
            keyboardType="default"
            style={styles.inputStyle}
          />
        </View>
        <View
          style={[
            styles.inputViewStyle,
            {elevation: 2, marginBottom: wp(2), marginTop: wp(3)},
          ]}>
          <Image
            source={images.cardnumber}
            resizeMode="contain"
            style={{width: wp(5), height: wp(5), tintColor: Colors.black}}
          />
          <TextInput
            placeholder="Card Number"
            placeholderTextColor={Colors.lightgrey}
            keyboardType="default"
            style={styles.inputStyle}
          />
        </View>
        <View
          style={{
            flexDirection: 'row',
            justifyContent: 'space-between',
            marginTop: wp(3),
            marginHorizontal: wp(5),
            marginBottom: wp(2),
          }}>
          <View
            style={{
              width: wp(44),
              height: wp(13),
              borderRadius: wp(2),
              backgroundColor: Colors.white,
              alignSelf: 'center',
              paddingLeft: wp(4),
              flexDirection: 'row',
              alignItems: 'center',
              elevation: 2,
            }}>
            <View
              style={{
                width: wp(5),
                height: wp(5),
                borderRadius: wp(3),
                backgroundColor: Colors.lightblack,
              }}></View>
            <TextInput
              placeholder="Month / year"
              placeholderTextColor={Colors.lightgrey}
              keyboardType="default"
              style={{
                width: wp(30),
                height: wp(13),
                borderRadius: wp(2),
                backgroundColor: Colors.white,
                alignSelf: 'center',
                color: Colors.black,
              }}
            />
          </View>
          <View
            style={{
              width: wp(44),
              height: wp(13),
              borderRadius: wp(2),
              backgroundColor: Colors.white,
              alignSelf: 'center',
              paddingLeft: wp(4),
              flexDirection: 'row',
              alignItems: 'center',
              elevation: 2,
            }}>
            <Image
              source={images.cardlock}
              resizeMode="contain"
              style={{width: wp(5), height: wp(5), tintColor: Colors.black}}
            />

            <TextInput
              placeholder="CVV"
              placeholderTextColor={Colors.lightgrey}
              keyboardType="default"
              style={{
                width: wp(30),
                height: wp(13),
                borderRadius: wp(2),
                backgroundColor: Colors.white,
                alignSelf: 'center',
                color: Colors.black,
              }}
            />
          </View>
        </View>

        <View
          style={{
            flexDirection: 'row',
            alignItems: 'center',
            paddingHorizontal: wp(5),
            marginTop: wp(3),
          }}>
          <View style={{flexDirection: 'row', alignItems: 'center'}}>
            <Switch
              trackColor={{false: '#767577', true: '#2D3D54'}}
              thumbColor={saveCard ? Colors.buttoncolor : '#f4f3f4'}
              ios_backgroundColor="#3e3e3e"
              onValueChange={toggleSaveCard}
              value={saveCard}
            />
            <Text
              style={{
                marginLeft: wp(2),
                fontSize: 14,
                fontFamily: fonts.medium,
                color: Colors.black,
              }}>
              Save this card
            </Text>
          </View>
        </View>
        <View style={{marginTop: wp(30), marginBottom: wp(5)}}>
          <MainButton title="ADD" onPress={() => setconfirm(true)} />
        </View>
      </ScrollView>
      <Modal
        transparent={true}
        visible={confirm}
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
            <View
              style={{
                position: 'absolute',
                bottom: wp(20),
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
                Thanks You!
              </Text>
              <Text
                style={{
                  fontSize: 12,
                  fontFamily: fonts.medium,
                  color: Colors.black,
                  textAlign: 'center',
                  lineHeight: 20,
                }}>
                Your Credit Card has been added successfully!
              </Text>
            </View>
          </ImageBackground>
        </View>
      </Modal>
    </View>
  );
};

export default MyCard;

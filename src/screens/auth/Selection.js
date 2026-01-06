import {
  StyleSheet,
  Text,
  View,
  ImageBackground,
  Image,
  TouchableOpacity,
} from 'react-native';
import React, {useState} from 'react';
import {images, fonts, Colors, styles} from '../../../constant/Style';

import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from 'react-native-responsive-screen';
import MainButton from '../../../components/MainButton';
import LightButton from '../../../components/LightButton';
import {useDispatch} from 'react-redux';
import {setUserType} from '../../../redux/Select_Type';
import FontAwesome6 from 'react-native-vector-icons/FontAwesome';
import {setService} from '../../../redux/Auth';

const Selection = ({navigation}) => {
  const dispatch = useDispatch();

  const [selectedOption, setSelectedOption] = useState(null);
  console.log('screen', selectedOption);

  const handleSignUp = () => {
    if (selectedOption === 'customer') {
      // navigation.navigate('SignUp');
      dispatch(setService('customer'));
    } else if (selectedOption === 'provider') {
      // navigation.navigate('Selection2');
      dispatch(setService('provider'));
    }
  };
  return (
    <ImageBackground source={images.selectionback} style={styles.mainContainer}>
      <View style={{marginTop: wp(15)}}>
        <Image source={images.logopic} style={styles.logoStyle} />
      </View>

      <View style={{marginTop: wp(15)}}>
        <Text style={styles.topText}>Select Your Choice Of Use</Text>
      </View>
      <View
        style={{
          flexDirection: 'row',
          justifyContent: 'space-around',
          alignItems: 'center',
          marginTop: wp(12),
        }}>
        <TouchableOpacity
          onPress={() => setSelectedOption('customer')}
          activeOpacity={0.7}
          style={{justifyContent: 'center', alignItems: 'center'}}>
          <View
            style={[
              styles.outercircle2,
              {
                backgroundColor:
                  selectedOption === 'customer'
                    ? Colors.buttoncolor
                    : '#F6F7F9',
              },
            ]}>
            {selectedOption === 'customer' ? (
              <View
                style={{
                  position: 'absolute',
                  width: wp(7),
                  height: wp(7),
                  borderRadius: wp(4),
                  backgroundColor: Colors.white,
                  justifyContent: 'center',
                  alignItems: 'center',
                  alignSelf: 'flex-end',
                  top: wp(1),
                }}>
                <FontAwesome6
                  name="check"
                  color={Colors.buttoncolor}
                  size={18}
                />
              </View>
            ) : null}
            <Image source={images.customerpic} style={styles.userStyle2} />
          </View>
          <Text
            style={{
              fontSize: 14,
              fontFamily: fonts.semibold,
              color: '#2D3D54',
            }}>
            Customer
          </Text>
        </TouchableOpacity>
        <TouchableOpacity
          onPress={() => setSelectedOption('provider')}
          activeOpacity={0.7}
          style={{justifyContent: 'center', alignItems: 'center'}}>
          <View
            style={[
              styles.outercircle2,
              {
                backgroundColor:
                  selectedOption === 'provider'
                    ? Colors.buttoncolor
                    : '#F6F7F9',
              },
            ]}>
            {selectedOption === 'provider' ? (
              <View
                style={{
                  position: 'absolute',
                  width: wp(7),
                  height: wp(7),
                  borderRadius: wp(4),
                  backgroundColor: Colors.white,
                  justifyContent: 'center',
                  alignItems: 'center',
                  alignSelf: 'flex-end',
                  top: wp(1),
                }}>
                <FontAwesome6
                  name="check"
                  color={Colors.buttoncolor}
                  size={18}
                />
              </View>
            ) : null}
            <Image source={images.providerpic} style={styles.userStyle2} />
          </View>
          <Text
            style={{
              fontSize: 14,
              fontFamily: fonts.semibold,
              color: '#2D3D54',
            }}>
            Service Provider
          </Text>
        </TouchableOpacity>
      </View>
      <View style={{marginTop: wp(35)}}>
        <MainButton title="SELECT" onPress={handleSignUp} />
      </View>
      {/* <View style={{ marginTop: wp(5) }}>
                <LightButton title1='LOG IN' onPress1={() => navigation.navigate('Login')} />
            </View> */}
    </ImageBackground>
  );
};

export default Selection;

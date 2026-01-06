import {StyleSheet, Text, View, ImageBackground, Image} from 'react-native';
import React from 'react';
import {images, fonts, Colors, styles} from '../../constant/Style';

import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from 'react-native-responsive-screen';
import MainButton from '../../components/MainButton';

const License = ({navigation}) => {
  const {top} = SafeAreaInsetsContext();
  return (
    <ImageBackground source={images.licenseback} style={styles.mainContainer}>
      <View style={styles.licenseView}>
        <View style={{marginTop: wp(8)}}>
          <Image source={images.awardpic} style={styles.awardStyle} />
          <View
            style={{
              marginTop: wp(3),
              borderBottomWidth: 1,
              borderBottomColor: '#16151C',
              width: wp(35),
              alignSelf: 'center',
              paddingBottom: wp(2),
            }}>
            <Text style={styles.licenseText}>License</Text>
          </View>
          <View style={{marginTop: wp(3)}}>
            <Text style={styles.secondText}>
              THIS CERTIFICATE IS PROUDLY PRESENTED TO
            </Text>
          </View>
          <View style={{marginTop: wp(3)}}>
            <Text style={styles.nameText}>Mr. Name Surname</Text>
          </View>
          <View style={{marginHorizontal: wp(4)}}>
            <Text style={styles.paraStyle}>
              Lorem ipsum dolor sit amet, consectetur adipiscing elit. Congue
              adipiscing arcu, morbi tincidunt eget commodo. Elit ac orci
              commodo venenatis aliquam tristique volutpat donec. Elit, ut proin
              posuere suspendisse interdum. Phasellus magna nisi ac diam sodales
              in tellus eu. Turpis urna ultrices praesent nulla vel eget.
              Commodo hendrerit ipsum, tincidunt hac quam scelerisque.
            </Text>
          </View>
          <View
            style={{
              marginTop: wp(3),
              borderBottomWidth: 1,
              borderBottomColor: '#16151C',
              width: wp(30),
              alignSelf: 'center',
              paddingBottom: wp(2),
            }}>
            <Text style={[styles.licenseText, {fontSize: 20}]}>Surname</Text>
          </View>
          <View>
            <Text style={styles.signatureStyle}>SIGNATURE</Text>
          </View>
          <View style={{marginTop: wp(15)}}>
            <MainButton title="I AGREE" onPress={() => navigation.goBack()} />
          </View>
        </View>
      </View>
    </ImageBackground>
  );
};

export default License;

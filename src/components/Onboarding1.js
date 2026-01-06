import { Image, StyleSheet, Text, View, TouchableOpacity } from 'react-native'
import React from 'react'
import { images, fonts, Colors, styles } from '../constant/Style'
import { widthPercentageToDP as wp, heightPercentageToDP as hp } from 'react-native-responsive-screen';
import MainButton from './MainButton';

const Onboarding1 = ({ navigation }) => {
    return (
        <View style={[styles.mainContainer, { backgroundColor: Colors.background }]}>

            <View style={{ marginTop: wp(30) }}>
                <Image source={images.onboard1} resizeMode='contain' style={styles.onboardimgStyle} />
            </View>
            <View style={styles.textContainer}>
                <View style={{ flexDirection: 'row', alignSelf: 'center' }}>
                    <Text style={styles.textStyle}>Find Your </Text>
                    <Text style={[styles.textStyle, { color: Colors.buttoncolor }]}>Service</Text>
                </View>
                <View style={{ flexDirection: 'row', alignSelf: 'center' }}>
                    <Text style={styles.textStyle1}>Find your service as per your preferences</Text>
                </View>
            </View>

        </View>
    )
}

export default Onboarding1

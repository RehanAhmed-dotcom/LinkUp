import { Image, StyleSheet, Text, View, TouchableOpacity } from 'react-native'
import React from 'react'
import { images, fonts, Colors, styles } from '../constant/Style'
import { widthPercentageToDP as wp, heightPercentageToDP as hp } from 'react-native-responsive-screen';
import MainButton from './MainButton';
const Onboard2 = ({ navigation }) => {
    return (
        <View style={[styles.mainContainer, { backgroundColor: Colors.background }]}>

            <View style={{ marginTop: wp(30) }}>
                <Image source={images.onboard2} resizeMode='contain' style={styles.onboardimgStyle} />
            </View>
            <View style={styles.textContainer}>
                <View style={{ flexDirection: 'row', alignSelf: 'center' }}>
                    <Text style={styles.textStyle}>Book The </Text>
                    <Text style={[styles.textStyle, { color: Colors.buttoncolor }]}>Appointment</Text>
                </View>
                <View style={{ flexDirection: 'row', alignSelf: 'center' }}>
                    <Text style={styles.textStyle1}>Book your services on your own time </Text>
                </View>
            </View>

        </View>
    )
}

export default Onboard2

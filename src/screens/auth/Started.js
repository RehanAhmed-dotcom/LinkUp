import { StyleSheet, Text, View, ImageBackground, Image, TouchableOpacity } from 'react-native'
import React from 'react'
import { images, fonts, Colors, styles } from '../../constant/Style'

import { widthPercentageToDP as wp, heightPercentageToDP as hp } from 'react-native-responsive-screen';

const Started = ({ navigation }) => {
    return (
        <View style={{ flex: 1, backgroundColor: Colors.lightbutton, justifyContent: 'center', alignItems: 'center' }}>
            <View >
                <Image source={images.startedpic} style={styles.startedpicStyle} />
                <Text style={{ fontSize: 18, color: Colors.white, fontFamily: fonts.bold, textAlign: 'center', marginTop: wp(3) }}>Hi There!</Text>
            </View>
            <TouchableOpacity onPress={() => navigation.navigate('OnboardingSwiper')} style={{ width: wp(90), height: wp(13), backgroundColor: '#ffffff', borderRadius: wp(2), position: 'absolute', bottom: wp(15), justifyContent: 'center', alignItems: 'center' }}>
                <Text style={{ fontSize: 16, fontFamily: fonts.bold, color: Colors.lightbutton }}>GET STARTED</Text>
            </TouchableOpacity>

        </View>
    )
}

export default Started

import { ImageBackground, StyleSheet, Text, View, } from 'react-native'
import React, { useEffect, useRef, useState } from 'react'
import { images, fonts, Colors, styles } from '../../../constant/Style'

import { widthPercentageToDP as wp, heightPercentageToDP as hp } from 'react-native-responsive-screen';
const Splash = ({ navigation }) => {
    useEffect(() => {
        setTimeout(() => {
            navigation.navigate('Started');
        }, 3000);
    }, []);
    return (
        <ImageBackground source={images.Splashpic} style={{ flex: 1 }}>

        </ImageBackground>
    )
}

export default Splash
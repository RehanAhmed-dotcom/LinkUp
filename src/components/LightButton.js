import { StyleSheet, Text, View, TouchableOpacity } from 'react-native'
import React from 'react'
import { images, fonts, Colors, styles } from '../constant/Style'
const LightButton = ({ title1, onPress1 }) => {
    return (
        <TouchableOpacity style={styles.btn2View} onPress={onPress1} activeOpacity={0.4}>
            <Text style={styles.title2Text}>{title1}</Text>
        </TouchableOpacity>
    )
}

export default LightButton

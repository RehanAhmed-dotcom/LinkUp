import { StyleSheet, Text, TouchableOpacity, View } from 'react-native'
import React from 'react'
import AntDesign from 'react-native-vector-icons/AntDesign'
import { widthPercentageToDP as wp, heightPercentageToDP as hp } from 'react-native-responsive-screen';
import { images, fonts, Colors, styles } from '../constant/Style'

const Header = ({ head, onPress }) => {
    return (
        <View style={styles.HeaderView}>
            <TouchableOpacity onPress={onPress} style={styles.arrowStyle}>
                <AntDesign name='left' size={20} color={'#2D3D54'} />
            </TouchableOpacity>
            <Text style={styles.headerText}>{head}</Text>
            {/* <Text style={{ width: wp(25), textAlign: 'center' }}></Text> */}
        </View>
    )
}

export default Header

import { Image, StyleSheet, Text, View, TouchableOpacity, TextInput, ScrollView, ImageBackground, FlatList } from 'react-native'
import React from 'react'
import Header from '../../components/Header'
import { images, fonts, Colors, styles } from '../../constant/Style'
import { widthPercentageToDP as wp, heightPercentageToDP as hp } from 'react-native-responsive-screen';
import Feather from 'react-native-vector-icons/Feather'
import AntDesign from 'react-native-vector-icons/AntDesign'

const Locationpin = ({ navigation }) => {
    return (
        <ImageBackground source={images.mapimg} resizeMode='cover' style={{ flex: 1 }}>
            <TouchableOpacity onPress={() => navigation.goBack()} style={{ marginTop: wp(5), marginLeft: wp(4), width: wp(12), height: wp(12), borderRadius: wp(3), backgroundColor: Colors.white, justifyContent: 'center', alignItems: 'center' }} >
                <AntDesign name='left' size={20} color={'#2D3D54'} />
            </TouchableOpacity>
            <View style={[styles.inputView, { marginTop: wp(4) }]}>

                <View style={styles.inputViewStyle}>

                    <TextInput placeholder='Set your Location here'
                        placeholderTextColor={Colors.lightgrey}
                        keyboardType='default'
                        style={styles.inputStyle}

                    />
                    {/* <Octicons name='location' size={20} color={Colors.buttoncolor} /> */}

                </View>
            </View>
            {/* <ScrollView>
                <Header head='Locationpin' onPress={() => navigation.goBack()} />
                <View style={{ borderWidth: 0.4, borderColor: '#DBDBDB', width: wp(90), alignSelf: 'center' }}>
                    <Image source={images.mapimg} resizeMode='cover' style={{ width: wp(100), height: wp(150) }} />
                </View>
            </ScrollView> */}
        </ImageBackground>
    )
}

export default Locationpin

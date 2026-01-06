import { Image, StyleSheet, Text, View, TouchableOpacity, BackHandler, TextInput, ScrollView } from 'react-native'
import React from 'react'
import Header from '../../components/Header'
import { images, fonts, Colors, styles } from '../../constant/Style'
import { widthPercentageToDP as wp, heightPercentageToDP as hp } from 'react-native-responsive-screen';

const Terms = ({ navigation }) => {
    return (
        <View style={styles.mainContainer}>
            <Header head='Term & Conditions' onPress={() => navigation.goBack()} />
            <View style={{ marginHorizontal: wp(5) }}>
                <Text style={styles.pargraphStyle}>
                    Terms and Conditions” is the document governing the
                    contractual relationship between the provider of a service and its user. On the web, this document is often also called “Terms of Service” (ToS), “Terms of Use”, EULA (“End-User License Agreement”), “General Conditions” or “Legal Notes”.
                </Text>
                <Text style={styles.pargraphStyle}>
                    The Terms and Conditions are nothing other than a contract in which the owner clarifies the conditions of use of its service. Some quick examples are the use of the content (copyright) , the rules that users must follow while interacting with one another on the website / app and, finally, rules related to the cancellation or suspension of a user’s account etc.
                </Text>
                <Text style={styles.pargraphStyle}>
                    The Terms and Conditions therefore, represent the document that helps in dealing with problems or preventing them in the first place. Because of that, the Terms and Conditions are fundamental in many cases in order to mount an adequate and proper defense.
                </Text>
            </View>
        </View>
    )
}

export default Terms

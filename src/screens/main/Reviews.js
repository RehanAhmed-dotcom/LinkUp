import { Image, StyleSheet, Text, View, TouchableOpacity, BackHandler, TextInput, ScrollView, ImageBackground, FlatList } from 'react-native'
import React, { useState } from 'react'
import { images, fonts, Colors, styles } from '../../constant/Style'
import { widthPercentageToDP as wp, heightPercentageToDP as hp } from 'react-native-responsive-screen';
import Feather from 'react-native-vector-icons/Feather'
import Entypo from 'react-native-vector-icons/Entypo'
import Header from '../../components/Header';
import { Rating, AirbnbRating } from 'react-native-ratings';
// import StarRating from 'react-native-star-rating';
const Reviews = ({ navigation }) => {
    // const [rating, setRating] = useState(4);

    const reviewData = [
        {
            id: 1,
            imageR: require('../../assets/reviewpic.png'),
            texthead2: 'Lauren Hales',
            rating: '4.5',
            date: '25 Jan',
            category: 'House Cleaning',

            decsRV: 'Amet minim mollit non deserunt ullamco est sit aliqua dolor do amet. '
        },
        {
            id: 2,
            imageR: require('../../assets/reviewpic.png'),
            texthead2: 'Lauren Hales',
            rating: '4.5',
            date: '25 Jan',
            category: 'House Cleaning',

            decsRV: 'Amet minim mollit non deserunt ullamco est sit aliqua dolor do amet. '

        },
        {
            id: 3,
            imageR: require('../../assets/reviewpic.png'),
            texthead2: 'Lauren Hales',
            rating: '4.5',
            date: '25 Jan',
            category: 'House Cleaning',

            decsRV: 'Amet minim mollit non deserunt ullamco est sit aliqua dolor do amet. '
        },
        {
            id: 4,
            imageR: require('../../assets/reviewpic.png'),
            texthead2: 'Lauren Hales',
            rating: '4.5',
            date: '25 Jan',
            category: 'House Cleaning',

            decsRV: 'Amet minim mollit non deserunt ullamco est sit aliqua dolor do amet.'
        }, {
            id: 5,
            imageR: require('../../assets/reviewpic.png'),
            texthead2: 'Lauren Hales',
            rating: '4.5',
            date: '25 Jan',
            category: 'House Cleaning',

            decsRV: 'Amet minim mollit non deserunt ullamco est sit aliqua dolor do amet.'
        },
    ];
    return (
        <View style={[styles.mainContainer]}>
            <Header head='Reviews' onPress={() => navigation.goBack()} />
            {/* <View style={{ borderWidth: 0.4, borderColor: '#DBDBDB', width: wp(90), alignSelf: 'center' }}>
            </View> */}
            <View style={{ width: wp(90), alignSelf: 'center', marginTop: wp(5), marginBottom: wp(2) }}>
                <Text style={{ fontSize: 16, fontFamily: fonts.semibold, color: Colors.black, }}>Average Rating</Text>
                <View style={{ alignItems: 'center', flexDirection: 'row' }}>

                    {/* <StarRating
                        containerStyle={{}}
                        starStyle={{ paddingRight: wp(1) }}
                        disabled={false}
                        emptyStarColor={'grey'}
                        fullStarColor="#FFBD00"
                        maxStars={5}
                        rating={rating}
                        starSize={12}
                        selectedStar={rating => setRating(rating)}
                    /> */}
                    <View style={{ flexDirection: 'row', alignItems: 'center' }}>
                        <Text style={{ fontSize: 14, color: Colors.black, marginLeft: wp(1) }}>4.0</Text>
                        <Text style={{ fontSize: 14, color: Colors.black, marginLeft: wp(1) }}>(500)</Text>

                    </View>
                </View>
            </View>
            <ScrollView>

                <View style={{ marginLeft: wp(2), marginBottom: wp(2), marginTop: wp(4) }}>
                    <FlatList
                        data={reviewData}
                        keyExtractor={(item) => item.id.toString()}
                        renderItem={({ item, index }) => {
                            const isLastItem = index === reviewData.length - 1;
                            return (
                                <View style={[styles.reviewFlatlist, { width: wp(90), marginBottom: wp(4), backgroundColor: Colors.white, right: index != 0 ? 0 : 0, marginRight: isLastItem ? wp(4) : 0 }]}>
                                    <View style={{ flexDirection: 'row', justifyContent: 'space-between', marginHorizontal: wp(3), }}>
                                        <View style={{ flexDirection: 'row', alignItems: 'center' }}>
                                            <Image source={item.imageR} style={{ width: wp(11), height: wp(11) }} />
                                            <View style={{ marginLeft: wp(2) }}>
                                                <Text style={{ fontSize: 15, fontFamily: fonts.semibold, color: Colors.black }} numberOfLines={1}>{item.texthead2}</Text>
                                                <Text style={{ fontSize: 10, fontFamily: fonts.regular, color: Colors.lightblack, lineHeight: 17 }} numberOfLines={2}>{item.category}</Text>
                                            </View>
                                        </View>
                                        <View>
                                            <Text style={{ fontSize: 12, fontFamily: fonts.regular, color: Colors.lightblack, lineHeight: 19, marginLeft: wp(3) }} numberOfLines={1}>{item.date}</Text>
                                            <View style={{ flexDirection: 'row', marginLeft: wp(2) }}>
                                                <Entypo name='star' size={16} color={'#FFBD00'} />

                                                <Text style={{ fontSize: 14, color: Colors.black, marginLeft: wp(1) }}>{item.rating}</Text>
                                            </View>
                                        </View>
                                    </View>
                                    <View style={{ width: wp(78), alignSelf: 'center', }}>
                                        <Text style={{ fontSize: 12, fontFamily: fonts.regular, color: Colors.lightblack, lineHeight: 17 }} numberOfLines={2}>{item.decsRV}</Text>
                                    </View>
                                </View>
                            )
                        }}
                    />
                </View>
            </ScrollView>
        </View>
    )
}

export default Reviews

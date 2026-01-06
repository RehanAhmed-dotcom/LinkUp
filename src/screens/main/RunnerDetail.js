import {
  Image,
  StyleSheet,
  Text,
  View,
  TouchableOpacity,
  TextInput,
  ScrollView,
  ImageBackground,
  FlatList,
  Modal,
} from 'react-native';
import React, {useState, useEffect} from 'react';
import Header from '../../components/Header';
import {images, fonts, Colors, styles} from '../../constant/Style';
import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from 'react-native-responsive-screen';
import MaterialCommunityIcons from 'react-native-vector-icons/MaterialCommunityIcons';
import Octicons from 'react-native-vector-icons/Octicons';

import AntDesign from 'react-native-vector-icons/AntDesign';
import {AllGetAPI} from '../../components/ApiRoot';
import Loader from '../../components/Loader';
import {useIsFocused} from '@react-navigation/native';
import {useSelector} from 'react-redux';
import moment from 'moment';

const RunnerDetail = ({navigation, route}) => {
  const {item} = route.params;
  console.log('dataaaaa reerer', item?.runner);
  return (
    <View style={[styles.mainContainer]}>
      <View style={styles.HeaderView}>
        <TouchableOpacity
          onPress={() => navigation.goBack()}
          style={styles.arrowStyle}>
          <AntDesign name="left" size={20} color={'#2D3D54'} />
        </TouchableOpacity>
        <Text style={styles.headerText}>
          {item.status == 'active'
            ? 'Active'
            : item.status == 'cancelled'
            ? 'Canceled'
            : item.status == 'accepted'
            ? 'Accepted'
            : 'Completed'}
        </Text>
        {/* <Text style={{ width: wp(25), textAlign: 'center' }}></Text> */}
      </View>
      <ScrollView>
        {/* <View style={{ marginVertical: wp(3) }}>
                    <Text style={{ fontSize: 14, fontFamily: fonts.semibold, color: '#2D3D54', textAlign: 'center' }}>Check Status</Text>
                </View> */}
        <View style={[styles.customerView, {marginTop: wp(3)}]}>
          <View
            style={{
              flexDirection: 'row',
              alignItems: 'center',
              justifyContent: 'space-evenly',
            }}>
            <View>
              <Image
                source={
                  item?.runner?.image
                    ? {uri: item?.runner?.image}
                    : images.avatar2
                }
                resizeMode="contain"
                style={{width: wp(18), height: wp(18)}}
              />
            </View>
            <View>
              <Text
                style={{
                  fontSize: 15,
                  fontFamily: fonts.medium,
                  color: Colors.black,
                }}
                numberOfLines={1}>
                {item?.runner?.fullname}
              </Text>
              <View
                style={{
                  flexDirection: 'row',
                  alignItems: 'center',
                  marginTop: wp(2),
                }}>
                <MaterialCommunityIcons
                  name="email-outline"
                  size={14}
                  color={Colors.buttoncolor}
                />
                <Text
                  style={{
                    fontSize: 12,
                    fontFamily: fonts.regular,
                    marginLeft: wp(1),
                    color: Colors.lightblack,
                    lineHeight: 18,
                  }}
                  numberOfLines={1}>
                  {item?.runner?.email}
                </Text>
              </View>
              <View
                style={{
                  flexDirection: 'row',
                  alignItems: 'center',
                  marginTop: wp(2),
                }}>
                <Octicons
                  name="location"
                  size={14}
                  color={Colors.buttoncolor}
                />
                <Text
                  style={{
                    fontSize: 12,
                    fontFamily: fonts.regular,
                    marginLeft: wp(1),
                    color: Colors.lightblack,
                    lineHeight: 18,
                  }}
                  numberOfLines={1}>
                  {item?.runner?.location}
                </Text>
              </View>
            </View>
          </View>
          <TouchableOpacity
            onPress={() =>
              navigation.navigate('ChatScreen', {item: item?.runner})
            }
            style={{
              width: wp(75),
              flexDirection: 'row',
              justifyContent: 'center',
              alignItems: 'center',
              height: wp(12),
              backgroundColor: Colors.buttoncolor,
              borderRadius: wp(2),
              marginTop: wp(2),
              alignSelf: 'center',
            }}>
            <Image
              source={images.messageIcon}
              style={{width: wp(5), height: wp(5)}}
            />
            <Text
              style={{
                fontSize: 16,
                fontFamily: fonts.semibold,
                color: Colors.white,
                marginLeft: wp(3),
              }}>
              Chat
            </Text>
          </TouchableOpacity>
        </View>
        <View
          style={{
            flexDirection: 'row',
            justifyContent: 'space-evenly',
            alignItems: 'center',
            paddingHorizontal: wp(5),
            marginTop: wp(5),
          }}>
          <Image
            source={images.newJobsIcon}
            resizeMode="contain"
            style={{
              width: wp(22),
              height: wp(22),
              borderWidth: 0.5,
              borderColor: Colors.black,
              borderRadius: wp(3),
            }}
          />
          <View
            style={{
              flexDirection: 'column',
              justifyContent: 'space-evenly',
              alignItems: 'flex-start',
            }}>
            <Text
              style={{
                fontSize: 15,
                fontFamily: fonts.medium,
                color: Colors.black,
              }}
              numberOfLines={1}>
              {item.title}
            </Text>
            {/* <View style={{ flexDirection: 'row', }}>
                            <View style={{ flexDirection: 'row', marginTop: wp(1) }}>
                                <Text style={{ fontSize: 12, fontFamily: fonts.medium, marginLeft: wp(1), color: Colors.black, lineHeight: 19 }} >From</Text>
                                <Text style={{ fontSize: 12, fontFamily: fonts.regular, marginLeft: wp(1), color: Colors.lightblack, lineHeight: 19 }}>3:10 PM</Text>
                            </View>
                            <View style={{ flexDirection: 'row', marginTop: wp(1), marginLeft: wp(2) }}>
                                <Text style={{ fontSize: 12, fontFamily: fonts.medium, marginLeft: wp(1), color: Colors.black, lineHeight: 19 }} >To :</Text>
                                <Text style={{ fontSize: 12, fontFamily: fonts.regular, marginLeft: wp(1), color: Colors.lightblack, lineHeight: 19 }} >04:00 PM</Text>
                            </View>
                        </View> */}
            <View style={{flexDirection: 'row', marginTop: wp(1)}}>
              <Text
                style={{
                  fontSize: 12,
                  fontFamily: fonts.medium,
                  marginLeft: wp(1),
                  color: Colors.black,
                  lineHeight: 19,
                }}>
                Time :
              </Text>
              <Text
                style={{
                  fontSize: 12,
                  fontFamily: fonts.regular,
                  marginLeft: wp(1),
                  color: Colors.lightblack,
                  lineHeight: 19,
                }}>
                {moment(item.time, 'HH:mm:ss').format('hh:mm A')}
              </Text>
            </View>
            <View style={{flexDirection: 'row', marginTop: wp(1)}}>
              <Text
                style={{
                  fontSize: 12,
                  fontFamily: fonts.medium,
                  marginLeft: wp(1),
                  color: Colors.black,
                  lineHeight: 19,
                }}>
                Date :
              </Text>
              <Text
                style={{
                  fontSize: 12,
                  fontFamily: fonts.regular,
                  marginLeft: wp(1),
                  color: Colors.lightblack,
                  lineHeight: 19,
                }}>
                {item.date}
              </Text>
            </View>

            <View style={{flexDirection: 'row', marginTop: wp(1)}}>
              <Text
                style={{
                  fontSize: 12,
                  fontFamily: fonts.medium,
                  marginLeft: wp(1),
                  color: Colors.black,
                  lineHeight: 19,
                }}>
                Fee :
              </Text>
              <Text
                style={{
                  fontSize: 12,
                  fontFamily: fonts.regular,
                  marginLeft: wp(1),
                  color: Colors.lightblack,
                  lineHeight: 19,
                }}>
                ${item.fee}
              </Text>
            </View>
          </View>
        </View>
        <View
          style={{
            width: wp(90),
            borderRadius: wp(3),
            elevation: 2,
            backgroundColor: 'white',
            alignSelf: 'center',
            marginTop: wp(5),
            justifyContent: 'center',
            alignItems: 'center',
            paddingVertical: wp(3),
            // marginBottom: wp(2),
          }}>
          <Text
            style={{
              paddingHorizontal: wp(3),
              color: Colors.black,
              fontFamily: fonts.regular,
              fontSize: 12,
              textAlign: 'center',
              lineHeight: 19,
            }}
            numberOfLines={4}>
            {item.description}
          </Text>
        </View>
        {item?.after_image?
        <>
        <Text style={{fontSize:14,color:Colors.black,marginTop:wp(4),marginLeft:wp(4),fontFamily:fonts.semibold}}>Completed Job Image</Text>
        <View style={{
          width: wp(90),
          height: wp(60),
          borderRadius: wp(3),
          backgroundColor: Colors.white,
          elevation: 2,
          marginTop: wp(2),
          alignSelf: 'center',
          marginBottom: wp(2),
          paddingHorizontal: wp(5),
          paddingVertical: wp(4),
          justifyContent: 'center',
          alignItems: 'center'
        }}>
          
            <Image
              source={{ uri: item?.after_image }}
              style={{
                width: wp(85),
                height: wp(55),
                borderRadius: wp(3),
              }}
              resizeMode='cover' // You can also try 'contain' if 'cover' doesn't fit well
            />
        

        </View>
        </>
        :null}
        {/* <View style={{ marginTop: wp(5), marginHorizontal: wp(5) }}>
                    <Text style={{ fontSize: 14, fontFamily: fonts.semibold, color: '#2D3D54', textAlign: 'left' }}>Address</Text>
                </View> */}
        {/* <View>
                    <Image source={images.mapimg} resizeMode='contain' style={{ width: wp(90), height: wp(60), borderRadius: wp(3), alignSelf: 'center' }} />
                </View> */}
        {/* <View style={styles.paymentView}>
                    <View>
                        <Text style={{ fontSize: 15, fontFamily: fonts.semibold, color: Colors.black }}>Payment Details</Text>
                    </View>
                    <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' }}>
                        <Text style={{ fontSize: 13, fontFamily: fonts.medium, color: Colors.black, lineHeight: 19 }}>Total Service</Text>
                        <Text style={{ fontSize: 13, fontFamily: fonts.bold, color: Colors.lightblack, lineHeight: 19 }}>$100</Text>
                    </View>
                    <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' }}>
                        <Text style={{ fontSize: 13, fontFamily: fonts.medium, color: Colors.black, lineHeight: 19 }}>Service Charge</Text>
                        <Text style={{ fontSize: 13, fontFamily: fonts.bold, color: Colors.lightblack, lineHeight: 19 }}>$5</Text>
                    </View>
                    <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' }}>
                        <Text style={{ fontSize: 13, fontFamily: fonts.medium, color: Colors.black, lineHeight: 19 }}>Additional Charges</Text>
                        <Text style={{ fontSize: 13, fontFamily: fonts.bold, color: Colors.lightblack, lineHeight: 19 }}>XYZ</Text>
                    </View>
                    <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', marginTop: wp(2), borderTopWidth: 1, borderTopColor: Colors.grey, paddingTop: wp(2) }}>

                        <Text style={{ fontSize: 15, fontFamily: fonts.semibold, color: Colors.black, lineHeight: 19 }}>Total Payable mount</Text>
                        <Text style={{ fontSize: 15, fontFamily: fonts.bold, color: Colors.buttoncolor, lineHeight: 19 }}>$105</Text>
                    </View>
                </View> */}
        {/* <View style={{ marginVertical: wp(4) }}>
                <LightButton title1='ACCEPTED' />
            </View> */}
      </ScrollView>
    </View>
  );
};

export default RunnerDetail;

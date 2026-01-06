import {
  Image,
  StyleSheet,
  Text,
  View,
  TouchableOpacity,
  BackHandler,
  TextInput,
  ScrollView,
  ImageBackground,
  FlatList,
} from 'react-native';
import React from 'react';
import {images, fonts, Colors, styles} from '../../constant/Style';
import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from 'react-native-responsive-screen';
import Feather from 'react-native-vector-icons/Feather';
import Entypo from 'react-native-vector-icons/Entypo';
import Header from '../../components/Header';
import MaterialCommunityIcons from 'react-native-vector-icons/MaterialCommunityIcons';
import Octicons from 'react-native-vector-icons/Octicons';
import LightButton from '../../components/LightButton';
import PullToRefreshWrapper from '../../components/PullToRefreshWrapper';

const CancelledBooking = ({navigation}) => {
  const onRefresh = async () => {
    return new Promise(resolve => setTimeout(resolve, 2000));
  };
  return (
    <PullToRefreshWrapper onRefresh={onRefresh}>
      <View style={[styles.mainContainer]}>
        <Header head="Home Cleaning" onPress={() => navigation.goBack()} />
        <ScrollView>
          <View style={{marginVertical: wp(3)}}>
            <Text
              style={{
                fontSize: 14,
                fontFamily: fonts.semibold,
                color: '#2D3D54',
                textAlign: 'center',
              }}>
              Check Status
            </Text>
          </View>
          <View style={styles.customerView}>
            <View
              style={{
                flexDirection: 'row',
                alignItems: 'center',
                justifyContent: 'space-evenly',
              }}>
              <View>
                <Image
                  source={images.customerImg}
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
                  Rose Customer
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
                    example@gmail.com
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
                    1901 Thornridge Cirav...
                  </Text>
                </View>
              </View>
            </View>
            <TouchableOpacity
              onPress={() => navigation.navigate('ChatScreen_User')}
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
              source={images.houseCleaning}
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
                Apartment Cleaning
              </Text>
              <View style={{flexDirection: 'row'}}>
                <View style={{flexDirection: 'row', marginTop: wp(1)}}>
                  <Text
                    style={{
                      fontSize: 12,
                      fontFamily: fonts.medium,
                      marginLeft: wp(1),
                      color: Colors.black,
                      lineHeight: 19,
                    }}>
                    From
                  </Text>
                  <Text
                    style={{
                      fontSize: 12,
                      fontFamily: fonts.regular,
                      marginLeft: wp(1),
                      color: Colors.lightblack,
                      lineHeight: 19,
                    }}>
                    3:10 PM
                  </Text>
                </View>
                <View
                  style={{
                    flexDirection: 'row',
                    marginTop: wp(1),
                    marginLeft: wp(2),
                  }}>
                  <Text
                    style={{
                      fontSize: 12,
                      fontFamily: fonts.medium,
                      marginLeft: wp(1),
                      color: Colors.black,
                      lineHeight: 19,
                    }}>
                    To :
                  </Text>
                  <Text
                    style={{
                      fontSize: 12,
                      fontFamily: fonts.regular,
                      marginLeft: wp(1),
                      color: Colors.lightblack,
                      lineHeight: 19,
                    }}>
                    04:00 PM
                  </Text>
                </View>
              </View>
              <View
                style={{
                  flexDirection: 'row',
                  marginTop: wp(1),
                  marginLeft: wp(2),
                }}>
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
                  12-06-2023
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
              On sait depuis longtemps que travailler avec du texte lisible et
              contenant du sens est source de distractions, et empêche de se
              concentrer sur la mise en page elle
            </Text>
          </View>
          <View style={{marginTop: wp(5), marginHorizontal: wp(5)}}>
            <Text
              style={{
                fontSize: 14,
                fontFamily: fonts.semibold,
                color: '#2D3D54',
                textAlign: 'left',
              }}>
              Address
            </Text>
          </View>
          <View>
            <Image
              source={images.mapimg}
              resizeMode="contain"
              style={{
                width: wp(90),
                height: wp(60),
                borderRadius: wp(3),
                alignSelf: 'center',
              }}
            />
          </View>
          <View style={styles.paymentView}>
            <View>
              <Text
                style={{
                  fontSize: 15,
                  fontFamily: fonts.semibold,
                  color: Colors.black,
                }}>
                Payment Details
              </Text>
            </View>
            <View
              style={{
                flexDirection: 'row',
                alignItems: 'center',
                justifyContent: 'space-between',
              }}>
              <Text
                style={{
                  fontSize: 13,
                  fontFamily: fonts.medium,
                  color: Colors.black,
                  lineHeight: 19,
                }}>
                Total Service
              </Text>
              <Text
                style={{
                  fontSize: 13,
                  fontFamily: fonts.bold,
                  color: Colors.lightblack,
                  lineHeight: 19,
                }}>
                $100
              </Text>
            </View>
            <View
              style={{
                flexDirection: 'row',
                alignItems: 'center',
                justifyContent: 'space-between',
              }}>
              <Text
                style={{
                  fontSize: 13,
                  fontFamily: fonts.medium,
                  color: Colors.black,
                  lineHeight: 19,
                }}>
                Service Charge
              </Text>
              <Text
                style={{
                  fontSize: 13,
                  fontFamily: fonts.bold,
                  color: Colors.lightblack,
                  lineHeight: 19,
                }}>
                $5
              </Text>
            </View>
            <View
              style={{
                flexDirection: 'row',
                alignItems: 'center',
                justifyContent: 'space-between',
              }}>
              <Text
                style={{
                  fontSize: 13,
                  fontFamily: fonts.medium,
                  color: Colors.black,
                  lineHeight: 19,
                }}>
                Additional Charges
              </Text>
              <Text
                style={{
                  fontSize: 13,
                  fontFamily: fonts.bold,
                  color: Colors.lightblack,
                  lineHeight: 19,
                }}>
                XYZ
              </Text>
            </View>
            <View
              style={{
                flexDirection: 'row',
                alignItems: 'center',
                justifyContent: 'space-between',
                marginTop: wp(2),
                borderTopWidth: 1,
                borderTopColor: Colors.grey,
                paddingTop: wp(2),
              }}>
              <Text
                style={{
                  fontSize: 15,
                  fontFamily: fonts.semibold,
                  color: Colors.black,
                  lineHeight: 19,
                }}>
                Total Payable mount
              </Text>
              <Text
                style={{
                  fontSize: 15,
                  fontFamily: fonts.bold,
                  color: Colors.buttoncolor,
                  lineHeight: 19,
                }}>
                $105
              </Text>
            </View>
          </View>
          <View style={{marginBottom: 15}}></View>
        </ScrollView>
      </View>
    </PullToRefreshWrapper>
  );
};

export default CancelledBooking;

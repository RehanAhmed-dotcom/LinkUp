import {
  Image,
  StyleSheet,
  Text,
  View,
  TouchableOpacity,
  BackHandler,
  TextInput,
  ScrollView,
  Modal,
  FlatList,
} from 'react-native';
import React, {useState} from 'react';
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
import {Rating, AirbnbRating} from 'react-native-ratings';
import PullToRefreshWrapper from '../../components/PullToRefreshWrapper';

const CompletedBooking = ({navigation}) => {
  const onRefresh = async () => {
    return new Promise(resolve => setTimeout(resolve, 2000));
  };

  const [rating, setRating] = useState(4);
  const [review, setReview] = useState('');
  const [modalVisible, setModalVisible] = useState(false);
  const handlePress = () => {
    setModalVisible(true);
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
          {/* <TouchableOpacity onPress={handlePress} style={{ flexDirection: 'row', justifyContent: 'center', alignItems: 'center', marginTop: wp(1) }}>
                    <Entypo name='star' size={16} color={'#FFBD00'} />
                    <Text style={{ fontSize: 15, fontFamily: fonts.semibold, color: Colors.buttoncolor, marginLeft: wp(1) }}>Rate Us</Text>
                </TouchableOpacity> */}

          {/* <View style={{ marginVertical: wp(4) }}>
                        <LightButton title1='Rate Us' onPress1={handlePress} />
                    </View> */}
          <View
            style={{
              flexDirection: 'row',
              justifyContent: 'space-around',
              alignItems: 'center',
              marginVertical: wp(4),
            }}>
            <TouchableOpacity
              onPress={() => navigation.navigate('HairCare')}
              style={{
                width: wp(40),
                height: wp(13),
                justifyContent: 'center',
                alignItems: 'center',
                borderRadius: wp(2),
                backgroundColor: Colors.buttoncolor,
              }}>
              <Text
                style={{
                  fontSize: 16,
                  color: Colors.white,
                  fontFamily: fonts.semibold,
                }}>
                Again Booking
              </Text>
            </TouchableOpacity>
            <TouchableOpacity
              onPress={handlePress}
              style={{
                width: wp(40),
                height: wp(13),
                justifyContent: 'center',
                alignItems: 'center',
                borderRadius: wp(2),
                borderWidth: 1,
                borderColor: Colors.buttoncolor,
              }}>
              <Text
                style={{
                  fontSize: 16,
                  color: Colors.black,
                  fontFamily: fonts.semibold,
                }}>
                Rate Us
              </Text>
            </TouchableOpacity>
          </View>
          <Modal
            animationType="slide"
            transparent={true}
            visible={modalVisible}
            onRequestClose={() => {
              setModalVisible(false);
            }}>
            {/* <TouchableWithoutFeedback onPress={() => setModalVisible(false)}> */}
            <View
              style={{
                flex: 1,
                justifyContent: 'center',
                alignItems: 'center',
                backgroundColor: 'rgba(0, 0, 0, 0.5)',
              }}>
              <View
                style={{
                  width: wp(95),
                  paddingVertical: wp(5),
                  backgroundColor: Colors.background,
                  borderRadius: wp(3),
                }}>
                <Image
                  source={images.ratingpic}
                  style={{
                    width: wp(45),
                    height: wp(45),
                    marginTop: wp(2),
                    alignSelf: 'center',
                  }}
                />

                <View style={{alignItems: 'center', marginTop: wp(5)}}>
                  <AirbnbRating
                    starContainerStyle={{marginLeft: wp(2)}}
                    count={5}
                    reviews={['Bad', 'OK', 'Good', 'Very Good', 'Excelent']}
                    defaultRating={4}
                    size={20}
                    showRating
                    minValue={1}
                    onFinishRating={value => setRating(value)}
                  />
                </View>
                <View
                  style={{
                    width: wp(85),
                    height: wp(25),
                    borderRadius: wp(3),
                    elevation: 2,
                    backgroundColor: 'white',
                    alignSelf: 'center',
                    marginVertical: wp(3),
                  }}>
                  <TextInput
                    style={{
                      paddingHorizontal: wp(3),
                      color: Colors.black,
                      fontFamily: fonts.regular,
                      fontSize: 13,
                    }}
                    multiline
                    placeholder="Write your feedback"
                    placeholderTextColor={Colors.lightblack}
                    value={review}
                    onChangeText={text => setReview(text)}
                  />
                </View>
                {/* <View style={{ width: wp(85), height: wp(25), borderRadius: wp(3), elevation: 2, backgroundColor: 'white', alignSelf: 'center', marginVertical: wp(3), justifyContent: 'center', alignItems: 'center' }}>
                                <Text style={{ paddingHorizontal: wp(3), color: Colors.black, fontFamily: fonts.regular, fontSize: 12, textAlign: 'center', lineHeight: 17 }} numberOfLines={4}>50% of amount is deducted from your account,
                                    because no user respond
                                    to service provider and order is not
                                    cancelled within its time limit</Text>
                            </View> */}

                <TouchableOpacity
                  onPress={() => setModalVisible(false)}
                  style={{
                    width: wp(85),
                    height: wp(13),
                    borderRadius: wp(2),
                    backgroundColor: Colors.buttoncolor,
                    justifyContent: 'center',
                    alignItems: 'center',
                    marginVertical: wp(4),
                    alignSelf: 'center',
                  }}>
                  <Text
                    style={{
                      fontSize: 16,
                      color: Colors.white,
                      fontFamily: fonts.bold,
                    }}>
                    SUBMIT
                  </Text>
                </TouchableOpacity>
              </View>
            </View>
            {/* </TouchableWithoutFeedback> */}
          </Modal>
          <View style={{marginBottom: 15}}></View>
        </ScrollView>
      </View>
    </PullToRefreshWrapper>
  );
};

export default CompletedBooking;

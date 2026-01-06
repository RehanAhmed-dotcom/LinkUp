import {
  Image,
  StyleSheet,
  Text,
  View,
  TouchableOpacity,
  Alert,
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
import moment from 'moment';
import {Rating, AirbnbRating} from 'react-native-ratings';
import {PostAPiwithToken} from '../../components/ApiRoot';
import Loader from '../../components/Loader';
import {useSelector} from 'react-redux';
import AntDesign from 'react-native-vector-icons/AntDesign';
import {useSafeAreaInsets} from 'react-native-safe-area-context';
import Toast from 'react-native-toast-message';

const NewBooking = ({navigation, route}) => {
  const {item} = route.params;
  console.log('my item data on again', JSON.stringify(item));
  const user = useSelector(state => state.user.user);

  const [isloading, setIsLoading] = useState(false);

  const [rating, setRating] = useState(0);
  const [review, setReview] = useState('');
  const [modalVisible, setModalVisible] = useState(false);
  const handlePress = () => {
    setModalVisible(true);
  };

  const ratingApi = () => {
    const formdata = new FormData();
    const token = user.api_token;
    if (!review || !rating) {
      Alert.alert('stars or filed is required');
      return;
    }
    formdata.append('service_id', item.service_id ? item.service_id : item.id);
    formdata.append('message', review);
    formdata.append('rating', rating);

    setIsLoading(true);
    PostAPiwithToken({url: 'rating', Token: token}, formdata)
      .then(res => {
        setIsLoading(false);
        setModalVisible(false);
        if (res.status === 'success') {
          console.log('ratinggggggggggg:', res);
        } else {
          console.log('API response status not success:', res);
          setModalVisible(false);
        }
        setReview('');
        setRating('');
      })
      .catch(err => {
        setIsLoading(false);
        setModalVisible(false);
        console.log('API error:', err);
      });
  };
  const {top} = useSafeAreaInsets();
  return (
    <View style={[styles.mainContainer, {marginTop: top}]}>
      <Header head={item.status} onPress={() => navigation.goBack()} />
      <ScrollView>
        {/* <View style={{ marginVertical: wp(3) }}>
                    <Text style={{ fontSize: 14, fontFamily: fonts.semibold, color: '#2D3D54', textAlign: 'center' }}>Check Status</Text>
                </View> */}
        <View style={[styles.customerView, {marginVertical: wp(3)}]}>
          <View
            style={{
              flexDirection: 'row',
              alignItems: 'center',
              justifyContent: 'space-evenly',
            }}>
            <View>
              <Image
                source={
                  item.service.seller.image
                    ? {uri: item.service.seller.image}
                    : images.avatar2
                }
                resizeMode="contain"
                style={{width: wp(18), height: wp(18), borderRadius: wp(9)}}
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
                {item.service.seller.fullname}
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
                  {item.service.seller.email}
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
                  {item.service.seller.location}
                </Text>
              </View>
            </View>
          </View>
          <TouchableOpacity
            onPress={() =>
              navigation.navigate('ChatScreen', {item: item.service.seller})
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
            source={{uri: item.service.sub_cat.icon}}
            resizeMode="cover"
            style={{
              width: wp(22),
              height: wp(22),
              borderRadius: wp(3),
              borderWidth: 0.5,
              borderColor: Colors.black,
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
              {item.service.sub_cat.name}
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
                  Time
                </Text>
                <Text
                  style={{
                    fontSize: 12,
                    fontFamily: fonts.regular,
                    marginLeft: wp(1),
                    color: Colors.lightblack,
                    lineHeight: 19,
                  }}>
                  {moment(item.time_slot, 'HH:mm:ss').format('hh:mm A')}
                </Text>
              </View>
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
                {moment(item.date).format('YYYY-MM-DD')}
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
            {item.note}
          </Text>
        </View>
        <View style={{marginTop: wp(3), marginHorizontal: wp(5)}}>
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
                fontSize: 14,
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
                fontFamily: fonts.medium,
                color: Colors.lightblack,
                lineHeight: 19,
              }}>
              ₱{item.price}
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
                fontFamily: fonts.medium,
                color: Colors.lightblack,
                lineHeight: 19,
              }}>
              ₱5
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
                fontFamily: fonts.medium,
                color: Colors.lightblack,
                lineHeight: 19,
              }}>
              ₱5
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
                fontFamily: fonts.semibold,
                color: Colors.buttoncolor,
                lineHeight: 19,
              }}>
              ₱{parseInt(item.price) + 10}
            </Text>
          </View>
        </View>
        {item.status === 'Completed' ? (
          <View
            style={{
              flex: 1,
              flexDirection: 'row',
              justifyContent: 'space-around',
              alignItems: 'center',
              marginVertical: wp(4),
            }}>
            <TouchableOpacity
              // disabled={item.service.enable === '0'}
              onPress={() => {
                if (item.service.enable === '1') {
                  navigation.navigate('HairCare', {item:item?.service});
                } else {
                  Toast.show({
                    type: 'error',
                    text1: 'Service Disabled',
                    text2: 'can`t book service for now',
                    topOffset: 80,
                  });
                }
              }}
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
                Book Again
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
        ) : (
          <View>
            {/* <Text style={{ fontSize: 15, color: 'red' }}>dhfldsfhdhfdf</Text> */}
          </View>
        )}

        {/* <View style={{ marginVertical: wp(4) }}>
                    <LightButton title1='IN Progress' />
                </View> */}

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
              <TouchableOpacity
                onPress={() => setModalVisible(false)}
                style={{position: 'absolute', top: wp(3), right: wp(3)}}>
                <AntDesign name="close" size={20} color={Colors.black} />
              </TouchableOpacity>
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
                  reviews={['Bad', 'OK', 'Good', 'Very Good', 'Excellent']}
                  defaultRating={0}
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
                    verticalAlign: 'top',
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
                onPress={() => ratingApi()}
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
        <Loader visible={isloading} />
        <View style={{marginBottom: 15}}></View>
      </ScrollView>
    </View>
  );
};

export default NewBooking;

import {
  Image,
  StyleSheet,
  Text,
  View,
  TouchableOpacity,
  Modal,
  TextInput,
  ScrollView,
  Alert,
  ImageBackground,
  FlatList,
  Platform,
} from 'react-native';
import React, { useState, useEffect, useRef } from 'react';
import { images, fonts, Colors, styles } from '../../constant/Style';
import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from 'react-native-responsive-screen';
import AntDesign from 'react-native-vector-icons/AntDesign';
import Entypo from 'react-native-vector-icons/Entypo';
import Ionicons from 'react-native-vector-icons/Ionicons';
import Header from '../../components/Header';
import MainButton from '../../components/MainButton';
import DateTimePicker from 'react-native-modal-datetime-picker';
import moment from 'moment';
import PullToRefreshWrapper from '../../components/PullToRefreshWrapper';
import { useSelector } from 'react-redux';
import Loader from '../../components/Loader';
import { PostAPiwithToken } from '../../components/ApiRoot';
import { useIsFocused } from '@react-navigation/native';
import { SwiperFlatList } from 'react-native-swiper-flatlist';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import Toast from 'react-native-toast-message';

const FeaturedItemDetails = ({ navigation, route }) => {
  const isFocused = useIsFocused();

  const { item } = route.params;
  console.log('item data', item);
  const user = useSelector(state => state.user.user);

  const [isloading, setIsLoading] = useState(false);

  const onRefresh = async () => {
    return new Promise(resolve => setTimeout(resolve, 2000));
  };
  const [serviceDetail, setserviceDetail] = useState();
  const [serviceRating, setserviceRating] = useState([]);

  const [confirm, setconfirm] = useState(false);
  const [confirm2, setconfirm2] = useState(false);
  const close1modal = () => {
    setconfirm(false);
  };

  const [propertytype, setPropertyType] = useState(false);
  const [propdata, setpropdata] = useState('');
  const prop = [
    '1 PM - 1:45 PM',
    '3 PM - 3:45 PM',
    '6:15 PM - 7 PM',
    '1 PM - 1:45 PM',
    '3 PM - 3:45 PM',
    '6:15 PM - 7 PM',
  ];
  const [dates, setdates] = useState('');

  const [isDatePickerVisible, setDatePickerVisibility] = useState(false);
  const [SelectedDate, setSelectedDate] = useState('');
  const [description, setDescription] = useState('');
  // console.log('setDatePickerVisibility', isDatePickerVisible);
  // console.log('confirm', confirm);
  const showDatePicker = () => {
    setDatePickerVisibility(true);
  };

  const hideDatePicker = () => {
    setDatePickerVisibility(false);
  };

  const handleConfirm = date => {
    const selectedDay = moment(date).format('dddd'); // Get the day from selected date
    const availableDays = serviceDetail.days; // Available service days

    if (availableDays.includes(selectedDay)) {
      // If the selected day is available
      setSelectedDate(moment(date).format('YYYY-MM-DD'));
      hideDatePicker();
    } else {
      // If the selected day is not available, show a toast message
      Toast.show({
        type: 'error',
        text1: 'Service Unavailable',
        text2: `Service is not available on ${selectedDay}`,
      });
      hideDatePicker();
      close1modal()


    }
  };

  const generateTimeSlots = (startTime, endTime, interval) => {
    const start = moment(startTime, 'hh:mm A');
    const end = moment(endTime, 'hh:mm A');
    const slots = [];

    while (start < end) {
      const nextSlot = moment(start).add(interval, 'hours');
      slots.push(`${start.format('hh:mm A')} - ${nextSlot.format('hh:mm A')}`);
      start.add(interval, 'hours');
    }

    return slots;
  };

  const swiperRef = useRef(null);

  const [currentIndex, setCurrentIndex] = useState(0);
  const [isModalVisible, setModalVisible] = useState(false);
  const [selectedImage, setSelectedImage] = useState('');
  const handlePrevious = () => {
    if (currentIndex > 0) {
      swiperRef.current.scrollToIndex({ index: currentIndex - 1 });
      setCurrentIndex(currentIndex - 1);
    }
  };

  const handleNext = () => {
    if (currentIndex < serviceDetail?.images.length - 1) {
      swiperRef.current.scrollToIndex({ index: currentIndex + 1 });
      setCurrentIndex(currentIndex + 1);
    }
  };

  const handleImagePress = imageUri => {
    setSelectedImage(imageUri);
    setModalVisible(true);
  };

  const close3Modal = () => {
    setModalVisible(false);
    setSelectedImage('');
  };

  useEffect(() => {
    if (confirm2) {
      const timer = setTimeout(() => {
        setconfirm2(false);
        navigation.navigate('ChatScreen', { item: serviceDetail.seller });
      }, 4000);

      return () => clearTimeout(timer);
    }
  }, [confirm2]);

  const BookingApi = () => {
    const formdata = new FormData();
    const token = user.api_token;
    formdata.append('service_id', item.id);
    if (!SelectedDate || !description || !propdata) {
      Alert.alert('All fields are required.');
      return;
    }
    formdata.append('time_slot', propdata);
    formdata.append('date', SelectedDate);
    formdata.append('note', description);

    setIsLoading(true);
    PostAPiwithToken({ url: 'createBooking', Token: token }, formdata)
      .then(res => {
        // console.log('API response status not success:', res);

        if (res.status === 'success') {
          setIsLoading(false);

          setconfirm(false), setconfirm2(true);
          setpropdata('');
          setSelectedDate('');
          setDescription('');

          // console.log('Response:', res);
        } else {
          // console.log('API response status not success:', res);
          setIsLoading(false);
        }
      })
      .catch(err => {
        setIsLoading(false);
        // console.log('API error:', err);
      });
  };
  const itemApi = () => {
    const formdata = new FormData();
    const token = user.api_token;
    formdata.append('service_id', item.service_id ? item.service_id : item.id);

    setIsLoading(true);
    PostAPiwithToken({ url: 'serviceDetail', Token: token }, formdata)
      .then(res => {
        setIsLoading(false);
        if (res.status === 'success') {
          setserviceDetail(res.data);
          setserviceRating(res?.data?.ratings);

          // console.log('hjhkhhhlkhilhkh:', JSON.stringify(res?.data));
        } else {
          // console.log('API response status not success:', res.data);
        }
      })
      .catch(err => {
        setIsLoading(false);
        // console.log('API error:', err);
      });
  };

  useEffect(() => {
    if (isFocused) {
      itemApi();
    }
  }, [isFocused]);

  const timeSlots = generateTimeSlots(item.start_time, item.end_time, 1);
  const { top } = useSafeAreaInsets();
  return (
    <PullToRefreshWrapper onRefresh={onRefresh}>
      <View
        style={[
          styles.mainContainer,
          { paddingTop: Platform.OS == 'ios' ? top : 0 },
        ]}>
        <ScrollView>
          <View>
            <View style={{ position: 'relative' }}>
              <SwiperFlatList
                ref={swiperRef}
                data={serviceDetail?.images}
                showPagination={true}
                paginationActiveColor="white"
                paginationStyle={{
                  marginBottom: wp(14),
                  // backgroundColor: 'red',
                  width: wp(60),
                  overflow: 'hidden',
                }}
                paginationStyleItemActive={{
                  width: 10,
                  height: 6,
                  backgroundColor: 'white',
                }}
                paginationStyleItemInactive={{
                  width: 6,
                  height: 6,
                  backgroundColor: 'gray',
                }}
                paginationStyleItem={{
                  width: 40,
                }}
                keyExtractor={item => item.id.toString()}
                renderItem={({ item, index }) => (
                  <TouchableOpacity
                    onPress={() => handleImagePress(item.image)}
                    activeOpacity={0.7}>
                    <ImageBackground
                      source={{ uri: item.image }}
                      resizeMode="cover"
                      style={{
                        width: wp(100),
                        height: wp(68),
                        marginRight: index === 1 ? wp(0) : 0,
                      }}
                    />
                  </TouchableOpacity>
                )}
                onChangeIndex={({ index }) => setCurrentIndex(index)}
                onScrollToIndexFailed={() => { }}
                scrollEnabled={false} // Disable swipe gestures
                autoplay={false}
              />
              <TouchableOpacity
                onPress={handlePrevious}
                style={{
                  position: 'absolute',
                  top: wp(30),
                  left: wp(4),
                  width: wp(12),
                  height: wp(12),
                  borderRadius: wp(3),
                  justifyContent: 'center',
                  alignItems: 'center',
                  zIndex: 1,
                }}>
                <AntDesign name="left" size={20} color={'white'} />
              </TouchableOpacity>
              <TouchableOpacity
                onPress={handleNext}
                style={{
                  position: 'absolute',
                  top: wp(30),
                  right: wp(4),
                  width: wp(12),
                  height: wp(12),
                  borderRadius: wp(3),
                  justifyContent: 'center',
                  alignItems: 'center',
                  zIndex: 1,
                }}>
                <AntDesign name="right" size={20} color={'white'} />
              </TouchableOpacity>
              <TouchableOpacity
                onPress={() => navigation.goBack()}
                style={{
                  position: 'absolute',
                  top: wp(5),
                  left: wp(4),
                  width: wp(12),
                  height: wp(12),
                  borderRadius: wp(3),
                  backgroundColor: '#DBEBF1',
                  justifyContent: 'center',
                  alignItems: 'center',
                  zIndex: 1,
                }}>
                <AntDesign name="left" size={20} color={'#2D3D54'} />
              </TouchableOpacity>
            </View>
          </View>
          <View style={styles.hairtopView}>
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
                  marginRight: wp(1),
                }}>
                Category
              </Text>
              {/* <AntDesign name='right' size={14} color={Colors.black} /> */}
              <Text
                style={{
                  fontSize: 13,
                  fontFamily: fonts.semibold,
                  color: Colors.buttoncolor,
                  marginRight: wp(1),
                }}>
                {serviceDetail?.sub_cat?.category?.name}
              </Text>
            </View>
            <View>
              <Text style={[styles.headerText, { textAlign: 'left' }]}>
                {serviceDetail?.sub_cat?.name}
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
                  fontSize: 16,
                  fontFamily: fonts.semibold,
                  color: Colors.buttoncolor,
                  textAlign: 'center',
                  marginLeft: wp(1),
                }}>
                ₱{serviceDetail?.price}
              </Text>

              <View
                style={{
                  width: wp(15),
                  flexDirection: 'row',
                  justifyContent: 'space-evenly',
                  alignItems: 'center',
                  alignSelf: 'center',
                  borderRadius: wp(1),
                }}>
                <Entypo name="star" size={22} color={'#FFBD00'} />
                <Text
                  style={{
                    fontSize: 16,
                    fontFamily: fonts.semibold,
                    color: Colors.black,
                  }}
                  numberOfLines={1}>
                  {serviceDetail?.avgRating
                    ? Number(serviceDetail?.avgRating).toFixed(1)
                    : 'N/A'}
                </Text>
              </View>
            </View>
          </View>
          <View
            style={{
              flexDirection: 'row',
              justifyContent: 'space-between',
              alignItems: 'center',
              marginHorizontal: wp(5),
              marginTop: wp(3),
              borderBottomWidth: 1,
              borderBottomColor: Colors.grey,
              paddingBottom: wp(3),
            }}>
            <Text
              style={{
                fontSize: 14,
                fontFamily: fonts.semibold,
                color: Colors.black,
              }}>
              Created by:
            </Text>

            <Text
              style={{
                fontSize: 14,
                fontFamily: fonts.medium,
                color: '#1DBA9B',
              }}>
              {serviceDetail?.seller?.type}
            </Text>
          </View>
          <View
            style={{
              flexDirection: 'row',
              justifyContent: 'space-between',
              alignItems: 'center',
              marginHorizontal: wp(5),
              marginTop: wp(3),
              borderBottomWidth: 1,
              borderBottomColor: Colors.grey,
              paddingBottom: wp(3),
            }}>
            <Text
              style={{
                fontSize: 14,
                fontFamily: fonts.semibold,
                color: Colors.black,
              }}>
              Booking Days:
            </Text>
            <Text
              style={{
                fontSize: 14,
                fontFamily: fonts.regular,
                color: Colors.lightblack,
              }}>
              {serviceDetail?.days[0]} - {serviceDetail?.days[serviceDetail?.days?.length - 1]}
            </Text>
          </View>
          <View style={styles.switch2Container}>
            <Text style={styles.labelTExt}>Description</Text>
          </View>
          <View style={{ marginHorizontal: wp(5) }}>
            <Text
              style={[
                styles.pargraphStyle,
                { textAlign: 'left', marginTop: wp(2), lineHeight: 21 },
              ]}>
              {serviceDetail?.description}
            </Text>
          </View>
          <View style={styles.switch2Container}>
            <Text style={styles.labelTExt}>Reviews</Text>
            {serviceRating?.length > 3 ? (
              <TouchableOpacity onPress={() => navigation.navigate('Reviews')}>
                <Text style={styles.seeText}>View all</Text>
              </TouchableOpacity>
            ) : (
              <View></View>
            )}
          </View>
          {serviceRating?.length <= 0 ? (
            <View style={{ marginTop: wp(2) }}>
              <Text
                style={{
                  fontSize: 14,
                  fontFamily: fonts.medium,
                  color: Colors.black,
                  textAlign: 'center',
                }}>
                No Reviews yet
              </Text>
            </View>
          ) : (
            <View
              style={{
                marginLeft: wp(2),
                marginBottom: wp(3),
                marginTop: wp(2),
              }}>
              <FlatList
                data={serviceRating}
                keyExtractor={item => item.id.toString()}
                horizontal
                renderItem={({ item, index }) => {
                  const isLastItem = index === serviceRating?.length - 1;
                  return (
                    <View
                      style={[
                        styles.reviewFlatlist,
                        {
                          elevation: 2,
                          marginBottom: wp(1),
                          right: index != 0 ? 0 : 0,
                          marginRight: isLastItem ? wp(4) : 0,
                        },
                      ]}>
                      <View
                        style={{
                          marginHorizontal: wp(3),
                          marginTop: wp(-3),
                          paddingVertical: wp(2),
                        }}>
                        <View
                          style={{
                            flexDirection: 'row',
                            alignItems: 'center',
                            justifyContent: 'center',
                          }}>
                          <Image
                            source={{ uri: item.user.image }}
                            resizeMode="cover"
                            style={{
                              width: wp(12),
                              height: wp(12),
                              borderRadius: wp(6),
                            }}
                          />
                          <View
                            style={{
                              marginLeft: wp(2),
                              flexDirection: 'row',
                              width: wp(63),
                              // alignItems: 'center',
                              justifyContent: 'space-between',
                            }}>
                            <View>
                              <Text
                                style={{
                                  fontSize: 15,
                                  fontFamily: fonts.medium,
                                  color: Colors.black,
                                }}
                                numberOfLines={1}>
                                {item?.user?.fullname}
                              </Text>
                              <Text
                                style={{
                                  fontSize: 10,
                                  fontFamily: fonts.regular,
                                  color: Colors.lightblack,
                                  lineHeight: 19,
                                  // marginLeft: wp(3),
                                }}
                                numberOfLines={1}>
                                {moment(item?.created_at).format(
                                  'hh:mm A YYYY-MM-DD',
                                )}
                              </Text>
                            </View>
                            <View
                              style={{ flexDirection: 'row', marginLeft: wp(2) }}>
                              <Entypo name="star" size={16} color={'#FFBD00'} />

                              <Text
                                style={{
                                  fontSize: 14,
                                  color: Colors.black,
                                  marginLeft: wp(1),
                                }}>
                                {Number(item?.rating).toFixed(1)}
                              </Text>
                            </View>
                          </View>
                        </View>
                      </View>
                      <View style={{ width: wp(78), alignSelf: 'center' }}>
                        <Text
                          style={{
                            fontSize: 12,
                            fontFamily: fonts.regular,
                            color: Colors.lightblack,
                            lineHeight: 17,
                            marginTop: wp(2),
                          }}
                          numberOfLines={2}>
                          {item?.message}
                        </Text>
                      </View>
                    </View>
                  );
                }}
              />
            </View>
          )}
          {/* <View style={styles.switch2Container}>
            <Text style={styles.labelTExt}>Included Services</Text>
          </View>
          {serviceDetail?.include_services?.length > 0 ? (
            <View
              style={{
                marginBottom: wp(2),
                marginTop: wp(4),
                marginHorizontal: wp(4),
              }}>
              <FlatList
                data={serviceDetail?.include_services}
                keyExtractor={item => item.id.toString()}
                renderItem={({item, index}) => {
                  return (
                    <View
                      style={[
                        styles.HairCareView,
                        {borderBottomWidth: 1, borderBottomColor: '#DBDBDB'},
                      ]}>
                      <View
                        style={{
                          flexDirection: 'row',
                          alignItems: 'center',
                          justifyContent: 'space-between',
                        }}>
                        <View style={{width: wp(22), marginLeft: wp(2)}}>
                          <Image
                            source={{uri: item?.service_image}}
                            resizeMode="contain"
                            style={[
                              styles.SubimgStyle,
                              {width: wp(20), height: wp(13)},
                            ]}
                          />
                        </View>
                        <View style={{width: wp(44), marginLeft: wp(1)}}>
                          <Text
                            style={{
                              fontSize: 14,
                              fontFamily: fonts.semibold,
                              color: Colors.black,
                            }}
                            numberOfLines={1}>
                            {item?.service_name}
                          </Text>
                          <Text
                            style={{
                              fontSize: 12,
                              fontFamily: fonts.regular,
                              color: Colors.lightblack,
                              lineHeight: 17,
                              marginTop: wp(1),
                            }}
                            numberOfLines={2}>
                            {item.service_description}
                          </Text>
                        </View>
                        <View
                          style={{
                            flexDirection: 'column',
                            justifyContent: 'space-evenly',
                            width: wp(23),
                            height: wp(22),
                          }}>
                          <View style={{width: wp(22)}}>
                            <Text
                              style={{
                                fontSize: 11,
                                color: Colors.buttoncolor,
                                fontFamily: fonts.medium,
                                marginLeft: wp(2),
                              }}>
                              Package Price
                            </Text>
                          </View>
                          <View style={{width: wp(22)}}>
                            <Text
                              style={{
                                fontSize: 17,
                                fontFamily: fonts.bold,
                                color: Colors.buttoncolor,
                                textAlign: 'right',
                              }}>
                              ₱{item?.service_price}
                            </Text>
                          </View>
                        </View>
                      </View>
                    </View>
                  );
                }}
              />
            </View>
          ) : (
            <View style={{marginTop: wp(2)}}>
              <Text
                style={{
                  fontSize: 14,
                  fontFamily: fonts.medium,
                  color: Colors.black,
                  textAlign: 'center',
                }}>
                No Included Services Available
              </Text>
            </View>
          )} */}

          <TouchableOpacity
            style={[
              styles.SubCategoryView,
              { alignSelf: 'center', marginTop: wp(3) },
            ]}
            onPress={() =>
              navigation.navigate('ChatScreen', { item: serviceDetail?.seller })
            }
            activeOpacity={0.7}>
            <View
              style={{
                width: wp(84),
                height: wp(22),
                flexDirection: 'row',
                alignItems: 'center',
                justifyContent: 'space-between',
                marginHorizontal: wp(3),
              }}>
              <Image
                source={
                  serviceDetail?.seller?.image
                    ? { uri: serviceDetail?.seller?.image }
                    : images.avatar2
                }
                resizeMode="contain"
                style={{ width: wp(16), height: wp(16), borderRadius: wp(8) }}
              />
              <View style={{ flexDirection: 'column', width: wp(50) }}>
                <View style={{ flexDirection: 'row', alignItems: 'center' }}>
                  <Text
                    style={{
                      fontSize: 15,
                      fontFamily: fonts.medium,
                      color: Colors.black,
                    }}
                    numberOfLines={1}>
                    {serviceDetail?.seller.fullname}
                  </Text>
                  <View style={{ flexDirection: 'row', marginLeft: wp(2) }}>
                    <Entypo name="star" size={16} color={'#FFBD00'} />
                    <Text
                      style={{
                        fontSize: 14,
                        color: Colors.black,
                        marginLeft: wp(1),
                      }}>
                      {' '}
                      {serviceDetail?.seller?.avgRating
                        ? Number(serviceDetail?.seller?.avgRating).toFixed(1)
                        : 'N/A'}
                    </Text>
                  </View>
                </View>
                <Text
                  style={{
                    fontSize: 12,
                    fontFamily: fonts.regular,
                    color: Colors.lightblack,
                    lineHeight: 17,
                  }}
                  numberOfLines={2}>
                  {serviceDetail?.seller?.description}
                </Text>
              </View>
              <View
                style={{
                  width: wp(13),
                  height: wp(13),
                  justifyContent: 'center',
                  alignItems: 'center',
                  backgroundColor: Colors.buttoncolor,
                  borderRadius: wp(3),
                }}>
                <Image
                  source={images.messageIcon}
                  style={{ width: wp(7), height: wp(7) }}
                />
              </View>
            </View>
          </TouchableOpacity>
          {/* <View style={styles.switch2Container}>
            <Text style={styles.labelTExt}>Related Services</Text>
            {serviceDetail?.related?.length > 3 ? (
              <TouchableOpacity>
                <Text style={styles.seeText}>View all</Text>
              </TouchableOpacity>
            ) : null}
          </View>
          {serviceDetail?.related?.length > 0 ? (
            <View
              style={{
                marginLeft: wp(2),
                marginBottom: wp(3),
                marginTop: wp(2),
              }}>
              <FlatList
                data={serviceDetail?.related}
                keyExtractor={item => item.id.toString()}
                horizontal
                showsHorizontalScrollIndicator={false}
                renderItem={({item, index}) => {
                  const isLastItem = index === item?.length - 1;
                  return (
                    <TouchableOpacity
                      onPress={() =>
                        navigation.push('HairCare', {item})
                      }
                      style={[
                        styles.tvFixerFlatView,
                        {
                          elevation: 2,
                          marginBottom: wp(1),
                          right: index != 0 ? 0 : 0,
                          marginRight: isLastItem ? wp(4) : 0,
                        },
                      ]}>
                      <ImageBackground
                        source={{uri: item?.images[0]?.image}}
                        borderTopLeftRadius={wp(3)}
                        borderTopRightRadius={wp(3)}
                        resizeMode="cover"
                        style={{width: wp(45), height: wp(27)}}>
                        <View
                          style={{
                            width: wp(15),
                            flexDirection: 'row',
                            justifyContent: 'space-evenly',
                            alignItems: 'center',
                            height: wp(7),
                            backgroundColor: '#41515F',
                            borderRadius: wp(1),
                            margin: wp(4),
                          }}>
                          <Entypo name="star" size={17} color={'#FFBD00'} />
                          <Text
                            style={{
                              fontSize: 14,
                              fontFamily: fonts.medium,
                              color: Colors.white,
                            }}>
                            {' '}
                            {item?.avgRating
                              ? Number(item?.avgRating).toFixed(1)
                              : 'N/A'}
                          </Text>
                        </View>
                      </ImageBackground>
                      <View
                        style={{
                          flexDirection: 'row',
                          justifyContent: 'space-between',
                          alignItems: 'center',
                          marginTop: wp(4),
                          marginHorizontal: wp(3),
                        }}>
                        <View style={{width: wp(23.5)}}>
                          <Text
                            style={{
                              fontSize: 14,
                              fontFamily: fonts.semibold,
                              color: Colors.black,
                            }}
                            numberOfLines={1}>
                            {item?.sub_cat?.name}
                          </Text>
                        </View>
                        <View
                          style={{
                            width: wp(14),
                            alignItems: 'center',
                            justifyContent: 'center',
                            height: wp(7),
                            backgroundColor: '#1DBA9B',
                            borderRadius: wp(2),
                          }}>
                          <Text
                            style={{
                              fontSize: 13,
                              fontFamily: fonts.medium,
                              color: Colors.white,
                            }}
                            numberOfLines={1}>
                           ₱{item?.price}
                          </Text>
                        </View>
                      </View>
                      <View style={{marginHorizontal: wp(3), marginTop: wp(4)}}>
                        <Text
                          style={{
                            fontSize: 12,
                            fontFamily: fonts.medium,
                            color: Colors.lightblack,
                            lineHeight: 17,
                          }}
                          numberOfLines={2}>
                          {item?.description}
                        </Text>
                      </View>
                      <View
                        style={{
                          width: wp(40),
                          borderTopWidth: 1,
                          borderTopColor: Colors.grey,
                          alignSelf: 'center',
                          marginTop: wp(3),
                        }}></View>
                      <View
                        style={{
                          flexDirection: 'row',
                          justifyContent: 'space-between',
                          alignItems: 'center',
                          marginHorizontal: wp(3),
                          marginTop: wp(3),
                        }}>
                        <Text
                          style={{
                            fontSize: 12,
                            fontFamily: fonts.semibold,
                            color: Colors.black,
                          }}
                          numberOfLines={1}>
                          Created by:
                        </Text>
                        <Text
                          style={{
                            fontSize: 12,
                            fontFamily: fonts.medium,
                            color: '#1DBA9B',
                          }}
                          numberOfLines={1}>
                          {item?.seller?.type}
                        </Text>
                      </View>
                    </TouchableOpacity>
                  );
                }}
              />
            </View>
          ) : (
            <View style={{marginTop: wp(2)}}>
              <Text
                style={{
                  fontSize: 14,
                  fontFamily: fonts.medium,
                  color: Colors.black,
                  textAlign: 'center',
                }}>
                No Related Services Available
              </Text>
            </View>
          )} */}
          <View style={{ marginVertical: wp(7) }}>
            {(item.status === 'Completed' || item.status === 'Cancelled') && (
              <MainButton
                title="AGAIN BOOkING"
                onPress={() => setconfirm(true)}
              />
            )}
          </View>

          <Modal
            transparent={true}
            visible={confirm}
            onRequestClose={close1modal}
            animationType="none">
            <View
              style={{
                flex: 1,
                justifyContent: 'center',
                alignItems: 'center',
                backgroundColor: 'rgba(0, 0, 0, 0.5)',
              }}>
              <ImageBackground
                source={images.modalbackground}
                resizeMode="cover"
                overflow="hidden"
                style={{
                  width: wp(95),
                  height: wp(150),
                  borderRadius: wp(8),
                  paddingTop: wp(55),
                  paddingBottom: wp(6),
                }}>
                <TouchableOpacity
                  onPress={close1modal}
                  style={{ position: 'absolute', top: wp(5), right: wp(5) }}>
                  <AntDesign name="close" size={20} color={Colors.white} />
                </TouchableOpacity>
                <ScrollView>

                  <TouchableOpacity
                    onPress={() => {
                      setconfirm(!confirm);
                      setTimeout(() => {
                        showDatePicker();
                      }, 500);
                    }}
                    style={[styles.modalinputs, {}]}>
                    <Text
                      style={{
                        fontSize: 14,
                        fontFamily: fonts.regular,
                        color: Colors.black,
                      }}>
                      {SelectedDate
                        ? moment(SelectedDate).format('YYYY-MM-DD')
                        : 'Select Date'}
                    </Text>
                    <Image
                      source={images.calendarpic}
                      resizeMode="contain"
                      style={{ width: wp(6), height: wp(6) }}
                    />
                  </TouchableOpacity>
                  <TouchableOpacity
                    onPress={() => {
                      setPropertyType(!propertytype);
                    }}
                    activeOpacity={0.9}
                    style={[styles.modalinputs, { marginTop: wp(3) }]}>
                    <Text
                      style={{
                        fontSize: 14,
                        fontFamily: fonts.regular,
                        color: Colors.black,
                      }}>
                      {propdata.length === 0 ? 'Select Time Slot' : propdata}
                    </Text>
                    {propertytype ? (
                      <Ionicons
                        name="chevron-up"
                        color={Colors.black}
                        size={20}
                      />
                    ) : (
                      <Ionicons
                        name="chevron-down"
                        color={Colors.black}
                        size={20}
                      />
                    )}
                  </TouchableOpacity>
                  {propertytype ? (
                    <View style={styles.modalinputsdrop}>
                      <FlatList
                        data={timeSlots}
                        nestedScrollEnabled
                        numColumns={2}
                        renderItem={({ item }) => {
                          return (
                            <TouchableOpacity
                              onPress={() => {
                                setpropdata(item);
                                setPropertyType(false);
                              }}
                              style={{
                                width: wp(35),
                                borderRadius: wp(2),
                                marginBottom: wp(4),
                                backgroundColor: '#F6F7F9',
                                borderWidth: 0.4,
                                borderColor: Colors.buttoncolor,
                                justifyContent: 'space-between',
                                alignItems: 'center',
                                marginRight: wp(4),
                                paddingVertical: wp(2.5),
                              }}>
                              <Text style={{ fontSize: 10, color: Colors.black }}>
                                {item}
                              </Text>
                            </TouchableOpacity>
                          );
                        }}
                      />
                    </View>
                  ) : null}
                  <View
                    overflow="hidden"
                    style={[
                      styles.modalinputs,
                      { marginTop: wp(3), height: wp(38), marginBottom: wp(5) },
                    ]}>
                    <TextInput
                      placeholder="Write a note"
                      placeholderTextColor={Colors.black}
                      multiline={true}
                      onChangeText={text => setDescription(text)}
                      value={description}
                      style={{
                        width: wp(75),
                        height: wp(35),
                        verticalAlign: 'top',
                        fontSize: 14,
                        fontFamily: fonts.medium,
                        color: Colors.black,
                        paddingRight: wp(2),
                      }}
                    />
                  </View>
                  <TouchableOpacity
                    onPress={() => BookingApi()}
                    style={{
                      width: wp(78),
                      height: wp(12),
                      justifyContent: 'center',
                      alignItems: 'center',
                      backgroundColor: Colors.buttoncolor,
                      borderRadius: wp(2),
                      alignSelf: 'center',
                    }}>
                    <Text
                      style={{
                        fontSize: 16,
                        fontFamily: fonts.semibold,
                        color: Colors.white,
                      }}>
                      Next
                    </Text>
                  </TouchableOpacity>
                </ScrollView>
              </ImageBackground>
            </View>
          </Modal>
          <DateTimePicker
            isVisible={isDatePickerVisible}
            mode="date"
            onConfirm={handleConfirm}
            onCancel={hideDatePicker}
          />
          <Modal
            transparent={true}
            visible={confirm2}
            // onRequestClose={close1modal}
            animationType="none">
            <View
              style={{
                flex: 1,
                justifyContent: 'center',
                alignItems: 'center',
                backgroundColor: 'rgba(0, 0, 0, 0.5)',
              }}>
              <ImageBackground
                source={images.modalbackcomplete}
                resizeMode="contain"
                style={{
                  width: wp(95),
                  height: wp(130),
                  borderRadius: wp(8),
                  paddingBottom: wp(6),
                }}>
                <View style={{ marginTop: wp(45) }}>
                  <Image
                    source={images.tickImage}
                    resizeMode="contain"
                    style={{ width: wp(28), height: wp(28), alignSelf: 'center' }}
                  />
                </View>
                <View
                  style={{
                    position: 'absolute',
                    bottom: wp(30),
                    alignSelf: 'center',
                    marginHorizontal: wp(10),
                  }}>
                  <Text
                    style={{
                      fontSize: 15,
                      fontFamily: fonts.semibold,
                      color: Colors.black,
                      textAlign: 'center',
                    }}>
                    Thank You!
                  </Text>
                  <Text
                    style={{
                      fontSize: 12,
                      fontFamily: fonts.medium,
                      color: Colors.black,
                      textAlign: 'center',
                      lineHeight: 20,
                    }}>
                    In next 10 minutes, you will get the notification of your
                    booking
                  </Text>
                </View>
              </ImageBackground>
            </View>
          </Modal>
          <Modal
            visible={isModalVisible}
            transparent={true}
            onRequestClose={close3Modal}
            animationType="fade">
            <View style={[styles.modalContainer, { marginTop: top }]}>
              <TouchableOpacity
                style={styles.closeButton}
                onPress={close3Modal}>
                <AntDesign name="close" size={20} color={'black'} />
              </TouchableOpacity>
              <Image
                source={{ uri: selectedImage }}
                style={styles.fullscreenImage}
              />
            </View>
          </Modal>
        </ScrollView>
        <Loader visible={isloading} />
      </View>
    </PullToRefreshWrapper>
  );
};

export default FeaturedItemDetails;

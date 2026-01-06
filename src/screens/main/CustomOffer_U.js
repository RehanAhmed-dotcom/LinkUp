import React, { useState, useRef, useEffect } from 'react';
import {
  Image,
  StyleSheet,
  Text,
  View,
  TouchableOpacity,
  TextInput,
  Modal,
  FlatList,
  TouchableWithoutFeedback,
  ScrollView,
  ImageBackground,
  Alert,
} from 'react-native';
import { images, fonts, Colors, styles } from '../../constant/Style';
import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from 'react-native-responsive-screen';

import moment from 'moment';

import Loader from '../../components/Loader';
import Header from '../../components/Header';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import {
  AllGetAPI,
  PostAPiwithFrom,
  PostAPiwithToken,
} from '../../components/ApiRoot';
import { useSelector } from 'react-redux';
import AntDesign from 'react-native-vector-icons/AntDesign';
import DateTimePicker from 'react-native-modal-datetime-picker';
import Ionicons from 'react-native-vector-icons/Ionicons';
import Toast from 'react-native-toast-message';
const CustomOffer_U = ({ navigation }) => {
  offerposts = [
    {
      id: '1',
      price: '500',
      name: 'Ahmed',
      image: images.userImg,
      desc: 'Then edit app/build.gradle and ensure the following are there  signingConfig may need to be added',
    },
    {
      id: '2',
      price: '500',
      name: 'Nadeem',
      image: images.userImg,

      desc: 'Then edit app/build.gradle and ensure the following are there  signingConfig may need to be added',
    },
    {
      id: '3',
      price: '500',
      name: 'Saad',
      image: images.userImg,

      desc: 'Then edit app/build.gradle and ensure the following are there  signingConfig may need to be added',
    },
  ];
  const [serviceDetail, setserviceDetail] = useState();


  const [isDatePickerVisible, setDatePickerVisibility] = useState(false);
  const [SelectedDate, setSelectedDate] = useState('');
  console.log('SelectedDateSelectedDate', SelectedDate);
  const [propertytype, setPropertyType] = useState(false);
  const user = useSelector(state => state.user.user);
  const [offers, setOffers] = useState([]);
  const [refresh, setRefresh] = useState(false);
  // console.log('offffers', offers[0].service_id);

  const [description, setDescription] = useState('');
  const [propdata, setpropdata] = useState('');
  const [confirm, setconfirm] = useState(false);
  console.log('confirmconfirmconfirmconfirmconfirm', confirm);

  const close1modal = () => {
    setconfirm(false);
  };


  const [serviceid, setserviceid] = useState('');
  console.log('serviceidserviceidserviceid', serviceid);
  useEffect(() => {
    if (offers.length > 0) {
      setserviceid(offers[0].service_id);
    }
  }, [offers]);
  const [IsLoading, setIsLoading] = useState(false);
  const [idss, setidss] = useState('');

  const showDatePicker = () => {
    setDatePickerVisibility(true);
    setconfirm(!confirm);
  };

  const hideDatePicker = () => {
    setDatePickerVisibility(false);
    setconfirm(!confirm);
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
  const BookingApi = () => {
    if (description && propdata && SelectedDate) {
      const formdata = new FormData();
      const token = user?.api_token;
      formdata.append('service_id', serviceid);
      formdata.append('time_slot', propdata);
      formdata.append('date', SelectedDate);
      formdata.append('note', description);
      formdata.append('price', offers[0].offer_price);
      formdata.append('status', 'Accepted');

      setIsLoading(true);
      PostAPiwithToken({ url: 'createBooking', Token: token }, formdata)
        .then(res => {
          setIsLoading(false);
          if (res.status === 'success') {
            setconfirm(!confirm);
            // setconfirm2(true);
            setpropdata('');
            setSelectedDate('');
            setDescription('');
            acceptOffer(idss);
            console.log('Response of boolomg api:', res);
          } else {
            console.log('API response status not success:', res.data);
          }
        })
        .catch(err => {
          setIsLoading(false);
          console.log('API error:', err);
        });
    } else {
      Alert.alert('All fields are required.');
    }
  };

  const { top } = useSafeAreaInsets();
  useEffect(() => {
    AllGetAPI({ url: 'showUserOffers', Token: user?.api_token }).then(res => {
      console.log('rs of offers', res);
      setOffers(res.data);
    });
  }, [refresh]);

  const itemApi = () => {
    const formdata = new FormData();
    const token = user?.api_token;
    formdata.append('service_id', serviceid);

    // setIsLoading(true);
    PostAPiwithToken({ url: 'serviceDetail', Token: user?.api_token }, formdata)
      .then(res => {
        // setIsLoading(false);
        // console.log('resssssssssssss', res);
        if (res.status === 'success') {
          setserviceDetail(res.data);
          console.log('res of item api:', JSON.stringify(res));
        } else {
          console.log('API response status not success:', res);
        }
      })
      .catch(err => {
        // setIsLoading(false);
        console.log('API error:', err);
      });
  };

  const acceptOffer = id => {
    const form = new FormData();
    form.append('offer_id', id);
    PostAPiwithToken({ url: 'offerAccept', Token: user?.api_token }, form).then(
      res => {
        console.log('res of accept', res);

        if (res.status == 'success') {
          setRefresh(!refresh);
        }
      },
    );
  };
  const rejcetOffer = id => {
    const form = new FormData();
    form.append('offer_id', id);
    PostAPiwithToken({ url: 'offerReject', Token: user?.api_token }, form).then(
      res => {
        console.log('res of reject', res);
        if (res.status == 'success') {
          setRefresh(!refresh);
        }
      },
    );
  };



  const timeSlots = generateTimeSlots(
    serviceDetail?.start_time,
    serviceDetail?.end_time,
    1,
  );
  return (
    <View style={[styles.mainContainer, { marginTop: top }]}>
      <Header head="Show Custom Offer" onPress={() => navigation.goBack()} />
      <ScrollView>
        <View style={{ flex: 1, marginTop: wp(5) }}>
          <FlatList
            data={offers}
            keyExtractor={item => item.id.toString()}
            renderItem={({ item, index }) => {
              return (
                <View
                  style={[
                    styles.NewbookingView,
                    { height: wp(68), alignSelf: 'center' },
                  ]}
                  activeOpacity={0.7}>
                  <TouchableOpacity
                    style={{
                      borderBottomWidth: 1,
                      borderBottomColor: Colors.grey,
                      paddingBottom: wp(1),
                    }}>
                    <View style={{ marginTop: wp(3) }}>
                      <Image
                        source={
                          item?.user?.image
                            ? { uri: item?.user?.image }
                            : require('../../assets/avatar2.png')
                        }
                        style={{
                          width: wp(15),
                          height: wp(15),
                          borderRadius: 30,
                          alignSelf: 'center',
                        }}
                      />
                      <Text
                        style={{
                          fontSize: 14,
                          fontFamily: fonts.semibold,
                          color: Colors.black,
                          alignSelf: 'center',
                          marginTop: wp(1),
                        }}
                        numberOfLines={1}>
                        {item?.user?.fullname}
                      </Text>
                    </View>
                    <View
                      style={{
                        flexDirection: 'row',
                        justifyContent: 'space-between',
                        alignItems: 'center',
                        height: wp(10),
                      }}>
                      <Text
                        style={{
                          fontSize: 14,
                          fontFamily: fonts.semibold,
                          color: Colors.black,
                        }}
                        numberOfLines={1}>
                        Custom Offer Price
                      </Text>
                      <Text
                        style={{
                          fontSize: 14,
                          fontFamily: fonts.bold,
                          color: Colors.buttoncolor,
                        }}
                        numberOfLines={1}>
                        ₱{item?.offer_price}
                      </Text>
                    </View>
                    <View style={{ height: wp(13) }}>
                      <Text
                        style={{
                          fontSize: 11,
                          fontFamily: fonts.regular,
                          color: Colors.lightblack,
                          lineHeight: 18,
                        }}
                        numberOfLines={2}>
                        {item?.description}
                      </Text>
                    </View>
                  </TouchableOpacity>

                  <View
                    style={{
                      flexDirection: 'row',
                      marginTop: wp(4),
                      justifyContent: 'space-between',
                      alignItems: 'center',
                    }}>
                    <TouchableOpacity
                      onPress={() => {
                        // acceptOffer(item?.id)
                        itemApi();
                        setidss(item?.id);
                        setconfirm(!confirm);
                      }}
                      style={{
                        justifyContent: 'center',
                        alignItems: 'center',
                        // height: wp(10),
                        paddingHorizontal: wp(7),
                        paddingVertical: wp(1.4),
                        backgroundColor: Colors.buttoncolor,
                        borderRadius: wp(2),
                      }}>
                      <Text
                        style={{
                          fontSize: 14,
                          fontFamily: fonts.bold,
                          color: Colors.white,
                          textAlign: 'center',
                        }}>
                        Accept
                      </Text>
                    </TouchableOpacity>
                    <TouchableOpacity
                      onPress={() => rejcetOffer(item?.id)}
                      style={{
                        justifyContent: 'center',
                        alignItems: 'center',
                        paddingHorizontal: wp(7),
                        paddingVertical: wp(1.4),
                        backgroundColor: Colors.white,
                        borderWidth: 1,
                        borderColor: 'red',
                        borderRadius: wp(2),
                      }}>
                      <Text
                        style={{
                          fontSize: 14,
                          fontFamily: fonts.bold,
                          color: Colors.red,
                          textAlign: 'center',
                        }}>
                        Reject
                      </Text>
                    </TouchableOpacity>
                  </View>
                </View>
              );
            }}
          />
        </View>
      </ScrollView>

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
              <AntDesign name="close" size={30} color={Colors.white} />
            </TouchableOpacity>
            <ScrollView>

              <TouchableOpacity
                onPress={() => {
                  showDatePicker();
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
      {isDatePickerVisible && (
        <DateTimePicker
          isVisible={isDatePickerVisible}
          mode="date"
          onConfirm={handleConfirm}
          onCancel={hideDatePicker}
        />
      )}
    </View>
  );
};

export default CustomOffer_U;

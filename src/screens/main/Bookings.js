import {
  Image,
  StyleSheet,
  Text,
  View,
  TouchableOpacity,
  RefreshControl,
  TextInput,
  ScrollView,
  ImageBackground,
  FlatList,
  Switch,
} from 'react-native';
import React, {useState, useEffect} from 'react';
import {images, fonts, Colors, styles} from '../../constant/Style';
import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from 'react-native-responsive-screen';
import Feather from 'react-native-vector-icons/Feather';
import Entypo from 'react-native-vector-icons/Entypo';
import PullToRefreshWrapper from '../../components/PullToRefreshWrapper';
import {AllGetAPI} from '../../components/ApiRoot';
import {useSelector} from 'react-redux';
import Loader from '../../components/Loader';
import {useIsFocused} from '@react-navigation/native';
import {object} from 'yup';

const Bookings = ({navigation}) => {
  const [onChangeProperty, setonChangeProperty] = useState('1');

  const user = useSelector(state => state.user.user);

  const [isloading, setIsLoading] = useState(false);
  const isFocused = useIsFocused();

  const [allBookings, setAllBookingsData] = useState([]);
  console.log('booking all', allBookings)
  const [acceptedBookings, setAcceptedBookings] = useState([]);
  const [completedBookings, setCompletedBookings] = useState([]);
  const [canceledBookings, setCanceledBookings] = useState([]);

  const [refreshing, setRefreshing] = useState(false);
  const fetchRunnerData = () => {
    setIsLoading(true);

    AllGetAPI({url: 'booking_History', Token: user?.api_token})
      .then(res => {
        console.log('resresresresres', res);
        setAllBookingsData(res.all_booking);
        setAcceptedBookings(res.accept_booking);
        setCompletedBookings(res.complete_booking);
        setCanceledBookings(res.cancel_booking);
        // console.log('response history data runner', res);
        setIsLoading(false);
        setRefreshing(false);
      })
      .catch(err => {
        console.log('api error', err);
        setIsLoading(false);
        setRefreshing(false);
      });
  };
  useEffect(() => {
    if (isFocused) {
      fetchRunnerData();
    }
  }, [isFocused]);

  const handleItemPress = item => {
    navigation.navigate('NewBooking', {item});
  };
  // const handleItemPressCpt = (itemId) => {
  //     navigation.navigate('CompletedBooking');
  // };
  // const handleItemPressAcp = (itemId) => {
  //     navigation.navigate('AcceptedBooking');
  // };
  // const handleItemPressCnl = (itemId) => {
  //     navigation.navigate('CancelledBooking');
  // };
  const onRefresh = () => {
    setRefreshing(true);
    fetchRunnerData();
  };
  return (
    <View style={[styles.mainContainer]}>
      <View
        style={{
          width: wp(100),
          alignSelf: 'center',
          alignItems: 'center',
          justifyContent: 'center',
          height: wp(20),
          // marginHorizontal: wp(5),
          // paddingHorizontal: wp(5),
          // paddingTop: wp(2),
          backgroundColor: Colors.white,
          borderBottomLeftRadius: wp(8),
          borderBottomRightRadius: wp(8),
          marginBottom: wp(1),
          elevation: 2,
        }}>
        <Text style={styles.headerText}>Bookings</Text>
        <TouchableOpacity
          style={{position: 'absolute', right: wp(14)}}
          activeOpacity={0.7}
          onPress={() => navigation.navigate('Chat')}>
          <Image
            source={images.ChatImag}
            resizeMode="contain"
            style={{
              width: wp(6),
              width: wp(6),
              tintColor: Colors.buttoncolor,
            }}
          />
        </TouchableOpacity>
        <TouchableOpacity
          style={{position: 'absolute', right: wp(4)}}
          activeOpacity={0.7}
          onPress={() => navigation.navigate('Notification')}>
          <Image
            source={images.notificationIcon}
            resizeMode="contain"
            style={{
              width: wp(6),
              width: wp(6),
              tintColor: Colors.buttoncolor,
            }}
          />
        </TouchableOpacity>
      </View>
      <ScrollView
        refreshControl={
          <RefreshControl refreshing={refreshing} onRefresh={onRefresh} />
        }>
        <View style={styles.buttons22Container}>
          <TouchableOpacity
            style={{
              height: wp(11),
              justifyContent: 'center',
              alignItems: 'center',
              borderBottomWidth: onChangeProperty == '1' ? 2 : 0,
              borderBottomColor:
                onChangeProperty == '1' ? Colors.buttoncolor : null,
            }}
            onPress={() => setonChangeProperty('1')}>
            <Text
              style={[
                styles.header_text,
                {
                  fontSize: onChangeProperty == '1' ? 14 : 14,
                  color: Colors.buttoncolor,
                  fontFamily:
                    onChangeProperty == '1' ? fonts.semibold : fonts.medium,
                },
              ]}>
              All
            </Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={{
              height: wp(11),
              justifyContent: 'center',
              alignItems: 'center',
              borderBottomWidth: onChangeProperty == '2' ? 2 : 0,
              borderBottomColor:
                onChangeProperty == '2' ? Colors.buttoncolor : null,
            }}
            onPress={() => setonChangeProperty('2')}>
            <Text
              style={[
                styles.header_text,
                {
                  fontSize: onChangeProperty == '2' ? 14 : 14,
                  color: Colors.buttoncolor,
                  fontFamily:
                    onChangeProperty == '2' ? fonts.semibold : fonts.medium,
                },
              ]}>
              Accepted
            </Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={{
              height: wp(11),
              justifyContent: 'center',
              alignItems: 'center',
              borderBottomWidth: onChangeProperty == '3' ? 2 : 0,
              borderBottomColor:
                onChangeProperty == '3' ? Colors.buttoncolor : null,
            }}
            onPress={() => setonChangeProperty('3')}>
            <Text
              style={[
                styles.header_text,
                {
                  fontSize: onChangeProperty == '3' ? 14 : 14,
                  color: Colors.buttoncolor,
                  fontFamily:
                    onChangeProperty == '3' ? fonts.semibold : fonts.medium,
                },
              ]}>
              Completed
            </Text>
          </TouchableOpacity>
          <TouchableOpacity
            style={{
              height: wp(11),
              justifyContent: 'center',
              alignItems: 'center',
              borderBottomWidth: onChangeProperty == '4' ? 2 : 0,
              borderBottomColor:
                onChangeProperty == '4' ? Colors.buttoncolor : null,
            }}
            onPress={() => setonChangeProperty('4')}>
            <Text
              style={[
                styles.header_text,
                {
                  fontSize: onChangeProperty == '4' ? 14 : 14,
                  color: Colors.buttoncolor,
                  fontFamily:
                    onChangeProperty == '4' ? fonts.semibold : fonts.medium,
                },
              ]}>
              Cancelled
            </Text>
          </TouchableOpacity>
        </View>
        {onChangeProperty == '1' ? (
          <View
            style={{
              marginBottom: wp(2),
              marginTop: wp(4),
              marginHorizontal: wp(4),
            }}>
            {allBookings?.length === 0 ? (
              <View style={{marginTop: wp(60)}}>
                {/* <Image source={item.image} resizeMode='contain' style={{ width: wp(80), height: wp(80), alignSelf: 'center' }} /> */}
                <Text
                  style={{
                    fontSize: 20,
                    fontFamily: fonts.semibold,
                    color: Colors.black,
                    textAlign: 'center',
                    marginTop: wp(4),
                  }}>
                  No Data Found!
                </Text>
              </View>
            ) : (
              <FlatList
                data={allBookings}
                inverted
                keyExtractor={item => item?.id.toString()}
                renderItem={({item, index}) => {
                  return (
                    <View
                      style={[styles.NewbookingView, {height: wp(37)}]}
                      activeOpacity={0.7}>
                      <TouchableOpacity
                        onPress={() => handleItemPress(item)}
                        style={{
                          borderBottomWidth: 1,
                          borderBottomColor: Colors.grey,
                          paddingBottom: wp(1),
                        }}>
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
                            {item?.service?.name}
                          </Text>
                          <Text
                            style={{
                              fontSize: 14,
                              fontFamily: fonts.bold,
                              color: Colors.buttoncolor,
                            }}
                            numberOfLines={1}>
                            ₱{item?.price}
                          </Text>
                        </View>
                        <View style={{height: wp(13)}}>
                          <Text
                            style={{
                              fontSize: 11,
                              fontFamily: fonts.regular,
                              color: Colors.lightblack,
                              lineHeight: 18,
                            }}
                            numberOfLines={2}>
                            {item?.service?.description}
                          </Text>
                        </View>
                      </TouchableOpacity>
                      <View
                        style={{
                          marginTop: wp(1),
                          justifyContent: 'center',
                          alignItems: 'center',
                          height: wp(10),
                        }}>
                        <Text
                          style={{
                            fontSize: 14,
                            fontFamily: fonts.bold,
                            color:
                              item.status === 'Completed'
                                ? Colors.buttoncolor
                                : item.status === 'Pending'
                                ? 'red'
                                : item.status === 'Accepted'
                                ? '#288AD0'
                                : 'red',
                            textAlign: 'center',
                          }}>
                          {item.status === 'pending'
                            ? 'Pending'
                            : item.status === 'completed'
                            ? 'Completed'
                            : item.status === 'accepted'
                            ? 'Accepted'
                            : item.status === 'cancelled'
                            ? 'Cancelled'
                            : item.status}
                        </Text>
                      </View>
                    </View>
                  );
                }}
              />
            )}
          </View>
        ) : onChangeProperty == '2' ? (
          <View
            style={{
              marginBottom: wp(2),
              marginTop: wp(4),
              marginHorizontal: wp(4),
            }}>
            {acceptedBookings?.length === 0 ? (
              <View style={{marginTop: wp(60)}}>
                {/* <Image source={item.image} resizeMode='contain' style={{ width: wp(80), height: wp(80), alignSelf: 'center' }} /> */}
                <Text
                  style={{
                    fontSize: 20,
                    fontFamily: fonts.semibold,
                    color: Colors.black,
                    textAlign: 'center',
                    marginTop: wp(4),
                  }}>
                  No Data Found!
                </Text>
              </View>
            ) : (
              <FlatList
                data={acceptedBookings}
                inverted
                keyExtractor={item => item.id.toString()}
                renderItem={({item, index}) => {
                  return (
                    <View
                      style={[styles.NewbookingView, {height: wp(37)}]}
                      activeOpacity={0.7}>
                      <TouchableOpacity
                        onPress={() => handleItemPress(item)}
                        style={{
                          borderBottomWidth: 1,
                          borderBottomColor: Colors.grey,
                          paddingBottom: wp(1),
                        }}>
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
                            {item?.service?.name}
                          </Text>
                          <Text
                            style={{
                              fontSize: 14,
                              fontFamily: fonts.bold,
                              color: Colors.buttoncolor,
                            }}
                            numberOfLines={1}>
                            ₱{item.price}
                          </Text>
                        </View>
                        <View style={{height: wp(13)}}>
                          <Text
                            style={{
                              fontSize: 11,
                              fontFamily: fonts.regular,
                              color: Colors.lightblack,
                              lineHeight: 18,
                            }}
                            numberOfLines={2}>
                            {item?.service?.description}
                          </Text>
                        </View>
                      </TouchableOpacity>
                      <TouchableOpacity
                        style={{
                          justifyContent: 'center',
                          alignItems: 'center',
                          height: wp(10),
                        }}>
                        <Text
                          style={{
                            fontSize: 14,
                            fontFamily: fonts.bold,
                            color: Colors.buttoncolor,
                            textAlign: 'center',
                          }}>
                          {item?.status}
                        </Text>
                      </TouchableOpacity>
                    </View>
                  );
                }}
              />
            )}
          </View>
        ) : onChangeProperty == '3' ? (
          <View
            style={{
              marginBottom: wp(2),
              marginTop: wp(4),
              marginHorizontal: wp(4),
            }}>
            {completedBookings?.length === 0 ? (
              <View style={{marginTop: wp(60)}}>
                {/* <Image source={item.image} resizeMode='contain' style={{ width: wp(80), height: wp(80), alignSelf: 'center' }} /> */}
                <Text
                  style={{
                    fontSize: 20,
                    fontFamily: fonts.semibold,
                    color: Colors.black,
                    textAlign: 'center',
                    marginTop: wp(4),
                  }}>
                  No Data Found!
                </Text>
              </View>
            ) : (
              <FlatList
                data={completedBookings}
                inverted
                keyExtractor={item => item.id.toString()}
                renderItem={({item, index}) => {
                  return (
                    <View
                      style={[styles.NewbookingView, {height: wp(37)}]}
                      activeOpacity={0.7}>
                      <TouchableOpacity
                        onPress={() => handleItemPress(item)}
                        style={{
                          borderBottomWidth: 1,
                          borderBottomColor: Colors.grey,
                          paddingBottom: wp(1),
                        }}>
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
                            {item?.service?.name}
                          </Text>
                          <Text
                            style={{
                              fontSize: 14,
                              fontFamily: fonts.bold,
                              color: Colors.buttoncolor,
                            }}
                            numberOfLines={1}>
                            ₱{item.price}
                          </Text>
                        </View>
                        <View style={{height: wp(13)}}>
                          <Text
                            style={{
                              fontSize: 11,
                              fontFamily: fonts.regular,
                              color: Colors.lightblack,
                              lineHeight: 18,
                            }}
                            numberOfLines={2}>
                            {item?.service?.description}
                          </Text>
                        </View>
                      </TouchableOpacity>
                      <TouchableOpacity
                        onPress={() => {
                          item.status == 'Re-Booking'
                            ? navigation.navigate('HairCare', {
                                item: item.service,
                              })
                            : null;
                        }}
                        style={{
                          justifyContent: 'center',
                          alignItems: 'center',
                          height: wp(10),
                        }}>
                        <Text
                          style={{
                            fontSize: 14,
                            fontFamily: fonts.bold,
                            color: Colors.buttoncolor,
                            textAlign: 'center',
                          }}>
                          {item.status === 'completed'
                            ? 'Re-Booking'
                            : item.status}
                        </Text>
                      </TouchableOpacity>
                    </View>
                  );
                }}
              />
            )}
          </View>
        ) : onChangeProperty == '4' ? (
          <View
            style={{
              marginBottom: wp(2),
              marginTop: wp(4),
              marginHorizontal: wp(4),
            }}>
            {canceledBookings?.length === 0 ? (
              <View style={{marginTop: wp(60)}}>
                {/* <Image source={item.image} resizeMode='contain' style={{ width: wp(80), height: wp(80), alignSelf: 'center' }} /> */}
                <Text
                  style={{
                    fontSize: 20,
                    fontFamily: fonts.semibold,
                    color: Colors.black,
                    textAlign: 'center',
                    marginTop: wp(4),
                  }}>
                  No Data Found!
                </Text>
              </View>
            ) : (
              <FlatList
                data={canceledBookings}
                inverted
                keyExtractor={item => item.id.toString()}
                renderItem={({item, index}) => {
                  return (
                    <View
                      style={[styles.NewbookingView, {height: wp(37)}]}
                      activeOpacity={0.7}>
                      <TouchableOpacity
                        onPress={() => handleItemPress(item)}
                        style={{
                          borderBottomWidth: 1,
                          borderBottomColor: Colors.grey,
                          paddingBottom: wp(1),
                        }}>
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
                            {item?.service?.name}
                          </Text>
                          <Text
                            style={{
                              fontSize: 14,
                              fontFamily: fonts.bold,
                              color: Colors.buttoncolor,
                            }}
                            numberOfLines={1}>
                            ₱{item.price}
                          </Text>
                        </View>
                        <View style={{height: wp(13)}}>
                          <Text
                            style={{
                              fontSize: 11,
                              fontFamily: fonts.regular,
                              color: Colors.lightblack,
                              lineHeight: 18,
                            }}
                            numberOfLines={2}>
                            {item?.service?.description}
                          </Text>
                        </View>
                      </TouchableOpacity>
                      <TouchableOpacity
                        onPress={() =>
                          navigation.navigate('AgainBooking', {item})
                        }
                        style={{
                          justifyContent: 'center',
                          alignItems: 'center',
                          height: wp(10),
                        }}>
                        <Text
                          style={{
                            fontSize: 14,
                            fontFamily: fonts.bold,
                            color: 'red',
                            textAlign: 'center',
                          }}>
                          {item?.status}
                        </Text>
                      </TouchableOpacity>
                    </View>
                  );
                }}
              />
            )}
          </View>
        ) : null}
      </ScrollView>
      <Loader visible={isloading} />
    </View>
  );
};

export default Bookings;

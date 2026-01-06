import {
  Image,
  StyleSheet,
  Text,
  View,
  TouchableOpacity,
  ScrollView,
  TextInput,
  RefreshControl,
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
import Header from '../../components/Header';
import {AllGetAPI} from '../../components/ApiRoot';
import {useIsFocused} from '@react-navigation/native';
import Loader from '../../components/Loader';
import {useSelector} from 'react-redux';
import {useSafeAreaInsets} from 'react-native-safe-area-context';

const History = ({navigation}) => {
  const [onChangeProperty, setonChangeProperty] = useState('1');
  const user = useSelector(state => state.user.user);
  // console.log('user data', user)

  const [isloading, setIsLoading] = useState(false);
  const isFocused = useIsFocused();
  const [allBookings, setAllBookingsData] = useState([]);
  const [acceptedBookings, setAcceptedBookings] = useState([]);
  const [canceledBookings, setCanceledBookings] = useState([]);
  const [completedBookings, setCompletedBookings] = useState([]);
  const [refreshing, setRefreshing] = useState(false); // Add this state

  const fetchHistoryData = () => {
    setIsLoading(true);

    AllGetAPI({url: 'booking_History', Token: user?.api_token})
      .then(res => {
        setAllBookingsData(res.all_booking);
        setAcceptedBookings(res.accept_booking);
        setCompletedBookings(res.complete_booking);
        setCanceledBookings(res.cancel_booking);
        console.log('response dataaaaaaaaa history', res);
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
      fetchHistoryData();
    }
  }, [isFocused]);

  const handleItemPress = item => {
    navigation.navigate('FeaturedItemDetails', {item});
  };
  const onRefresh = () => {
    setRefreshing(true);
    fetchHistoryData();
  };
  const {top} = useSafeAreaInsets();
  return (
    <View style={[styles.mainContainer, {marginTop: top}]}>
      <Header head="History" onPress={() => navigation.goBack()} />

      <ScrollView
        refreshControl={
          <RefreshControl refreshing={refreshing} onRefresh={onRefresh} />
        }>
        <View style={[styles.buttons22Container, {marginTop: wp(1)}]}>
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
              Rejected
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
              Completed
            </Text>
          </TouchableOpacity>
        </View>
        {onChangeProperty == '1' ? (
          <View
            style={{
              marginBottom: wp(2),
              marginTop: wp(5),
              marginHorizontal: wp(4),
            }}>
            {allBookings.length === 0 ? (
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
                keyExtractor={item => item.id.toString()}
                renderItem={({item, index}) => {
                  // console.log('sdsdsdds', item);
                  const timeRange = item.time_slot
                    ? item.time_slot
                    : `null - null`;
                  console.log('----------', timeRange);
                  const [startTime, endTime] = timeRange.split(' - ');
                  return (
                    <TouchableOpacity
                      onPress={() => handleItemPress(item)}
                      style={styles.NewbookingView}
                      activeOpacity={0.7}>
                      <View
                        style={{
                          flexDirection: 'row',
                          justifyContent: 'space-between',
                          alignItems: 'center',
                          marginTop: wp(1),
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
                        <View
                          style={{
                            paddingHorizontal: wp(2.5),
                            height: wp(7),
                            borderRadius: wp(4),
                            justifyContent: 'center',
                            alignItems: 'center',
                            backgroundColor:
                              item.status == 'Pending'
                                ? '#77A4E5'
                                : item.status == 'Completed'
                                ? Colors.buttoncolor
                                : item.status == 'Cancelled'
                                ? 'red'
                                : Colors.buttoncolor,
                          }}>
                          <Text
                            style={{
                              fontSize: 11,
                              fontFamily: fonts.regular,
                              color: Colors.white,
                            }}
                            numberOfLines={3}>
                            {item.status}
                          </Text>
                        </View>
                      </View>
                      <View style={{width: wp(83), marginTop: wp(2)}}>
                        <Text
                          style={{
                            fontSize: 11,
                            fontFamily: fonts.regular,
                            color: Colors.lightblack,
                          }}>
                          {item.note}
                        </Text>
                      </View>
                      <View
                        style={{
                          flexDirection: 'row',
                          justifyContent: 'space-between',
                          alignItems: 'center',
                        }}>
                        <View
                          style={{
                            flexDirection: 'row',
                            justifyContent: 'space-between',
                            marginTop: wp(2),
                          }}>
                          <Text
                            style={{
                              fontSize: 12,
                              fontFamily: fonts.medium,
                              color: Colors.black,
                            }}>
                            Start Time:{' '}
                          </Text>
                          <Text
                            style={{
                              fontSize: 12,
                              fontFamily: fonts.regular,
                              color: Colors.black,
                            }}>
                            {startTime}
                          </Text>
                        </View>
                        <View
                          style={{
                            flexDirection: 'row',
                            justifyContent: 'space-between',
                            marginTop: wp(2),
                          }}>
                          <Text
                            style={{
                              fontSize: 12,
                              fontFamily: fonts.medium,
                              color: Colors.black,
                            }}>
                            End Time:{' '}
                          </Text>
                          <Text
                            style={{
                              fontSize: 12,
                              fontFamily: fonts.regular,
                              color: Colors.black,
                            }}>
                            {endTime}
                          </Text>
                        </View>
                      </View>
                      <View
                        style={{
                          flexDirection: 'row',
                          justifyContent: 'space-between',
                        }}>
                        <View
                          style={{
                            flexDirection: 'row',
                            justifyContent: 'space-between',
                            marginTop: wp(2),
                          }}>
                          <Text
                            style={{
                              fontSize: 12,
                              fontFamily: fonts.medium,
                              color: Colors.black,
                            }}>
                            Date:{' '}
                          </Text>
                          <Text
                            style={{
                              fontSize: 12,
                              fontFamily: fonts.regular,
                              color: Colors.black,
                            }}>
                            {item.date}
                          </Text>
                        </View>

                        <View
                          style={{
                            flexDirection: 'row',
                            justifyContent: 'space-between',
                            marginTop: wp(2),
                          }}>
                          <Text
                            style={{
                              fontSize: 12,
                              fontFamily: fonts.medium,
                              color: Colors.black,
                            }}>
                            {item.service.seller.type}:{'  '}
                          </Text>
                          <Text
                            style={{
                              fontSize: 12,
                              fontFamily: fonts.regular,
                              color: Colors.black,
                            }}>
                            {item.service.seller.fullname}
                          </Text>
                        </View>
                      </View>
                    </TouchableOpacity>
                  );
                }}
              />
            )}
          </View>
        ) : onChangeProperty == '2' ? (
          <View
            style={{
              marginBottom: wp(2),
              marginTop: wp(5),
              marginHorizontal: wp(4),
            }}>
            {acceptedBookings.length === 0 ? (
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
                keyExtractor={item => item.id.toString()}
                renderItem={({item, index}) => {
                  const timeRange = item.time_slot;
                  const [startTime, endTime] = timeRange.split(' - ');
                  return (
                    <TouchableOpacity
                      onPress={() => handleItemPress(item)}
                      style={styles.NewbookingView}
                      activeOpacity={0.7}>
                      <View
                        style={{
                          flexDirection: 'row',
                          justifyContent: 'space-between',
                          alignItems: 'center',
                          marginTop: wp(1),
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
                        <View
                          style={{
                            paddingHorizontal: wp(2.5),
                            height: wp(7),
                            borderRadius: wp(4),
                            justifyContent: 'center',
                            alignItems: 'center',
                            backgroundColor:
                              item.status == 'Pending'
                                ? '#77A4E5'
                                : item.status == 'Completed'
                                ? Colors.buttoncolor
                                : item.status == 'Cancelled'
                                ? 'red'
                                : '',
                          }}>
                          <Text
                            style={{
                              fontSize: 11,
                              fontFamily: fonts.regular,
                              color: Colors.white,
                            }}
                            numberOfLines={3}>
                            {item.status}
                          </Text>
                        </View>
                      </View>
                      <View style={{width: wp(83), marginTop: wp(2)}}>
                        <Text
                          style={{
                            fontSize: 11,
                            fontFamily: fonts.regular,
                            color: Colors.lightblack,
                          }}>
                          {item.note}
                        </Text>
                      </View>

                      <View
                        style={{
                          flexDirection: 'row',
                          justifyContent: 'space-between',
                          alignItems: 'center',
                        }}>
                        <View
                          style={{
                            flexDirection: 'row',
                            justifyContent: 'space-between',
                            marginTop: wp(2),
                          }}>
                          <Text
                            style={{
                              fontSize: 12,
                              fontFamily: fonts.medium,
                              color: Colors.black,
                            }}>
                            Start Time:{' '}
                          </Text>
                          <Text
                            style={{
                              fontSize: 12,
                              fontFamily: fonts.regular,
                              color: Colors.black,
                            }}>
                            {startTime}
                          </Text>
                        </View>
                        <View
                          style={{
                            flexDirection: 'row',
                            justifyContent: 'space-between',
                            marginTop: wp(2),
                          }}>
                          <Text
                            style={{
                              fontSize: 12,
                              fontFamily: fonts.medium,
                              color: Colors.black,
                            }}>
                            End Time:{' '}
                          </Text>
                          <Text
                            style={{
                              fontSize: 12,
                              fontFamily: fonts.regular,
                              color: Colors.black,
                            }}>
                            {endTime}
                          </Text>
                        </View>
                      </View>
                      <View
                        style={{
                          flexDirection: 'row',
                          justifyContent: 'space-between',
                        }}>
                        <View
                          style={{
                            flexDirection: 'row',
                            justifyContent: 'space-between',
                            marginTop: wp(2),
                          }}>
                          <Text
                            style={{
                              fontSize: 12,
                              fontFamily: fonts.medium,
                              color: Colors.black,
                            }}>
                            Date:{' '}
                          </Text>
                          <Text
                            style={{
                              fontSize: 12,
                              fontFamily: fonts.regular,
                              color: Colors.black,
                            }}>
                            {item.date}
                          </Text>
                        </View>

                        <View
                          style={{
                            flexDirection: 'row',
                            justifyContent: 'space-between',
                            marginTop: wp(2),
                          }}>
                          <Text
                            style={{
                              fontSize: 12,
                              fontFamily: fonts.medium,
                              color: Colors.black,
                            }}>
                            {item.service.seller.type}:{'  '}
                          </Text>
                          <Text
                            style={{
                              fontSize: 12,
                              fontFamily: fonts.regular,
                              color: Colors.black,
                            }}>
                            {item.service.seller.fullname}
                          </Text>
                        </View>
                      </View>
                    </TouchableOpacity>
                  );
                }}
              />
            )}
          </View>
        ) : onChangeProperty == '3' ? (
          <View
            style={{
              marginBottom: wp(2),
              marginTop: wp(5),
              marginHorizontal: wp(4),
            }}>
            {canceledBookings.length === 0 ? (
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
                keyExtractor={item => item.id.toString()}
                renderItem={({item, index}) => {
                  const timeRange = item.time_slot;
                  const [startTime, endTime] = timeRange.split(' - ');
                  return (
                    <TouchableOpacity
                      onPress={() => handleItemPress(item)}
                      style={styles.NewbookingView}
                      activeOpacity={0.7}>
                      <View
                        style={{
                          flexDirection: 'row',
                          justifyContent: 'space-between',
                          alignItems: 'center',
                          marginTop: wp(1),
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
                        <View
                          style={{
                            paddingHorizontal: wp(2.5),
                            height: wp(7),
                            borderRadius: wp(4),
                            justifyContent: 'center',
                            alignItems: 'center',
                            backgroundColor:
                              item.status == 'Pending'
                                ? '#77A4E5'
                                : item.status == 'Completed'
                                ? Colors.buttoncolor
                                : item.status == 'Cancelled'
                                ? 'red'
                                : '',
                          }}>
                          <Text
                            style={{
                              fontSize: 11,
                              fontFamily: fonts.regular,
                              color: Colors.white,
                            }}
                            numberOfLines={3}>
                            {item.status}
                          </Text>
                        </View>
                      </View>
                      <View style={{width: wp(83), marginTop: wp(2)}}>
                        <Text
                          style={{
                            fontSize: 11,
                            fontFamily: fonts.regular,
                            color: Colors.lightblack,
                          }}>
                          {item.note}
                        </Text>
                      </View>

                      <View
                        style={{
                          flexDirection: 'row',
                          justifyContent: 'space-between',
                          alignItems: 'center',
                        }}>
                        <View
                          style={{
                            flexDirection: 'row',
                            justifyContent: 'space-between',
                            marginTop: wp(2),
                          }}>
                          <Text
                            style={{
                              fontSize: 12,
                              fontFamily: fonts.medium,
                              color: Colors.black,
                            }}>
                            Start Time:{' '}
                          </Text>
                          <Text
                            style={{
                              fontSize: 12,
                              fontFamily: fonts.regular,
                              color: Colors.black,
                            }}>
                            {startTime}
                          </Text>
                        </View>
                        <View
                          style={{
                            flexDirection: 'row',
                            justifyContent: 'space-between',
                            marginTop: wp(2),
                          }}>
                          <Text
                            style={{
                              fontSize: 12,
                              fontFamily: fonts.medium,
                              color: Colors.black,
                            }}>
                            End Time:{' '}
                          </Text>
                          <Text
                            style={{
                              fontSize: 12,
                              fontFamily: fonts.regular,
                              color: Colors.black,
                            }}>
                            {endTime}
                          </Text>
                        </View>
                      </View>
                      <View
                        style={{
                          flexDirection: 'row',
                          justifyContent: 'space-between',
                        }}>
                        <View
                          style={{
                            flexDirection: 'row',
                            justifyContent: 'space-between',
                            marginTop: wp(2),
                          }}>
                          <Text
                            style={{
                              fontSize: 12,
                              fontFamily: fonts.medium,
                              color: Colors.black,
                            }}>
                            Date:{' '}
                          </Text>
                          <Text
                            style={{
                              fontSize: 12,
                              fontFamily: fonts.regular,
                              color: Colors.black,
                            }}>
                            {item.date}
                          </Text>
                        </View>

                        <View
                          style={{
                            flexDirection: 'row',
                            justifyContent: 'space-between',
                            marginTop: wp(2),
                          }}>
                          <Text
                            style={{
                              fontSize: 12,
                              fontFamily: fonts.medium,
                              color: Colors.black,
                            }}>
                            {item.service.seller.type}:{'  '}
                          </Text>
                          <Text
                            style={{
                              fontSize: 12,
                              fontFamily: fonts.regular,
                              color: Colors.black,
                            }}>
                            {item.service.seller.fullname}
                          </Text>
                        </View>
                      </View>
                    </TouchableOpacity>
                  );
                }}
              />
            )}
          </View>
        ) : onChangeProperty == '4' ? (
          <View
            style={{
              marginBottom: wp(2),
              marginTop: wp(5),
              marginHorizontal: wp(4),
            }}>
            {completedBookings.length === 0 ? (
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
                keyExtractor={item => item.id.toString()}
                renderItem={({item, index}) => {
                  const timeRange = item.time_slot;
                  const [startTime, endTime] = timeRange.split(' - ');
                  return (
                    <TouchableOpacity
                      onPress={() => handleItemPress(item)}
                      style={styles.NewbookingView}
                      activeOpacity={0.7}>
                      <View
                        style={{
                          flexDirection: 'row',
                          justifyContent: 'space-between',
                          alignItems: 'center',
                          marginTop: wp(1),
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
                        <View
                          style={{
                            paddingHorizontal: wp(2.5),
                            height: wp(7),
                            borderRadius: wp(4),
                            justifyContent: 'center',
                            alignItems: 'center',
                            backgroundColor:
                              item.status == 'Pending'
                                ? '#77A4E5'
                                : item.status == 'Completed'
                                ? Colors.buttoncolor
                                : item.status == 'Cancelled'
                                ? 'red'
                                : '',
                          }}>
                          <Text
                            style={{
                              fontSize: 11,
                              fontFamily: fonts.regular,
                              color: Colors.white,
                            }}
                            numberOfLines={3}>
                            {item.status}
                          </Text>
                        </View>
                      </View>
                      <View
                        style={{width: wp(83), marginTop: wp(2)}}
                        numberOfLines={2}>
                        <Text
                          style={{
                            fontSize: 11,
                            fontFamily: fonts.regular,
                            color: Colors.lightblack,
                          }}>
                          {item.note}
                        </Text>
                      </View>

                      <View
                        style={{
                          flexDirection: 'row',
                          justifyContent: 'space-between',
                          alignItems: 'center',
                        }}>
                        <View
                          style={{
                            flexDirection: 'row',
                            justifyContent: 'space-between',
                            marginTop: wp(2),
                          }}>
                          <Text
                            style={{
                              fontSize: 12,
                              fontFamily: fonts.medium,
                              color: Colors.black,
                            }}>
                            Start Time:{' '}
                          </Text>
                          <Text
                            style={{
                              fontSize: 12,
                              fontFamily: fonts.regular,
                              color: Colors.black,
                            }}>
                            {startTime}
                          </Text>
                        </View>
                        <View
                          style={{
                            flexDirection: 'row',
                            justifyContent: 'space-between',
                            marginTop: wp(2),
                          }}>
                          <Text
                            style={{
                              fontSize: 12,
                              fontFamily: fonts.medium,
                              color: Colors.black,
                            }}>
                            End Time:{' '}
                          </Text>
                          <Text
                            style={{
                              fontSize: 12,
                              fontFamily: fonts.regular,
                              color: Colors.black,
                            }}>
                            {endTime}
                          </Text>
                        </View>
                      </View>
                      <View
                        style={{
                          flexDirection: 'row',
                          justifyContent: 'space-between',
                        }}>
                        <View
                          style={{
                            flexDirection: 'row',
                            justifyContent: 'space-between',
                            marginTop: wp(2),
                          }}>
                          <Text
                            style={{
                              fontSize: 12,
                              fontFamily: fonts.medium,
                              color: Colors.black,
                            }}>
                            Date:{' '}
                          </Text>
                          <Text
                            style={{
                              fontSize: 12,
                              fontFamily: fonts.regular,
                              color: Colors.black,
                            }}>
                            {item.date}
                          </Text>
                        </View>

                        <View
                          style={{
                            flexDirection: 'row',
                            justifyContent: 'space-between',
                            marginTop: wp(2),
                          }}>
                          <Text
                            style={{
                              fontSize: 12,
                              fontFamily: fonts.medium,
                              color: Colors.black,
                            }}>
                            {item.service.seller.type}:{'  '}
                          </Text>
                          <Text
                            style={{
                              fontSize: 12,
                              fontFamily: fonts.regular,
                              color: Colors.black,
                            }}>
                            {item.service.seller.fullname}
                          </Text>
                        </View>
                      </View>
                    </TouchableOpacity>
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

export default History;

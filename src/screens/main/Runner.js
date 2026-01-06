import {
  Image,
  StyleSheet,
  Text,
  View,
  TouchableOpacity,
  TextInput,
  ScrollView,
  RefreshControl,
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
import Feather from 'react-native-vector-icons/Feather';
import Entypo from 'react-native-vector-icons/Entypo';
import PullToRefreshWrapper from '../../components/PullToRefreshWrapper';
import MainButton from '../../components/MainButton';
import moment from 'moment';
import {AllGetAPI, PostAPiwithToken} from '../../components/ApiRoot';
import Loader from '../../components/Loader';
import {useIsFocused} from '@react-navigation/native';
import {useSelector} from 'react-redux';
import {Rating, AirbnbRating} from 'react-native-ratings';
import {useSafeAreaInsets} from 'react-native-safe-area-context';

const Runner = ({navigation}) => {
  const [isloading, setIsLoading] = useState(false);
  const [refreshing, setRefreshing] = useState(false);
  const user = useSelector(state => state.user.user);
  const [activejobData, setActiveJobData] = useState([]);
  const [acceptedjobData, setAcceptedJobData] = useState([]);
  const [completedjobData, setCompletedJobData] = useState([]);
  const [archivejobData, setArchiveJobData] = useState([]);
  const [rating, setRating] = useState(0);
  const [review, setReview] = useState('');
  const [jobId, setjobId] = useState('');
  const [modalVisible, setModalVisible] = useState(false);
  const handlePress = item => {
    setModalVisible(true);
    setjobId(item);
  };
  const [confirm2, setconfirm2] = useState(false);
  const isFocused = useIsFocused();
  const close1modal = () => {
    setconfirm2(false);
  };
  const [onChangeProperty, setonChangeProperty] = useState('1');

  const [timers, setTimers] = useState({});

  useEffect(
    () => {
      const initialTimers = {};
      activejobData.forEach(item => {
        const initialTime = moment(item.time, 'HH:mm:ss');
        const targetTime = initialTime.add(30, 'minutes');
        initialTimers[item.id] = {targetTime, timeLeft: ''};
      });
      setTimers(initialTimers);

      const updateCountdown = async () => {
        setTimers(prevTimers => {
          const updatedTimers = {...prevTimers};
          Object.keys(updatedTimers).forEach(id => {
            const {targetTime} = updatedTimers[id];
            const currentTime = moment();
            const duration = moment.duration(targetTime.diff(currentTime));
            const hours = String(duration.hours()).padStart(2, '0');
            const minutes = String(duration.minutes()).padStart(2, '0');
            const seconds = String(duration.seconds()).padStart(2, '0');
            updatedTimers[id].timeLeft = `${hours}:${minutes}:${seconds}`;

            if (duration.asSeconds() <= 0) {
              delete updatedTimers[id];
              // Run API call here
              fetchApiForItem(id);
            }
          });

          return updatedTimers;
        });
      };

      const fetchApiForItem = async id => {
        try {
          const formdata = new FormData();
          const token = user.api_token;
          formdata.append('job_id', id);

          setIsLoading(true);
          PostAPiwithToken({url: 'job_archive', Token: token}, formdata)
            .then(res => {
              setIsLoading(false);

              if (res.status === 'success') {
                console.log('Archive response:', res);
              } else {
                console.log('API response status not success:', res);
              }
            })
            .catch(err => {
              setIsLoading(false);
              console.log('API error:', err);
            });
        } catch (error) {
          console.error('API error:', error);
        }
      };

      const intervalId = setInterval(updateCountdown, 1000);

      return () => clearInterval(intervalId);
    },
    [activejobData],
    3000,
  );

  // Fetch runner data and update timers
  const fetchRunnerData = () => {
    setIsLoading(true);

    AllGetAPI({url: 'job_History', Token: user?.api_token})
      .then(res => {
        setActiveJobData(res.active_job);
        setAcceptedJobData(res.accept_job);
        setCompletedJobData(res.complete_job);
        setArchiveJobData(res.archive_job);

        console.log('response dataaaaaaaaa runner', res);
        setRefreshing(false);
        setIsLoading(false);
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

  const onRefresh = () => {
    setRefreshing(true);
    fetchRunnerData();
  };

  const jobRatingApi = () => {
    const formdata = new FormData();
    const token = user.api_token;
    if (!review || !rating) {
      Alert.alert('All fields are required.');
      return;
    }
    formdata.append('job_id', jobId);
    formdata.append('message', review);
    formdata.append('rating', rating);

    setIsLoading(true);
    PostAPiwithToken({url: 'jobRating', Token: token}, formdata)
      .then(res => {
        setIsLoading(false);
        if (res.status === 'success') {
          console.log('ratinggggggggggg:', res);
          setModalVisible(false);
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
    <View style={[styles.mainContainer, {paddingTop: top}]}>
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
                  // color: onChangeProperty == '1' ? Colors.buttoncolor : '#303131',
                  color: Colors.buttoncolor,

                  fontFamily:
                    onChangeProperty == '1' ? fonts.semibold : fonts.medium,
                },
              ]}>
              Active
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
              Archive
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
            {activejobData?.length === 0 ? (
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
                data={activejobData}
                keyExtractor={item => item.id.toString()}
                renderItem={({item}) => {
                  const timeLeft = timers[item.id]?.timeLeft || '';

                  return (
                    <View
                      style={[
                        styles.NewbookingView,
                        {marginHorizontal: wp(1), height: wp(43)},
                      ]}
                      activeOpacity={0.7}>
                      <TouchableOpacity
                        onPress={() =>
                          navigation.navigate('RunnerDetail', {item})
                        }>
                        <View style={{}}>
                          <View
                            style={{
                              flexDirection: 'row',
                              alignItems: 'center',
                              justifyContent: 'space-between',
                            }}>
                            <Text
                              style={{
                                fontSize: 15,
                                fontFamily: fonts.semibold,
                                color: Colors.black,
                              }}
                              numberOfLines={1}>
                              {item.title}
                            </Text>
                            <View style={{}}>
                              <Text
                                style={{
                                  fontSize: 15,
                                  fontFamily: fonts.bold,
                                  color: Colors.black,
                                  alignSelf: 'flex-end',
                                  paddingTop: wp(1),
                                }}
                                numberOfLines={1}>
                                ₱{item.fee}
                              </Text>
                            </View>
                          </View>
                        </View>
                        <View>
                          {timeLeft && (
                            <Text
                              style={{
                                fontSize: 10,
                                fontFamily: fonts.semibold,
                                color: Colors.red,
                              }}>
                              {timeLeft}
                            </Text>
                          )}
                        </View>

                        <View style={{width: wp(80), height: wp(10)}}>
                          <Text
                            style={{
                              fontSize: 11,
                              fontFamily: fonts.regular,
                              color: Colors.lightblack,
                              lineHeight: 17,
                            }}
                            numberOfLines={2}>
                            {item?.description}
                          </Text>
                        </View>
                        <View
                          style={{
                            borderBottomWidth: 1,
                            borderBottomColor: Colors.grey,
                            paddingBottom: wp(3),
                            flexDirection: 'row',
                            justifyContent: 'space-between',
                            alignItems: 'center',
                            marginTop: wp(1),
                          }}>
                          <Text
                            style={{
                              fontSize: 13,
                              fontFamily: fonts.semibold,
                              color: Colors.black,
                            }}
                            t>
                            Active Time:
                          </Text>
                          <Text
                            style={{
                              fontSize: 10,
                              fontFamily: fonts.semibold,
                              color: Colors.lightgrey,
                            }}>
                            {moment(item.time, 'HH:mm:ss').format('hh:mm A')}
                          </Text>
                        </View>
                      </TouchableOpacity>
                      <View
                        style={{
                          width: wp(90),
                          marginTop: wp(2.5),
                          flexDirection: 'row',
                          justifyContent: 'space-around',
                          alignSelf: 'center',
                          alignItems: 'center',
                        }}>
                        {/* <TouchableOpacity >
                                                        <Text style={{ fontSize: 14, fontFamily: fonts.bold, color: '#288AD0', textAlign: 'center' }}>{item.status}</Text>
                                                    </TouchableOpacity>
                                                    <View style={{ width: wp(0.4), height: wp(7), backgroundColor: Colors.grey }}>
                                                    </View> */}
                        <View>
                          <Text
                            style={{
                              fontSize: 14,
                              fontFamily: fonts.bold,
                              color: '#1DBA9B',
                              textAlign: 'center',
                            }}>
                            {item.status === 'active' ? 'Active' : null}
                          </Text>
                        </View>
                        <TouchableOpacity
                          activeOpacity={0.7}
                          onPress={() =>
                            navigation.navigate('EditRunnerJob', {item})
                          }>
                          <Text
                            style={{
                              fontSize: 14,
                              fontFamily: fonts.bold,
                              color: '#1DBA9B',
                              textAlign: 'center',
                              textDecorationLine: 'underline',
                            }}>
                            Edit
                          </Text>
                        </TouchableOpacity>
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
            {acceptedjobData?.length === 0 ? (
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
                data={acceptedjobData}
                keyExtractor={item => item?.id.toString()}
                renderItem={({item, index}) => {
                  return (
                    <View
                      style={[
                        styles.NewbookingView,
                        {marginHorizontal: wp(1), height: wp(43)},
                      ]}
                      activeOpacity={0.7}>
                      <TouchableOpacity
                        onPress={() =>
                          navigation.navigate('RunnerDetail', {item})
                        }>
                        <View style={{}}>
                          <View
                            style={{
                              flexDirection: 'row',
                              alignItems: 'center',
                              justifyContent: 'space-between',
                            }}>
                            <Text
                              style={{
                                fontSize: 15,
                                fontFamily: fonts.semibold,
                                color: Colors.black,
                              }}
                              numberOfLines={1}>
                              {item.title}
                            </Text>
                            <View style={{}}>
                              <Text
                                style={{
                                  fontSize: 15,
                                  fontFamily: fonts.bold,
                                  color: Colors.black,
                                  alignSelf: 'flex-end',
                                  paddingTop: wp(1),
                                }}
                                numberOfLines={1}>
                                ₱{item.fee}
                              </Text>
                            </View>
                          </View>
                        </View>
                        <View
                          style={
                            {
                              // flexDirection: 'row',
                              // justifyContent: 'space-between',
                              // alignItems: 'center',
                            }
                          }>
                          <Text
                            style={{
                              fontSize: 13,
                              fontFamily: fonts.semibold,
                              color: Colors.lightgrey,
                            }}
                            numberOfLines={1}>
                            {item?.runner?.username}
                          </Text>
                          {/* <Text style={{ fontSize: 10, fontFamily: fonts.semibold, color: Colors.lightgrey }}>{item.time}</Text> */}
                        </View>

                        <View style={{width: wp(80), height: wp(10)}}>
                          <Text
                            style={{
                              fontSize: 11,
                              fontFamily: fonts.regular,
                              color: Colors.lightblack,
                              lineHeight: 17,
                            }}
                            numberOfLines={2}>
                            {item.description}
                          </Text>
                        </View>
                        <View
                          style={{
                            borderBottomWidth: 1,
                            borderBottomColor: Colors.grey,
                            paddingBottom: wp(3),
                            flexDirection: 'row',
                            justifyContent: 'space-between',
                            alignItems: 'center',
                            marginTop: wp(1),
                          }}>
                          <Text
                            style={{
                              fontSize: 13,
                              fontFamily: fonts.semibold,
                              color: Colors.black,
                            }}
                            t>
                            Accepted Time:
                          </Text>
                          <Text
                            style={{
                              fontSize: 10,
                              fontFamily: fonts.semibold,
                              color: Colors.lightgrey,
                            }}>
                            {moment(item.updated_at, 'HH:mm:ss').format(
                              'hh:mm A',
                            )}
                          </Text>
                        </View>
                      </TouchableOpacity>
                      <View
                        style={{
                          width: wp(90),
                          marginTop: wp(2.5),
                          flexDirection: 'row',
                          justifyContent: 'space-around',
                          alignSelf: 'center',
                          alignItems: 'center',
                        }}>
                        {/* <TouchableOpacity >
                                                        <Text style={{ fontSize: 14, fontFamily: fonts.bold, color: '#288AD0', textAlign: 'center' }}>{item.status}</Text>
                                                    </TouchableOpacity>
                                                    <View style={{ width: wp(0.4), height: wp(7), backgroundColor: Colors.grey }}>
                                                    </View> */}
                        <TouchableOpacity
                          activeOpacity={0.7}
                          onPress={() =>
                            navigation.navigate('ChatScreen', {
                              item: item.runner,
                            })
                          }>
                          <Text
                            style={{
                              fontSize: 14,
                              fontFamily: fonts.bold,
                              color: '#1DBA9B',
                              textAlign: 'center',
                            }}>
                            Chat with Runner
                          </Text>
                        </TouchableOpacity>
                      </View>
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
            {completedjobData?.length === 0 ? (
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
                data={completedjobData}
                keyExtractor={item => item.id.toString()}
                renderItem={({item, index}) => {
                  console.log('itemmmmsmmssmmsmms', item);
                  return (
                    <View
                      style={[
                        styles.NewbookingView,
                        {marginHorizontal: wp(1), height: wp(43)},
                      ]}
                      activeOpacity={0.7}>
                      <TouchableOpacity
                        onPress={() =>
                          navigation.navigate('RunnerDetail', {item})
                        }>
                        <View style={{}}>
                          <View
                            style={{
                              flexDirection: 'row',
                              alignItems: 'center',
                              justifyContent: 'space-between',
                            }}>
                            <Text
                              style={{
                                fontSize: 15,
                                fontFamily: fonts.semibold,
                                color: Colors.black,
                              }}
                              numberOfLines={1}>
                              {item.title}
                            </Text>
                            <View style={{}}>
                              <Text
                                style={{
                                  fontSize: 15,
                                  fontFamily: fonts.bold,
                                  color: Colors.black,
                                  alignSelf: 'flex-end',
                                  paddingTop: wp(1),
                                }}
                                numberOfLines={1}>
                                ₱{item.fee}
                              </Text>
                            </View>
                          </View>
                        </View>
                        <View
                          style={
                            {
                              // flexDirection: 'row',
                              // justifyContent: 'space-between',
                              // alignItems: 'center',
                            }
                          }>
                          <Text
                            style={{
                              fontSize: 13,
                              fontFamily: fonts.semibold,
                              color: Colors.lightgrey,
                            }}
                            numberOfLines={1}>
                            {item?.runner?.username}
                          </Text>
                          {/* <Text style={{ fontSize: 10, fontFamily: fonts.semibold, color: Colors.lightgrey }}>{item.time}</Text> */}
                        </View>

                        <View
                          style={{
                            width: wp(80),
                            height: wp(10),
                          }}>
                          <Text
                            style={{
                              fontSize: 11,
                              fontFamily: fonts.regular,
                              color: Colors.lightblack,
                              lineHeight: 17,
                            }}
                            numberOfLines={2}>
                            {item.description}
                          </Text>
                        </View>
                        <View
                          style={{
                            borderBottomWidth: 1,
                            borderBottomColor: Colors.grey,
                            paddingBottom: wp(3),
                            flexDirection: 'row',
                            justifyContent: 'space-between',
                            alignItems: 'center',
                            marginTop: wp(1),
                          }}>
                          <Text
                            style={{
                              fontSize: 13,
                              fontFamily: fonts.semibold,
                              color: Colors.black,
                            }}
                            t>
                            Completed Time:
                          </Text>
                          <Text
                            style={{
                              fontSize: 10,
                              fontFamily: fonts.semibold,
                              color: Colors.lightgrey,
                            }}>
                            {moment(item.updated_at, 'HH:mm:ss').format(
                              'hh:mm A',
                            )}
                          </Text>
                        </View>
                      </TouchableOpacity>
                      <View
                        style={{
                          width: wp(90),
                          marginTop: wp(2.5),
                          flexDirection: 'row',
                          justifyContent: 'space-around',
                          alignSelf: 'center',
                          alignItems: 'center',
                        }}>
                        {/* <TouchableOpacity >
                                                        <Text style={{ fontSize: 14, fontFamily: fonts.bold, color: '#288AD0', textAlign: 'center' }}>{item.status}</Text>
                                                    </TouchableOpacity>
                                                    <View style={{ width: wp(0.4), height: wp(7), backgroundColor: Colors.grey }}>
                                                    </View> */}
                        <TouchableOpacity
                          activeOpacity={0.7}
                          onPress={() => {
                            navigation.navigate('Creposted', {item});
                          }}>
                          <Text
                            style={{
                              fontSize: 14,
                              fontFamily: fonts.bold,
                              color: '#1DBA9B',
                              textAlign: 'center',
                            }}>
                            Repost Ad
                          </Text>
                        </TouchableOpacity>
                        <TouchableOpacity
                          activeOpacity={0.7}
                          onPress={() => {
                            handlePress(item.id);
                          }}>
                          <Text
                            style={{
                              fontSize: 14,
                              fontFamily: fonts.bold,
                              color: '#1DBA9B',
                              textAlign: 'center',
                              textDecorationLine: 'underline',
                            }}>
                            Rate Us
                          </Text>
                        </TouchableOpacity>
                      </View>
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
            {archivejobData?.length === 0 ? (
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
                data={archivejobData}
                keyExtractor={item => item.id.toString()}
                renderItem={({item, index}) => {
                  return (
                    <View
                      style={[
                        styles.NewbookingView,
                        {marginHorizontal: wp(1), height: wp(43)},
                      ]}
                      activeOpacity={0.7}>
                      <TouchableOpacity
                        onPress={() =>
                          navigation.navigate('RunnerDetail', {item})
                        }>
                        <View style={{}}>
                          <View
                            style={{
                              flexDirection: 'row',
                              alignItems: 'center',
                              justifyContent: 'space-between',
                            }}>
                            <Text
                              style={{
                                fontSize: 15,
                                fontFamily: fonts.semibold,
                                color: Colors.black,
                              }}
                              numberOfLines={1}>
                              {item.title}
                            </Text>
                            <View style={{}}>
                              <Text
                                style={{
                                  fontSize: 15,
                                  fontFamily: fonts.bold,
                                  color: Colors.black,
                                  alignSelf: 'flex-end',
                                  paddingTop: wp(1),
                                }}
                                numberOfLines={1}>
                                ₱{item.fee}
                              </Text>
                            </View>
                          </View>
                        </View>
                        <View
                          style={
                            {
                              // flexDirection: 'row',
                              // justifyContent: 'space-between',
                              // alignItems: 'center',
                            }
                          }>
                          <Text
                            style={{
                              fontSize: 13,
                              fontFamily: fonts.semibold,
                              color: Colors.lightgrey,
                            }}
                            numberOfLines={1}>
                            {item?.runner?.username}
                          </Text>
                          {/* <Text style={{ fontSize: 10, fontFamily: fonts.semibold, color: Colors.lightgrey }}>{item.time}</Text> */}
                        </View>

                        <View style={{width: wp(80), height: wp(10)}}>
                          <Text
                            style={{
                              fontSize: 11,
                              fontFamily: fonts.regular,
                              color: Colors.lightblack,
                              lineHeight: 17,
                            }}
                            numberOfLines={2}>
                            {item.description}
                          </Text>
                        </View>
                        <View
                          style={{
                            borderBottomWidth: 1,
                            borderBottomColor: Colors.grey,
                            paddingBottom: wp(3),
                            flexDirection: 'row',
                            justifyContent: 'space-between',
                            alignItems: 'center',
                            marginTop: wp(1),
                          }}>
                          <Text
                            style={{
                              fontSize: 13,
                              fontFamily: fonts.semibold,
                              color: Colors.black,
                            }}
                            t>
                            Archived Time:
                          </Text>
                          <Text
                            style={{
                              fontSize: 10,
                              fontFamily: fonts.semibold,
                              color: Colors.lightgrey,
                            }}>
                            {moment(item.updated_at, 'HH:mm:ss').format(
                              'hh:mm A',
                            )}
                          </Text>
                        </View>
                      </TouchableOpacity>
                      <View
                        style={{
                          width: wp(90),
                          marginTop: wp(2.5),
                          flexDirection: 'row',
                          justifyContent: 'space-around',
                          alignSelf: 'center',
                          alignItems: 'center',
                        }}>
                        {/* <TouchableOpacity >
                                                        <Text style={{ fontSize: 14, fontFamily: fonts.bold, color: '#288AD0', textAlign: 'center' }}>{item.status}</Text>
                                                    </TouchableOpacity>
                                                    <View style={{ width: wp(0.4), height: wp(7), backgroundColor: Colors.grey }}>
                                                    </View> */}
                        <TouchableOpacity
                          activeOpacity={0.7}
                          onPress={() => {
                            navigation.navigate('RePostad', {item});
                          }}>
                          <Text
                            style={{
                              fontSize: 14,
                              fontFamily: fonts.bold,
                              color: '#1DBA9B',
                              textAlign: 'center',
                            }}>
                            Repost Ad
                          </Text>
                        </TouchableOpacity>
                      </View>
                    </View>
                  );
                }}
              />
            )}
          </View>
        ) : null}
      </ScrollView>
      {/* <View style={{ position: 'absolute', bottom: wp(0), alignSelf: 'center', width: wp(100), backgroundColor: Colors.background, paddingTop: wp(2), paddingBottom: wp(10) }}>
                    <Image source={images.plusAdd} resizeMode='contain' style={{ width: wp(16), height: wp(16) }} />
                    <MainButton title='ADD RUNNER JOB' onPress={() => navigation.navigate('AddRunner')} />
                </View> */}

      <Modal
        transparent={true}
        visible={confirm2}
        onRequestClose={close1modal}
        animationType="none">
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
              height: wp(60),
              borderRadius: wp(4),
              justifyContent: 'space-evenly',
              backgroundColor: Colors.white,
            }}>
            <View style={{alignSelf: 'center', marginHorizontal: wp(10)}}>
              <Text
                style={{
                  fontSize: 16,
                  fontFamily: fonts.semibold,
                  color: Colors.black,
                  textAlign: 'center',
                }}>
                Are you sure you want to Cancel the Job!
              </Text>
            </View>
            <View
              style={{
                flexDirection: 'row',
                justifyContent: 'space-around',
                alignItems: 'center',
              }}>
              <TouchableOpacity
                onPress={() => {
                  close1modal();
                }}
                style={{
                  width: wp(24),
                  height: wp(9),
                  borderRadius: wp(8),
                  backgroundColor: Colors.buttoncolor,
                  justifyContent: 'center',
                  alignItems: 'center',
                }}>
                <Text
                  style={{
                    fontSize: 15,
                    fontFamily: fonts.medium,
                    color: Colors.white,
                    textAlign: 'center',
                    lineHeight: 20,
                  }}>
                  Yes
                </Text>
              </TouchableOpacity>
              <TouchableOpacity
                onPress={() => close1modal()}
                style={{
                  width: wp(24),
                  height: wp(9),
                  borderRadius: wp(8),
                  backgroundColor: Colors.white,
                  justifyContent: 'center',
                  alignItems: 'center',
                  borderWidth: 1,
                  borderColor: Colors.buttoncolor,
                }}>
                <Text
                  style={{
                    fontSize: 15,
                    fontFamily: fonts.medium,
                    color: Colors.black,
                    textAlign: 'center',
                    lineHeight: 20,
                  }}>
                  No
                </Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </Modal>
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
              onPress={() => {
                jobRatingApi();
              }}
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
    </View>
  );
};

export default Runner;

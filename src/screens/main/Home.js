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
  RefreshControl,
  Modal,
  Platform,
  KeyboardAvoidingView,
  Linking
} from 'react-native';
import React, { useState, useEffect, useRef } from 'react';
import Header from '../../components/Header';
import { images, fonts, Colors, styles } from '../../constant/Style';
import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from 'react-native-responsive-screen';
import Feather from 'react-native-vector-icons/Feather';
import Entypo from 'react-native-vector-icons/Entypo';
import { SwiperFlatList } from 'react-native-swiper-flatlist';
import PullToRefreshWrapper from '../../components/PullToRefreshWrapper';
// import SplashScreen from 'react-native-splash-screen';
import { useIsFocused } from '@react-navigation/native';
import Loader from '../../components/Loader';
import { useSelector } from 'react-redux';
import { AllGetAPI, PostAPiwithToken } from '../../components/ApiRoot';
import messaging from '@react-native-firebase/messaging';
import PushNotification from 'react-native-push-notification';
import FastImage from 'react-native-fast-image';
import RBSheet from "react-native-raw-bottom-sheet";
import moment from 'moment';
import Toast from 'react-native-toast-message';

const Home = ({ navigation }) => {
  const [isloading, setIsLoading] = useState(false);

  const user = useSelector(state => state.user.user);


  const [refreshing, setRefreshing] = useState(false); // Add this state

  console.log('my data', user)
  const refRBSheet = useRef();

  const [categoriedata, setCategoryData] = useState([]);

  console.log('category dfdfdfdf', categoriedata)
  const [firstcatdata, setFirstCatData] = useState({});
  const [secondcatdata, setSecondCatData] = useState({});

  const [myservicesdata, setServicesData] = useState([]);
  // console.log('serviceeeeeeeeee dataaaaaaa', myservicesdata)
  const [promotionsdata, setPromotionsData] = useState([]);

  const [myFeatureServices, setFeatureServices] = useState([]);

  const [searchQuery, setSearchQuery] = useState('');

  // console.log('my myservicesdata data', promotionsdata)

  // setFirstCatData
  // useEffect(() => {
  //   setTimeout(() => {
  //     SplashScreen.hide();
  //   }, 3000);
  // }, []);

  const handleCatItemPress = (item, index) => {
    if (index === categoriedata.length - 1) {
      // Show bottom sheet if the last item is pressed
      refRBSheet.current.open();
    } else {
      refRBSheet.current.close()
      navigation.navigate('SubCatScreen', {
        subCategories: item,


      });
    }
  };

  const [confirm2, setconfirm2] = useState(false);
  const openmodal = () => {
    setconfirm2(true);
  };
  const close1modal = () => {
    setconfirm2(false);
  };

  const isFocused = useIsFocused();

  const getdevicetoken = async () => {
    let token = await messaging().getToken();
    console.log('Token0000---------=======', token);
  };
  useEffect(() => {
    getdevicetoken();
  }, []);

  const getNotifications = async () => {
    await messaging().onNotificationOpenedApp(remoteMessage => {
      console.log(
        'Notification caused app to open from background state:',
        remoteMessage.notification,
      );
      navigation.navigate('Notification', {
        notification: remoteMessage.notification,
      });
    });
    await messaging()
      .getInitialNotification()
      .then(remoteMessage => {
        if (remoteMessage) {
          console.log(
            'Notification caused app to open from quit state:',
            remoteMessage.notification,
          );
          navigation.navigate('Notification_F', {
            notification: remoteMessage.notification,
          });
        }
      });
  };

  const _createChannel = () => {
    PushNotification.createChannel(
      {
        channelId: 'fcm_fallback_notification_channel', // (required)
        channelName: 'fcm_fallback_notification_channel', // (required)
        channelDescription: 'A channel to categorise your notifications',
        soundName: 'default',
        importance: 4,
        vibrate: true,
      },
      created =>
        console.log(
          'created channel00000000000000000000000000000000000000000',
          created,
        ),
    );
  };

  useEffect(() => {
    // Request permission and retrieve FCM token
    messaging()
      .requestPermission()
      .then(() => {
        return messaging().getToken();
      })
      .then(token => {
        console.log('FCM Token:', token);

        const formdata = new FormData();
        formdata.append('fcm_token', token);
        const headers = {
          Authorization: `Bearer ${user?.api_token}`,
        };
        PostAPiwithToken({ url: 'update-fcm', Token: user?.api_token }, formdata)
          .then(res => {
            console.log('FCM token update ', res);
          })
          .catch(err => {
            console.log('api error', err);
          });
      })
      .catch(error => {
        // console.log('Error getting FCM token:', error);
      });
  }, []);

  useEffect(() => {
    getNotifications();
    _createChannel();
  }, []);
  useEffect(() => {
    const unsubscribe = messaging().onMessage(async remoteMessage => { });
    return unsubscribe;
  }, []);

  const fetchCategoryData = () => {
    // setIsLoading(true);

    AllGetAPI({ url: 'customerHome', Token: user?.api_token })
      .then(res => {
        setCategoryData(res.categories);
        setFirstCatData(res.firstCat);
        setSecondCatData(res.secondCat);
        setServicesData(res.services);
        setFeatureServices(res.featured);
        setPromotionsData(res.promotions);
        setRefreshing(false);
        // console.log('response dataaaaaaaaa home', res?.categories);
        setIsLoading(false);
      })
      .catch(err => {
        console.log('api error', err);
        // setIsLoading(false);
        setRefreshing(false);
      });
  };

  useEffect(() => {
    if (isFocused) {
      fetchCategoryData();
    }
  }, [isFocused]);

  const handleItemPress = (item, index) => {

    refRBSheet.current.close()
    navigation.navigate('SubCatScreen', {
      subCategories: item,


    });
  };

  // const handleItemPress = (itemId) => {
  //     navigation.navigate('SubCategory');
  // };
  const handleItemPress2 = item => {
    navigation.navigate('DiscountItemDetail', { item });
  };

  const onRefresh = () => {
    setRefreshing(true);
    fetchCategoryData();
  };

  const myapi = () => {
    const formdata = new FormData();
    const currentTime = moment().format('YYYY-MM-DD hh:mm A'); // Getting the current time in ISO format

    formdata.append('currentTime', currentTime);

    PostAPiwithToken({ url: 'deletePromotion', Token: user?.api_token }, formdata)
      .then(res => {
        if (res.status === 'success') {
          // console.log('API response:', JSON.stringify(res));
        } else {
          console.log('API response status not success:', res.data);
        }
      })
      .catch(err => {
        console.log('API error:', err);
      });
  };

  useEffect(() => {
    const interval = setInterval(myapi, 20000); // Call myapi every 3 seconds

    return () => clearInterval(interval); // Cleanup interval on component unmount
  }, []);

  const filteredServiceData = myservicesdata?.filter(item => {
    const nameMatch = item?.name?.toLowerCase().includes(searchQuery.toLowerCase());
    const subCatNameMatch = item?.sub_cat?.name?.toLowerCase().includes(searchQuery.toLowerCase());
    const categoryNameMatch = item?.sub_cat?.category?.name?.toLowerCase().includes(searchQuery.toLowerCase());
    
    return nameMatch || subCatNameMatch || categoryNameMatch;
  });
  // console.log('serach dataaaaa', JSON.stringify(filteredServiceData))
  const Wrapper = Platform.OS === 'ios' ? KeyboardAvoidingView : View;


  const displayedData = [...categoriedata.slice(0, 5), { id: 'dummy', isDummy: true }];


  return (
    <View style={styles.mainContainer}>
      <Wrapper behavior="padding" style={{ flex: 1 }}>

        <ImageBackground
          source={images.home_top2}
          resizeMode="stretch"
          style={{ width: wp(100), height: wp(42) }}>
          <View
            style={{
              flexDirection: 'row',
              alignItems: 'center',
              justifyContent: 'space-between',
              marginHorizontal: wp(3),
              marginTop: wp(4),
            }}>
            <View
              // onPress={() => navigation.navigate('Locationpin')}
              style={{
                width: wp(48),
                paddingHorizontal: wp(3),
                height: wp(16),
                borderRadius: wp(3),
                backgroundColor: Colors.lightbutton,
                elevation: 5,
                justifyContent: 'center',
              }}>
              <Text
                style={[
                  {
                    color: Colors.white,
                    fontSize: 14,
                    fontFamily: fonts.medium,
                  },
                ]}
                numberOfLines={1}>
                Location
              </Text>

              <Text style={[styles.idText, { fontSize: 10 }]} numberOfLines={1}>
                {user?.location}
              </Text>
            </View>
            <View style={{ flexDirection: 'row', alignItems: 'center' }}>
              <TouchableOpacity onPress={() => navigation.navigate('Chat')}>
                <Image source={images.ChatImag} resizeMode='conatin' style={{ width: wp(6), height: wp(6), marginRight: wp(3), tintColor: Colors.white }} />
              </TouchableOpacity>
              <TouchableOpacity
                activeOpacity={0.7}
                onPress={() => navigation.navigate('Notification')}>
                <Image
                  source={images.notificationIcon}
                  resizeMode="contain"
                  style={{ width: wp(6), width: wp(6), tintColor: Colors.white }}
                />
              </TouchableOpacity>
            </View>


            {/* <TouchableOpacity activeOpacity={0.7} onPress={() => navigation.navigate('Runner')} style={{ width: wp(18), height: wp(16), borderRadius: wp(4), backgroundColor: Colors.lightbutton, elevation: 5, justifyContent: 'center', alignItems: 'center' }}>
                                <Image source={images.runnerPic} resizeMode='contain' style={{ width: wp(10), height: wp(10) }} />
                            </TouchableOpacity> */}
          </View>

          {/* <View
              style={{
                justifyContent: 'center',
                alignItems: 'center',
                bottom: wp(18),
                position: 'absolute',
                right: wp(23),
              }}>
              <FastImage
                source={require('../../assets/logogif.gif')}
                resizeMode={FastImage.resizeMode.contain}
                style={[{width: wp(15), height: wp(15), alignSelf: 'center'}]}
              />
            </View> */}
        </ImageBackground>
        <View
          style={{
            flexDirection: 'row',
            alignItems: 'center',
            justifyContent: 'space-around',
            marginTop: wp(-7),
            marginHorizontal: wp(5),
          }}>
          <View
            style={[styles.inputViewStyle, { width: wp(90), height: wp(13) }]}>
            <Feather name="search" size={22} color={Colors.lightgrey} />
            <TextInput
              placeholder="Search here....."
              placeholderTextColor={Colors.lightgrey}
              value={searchQuery}
              onChangeText={setSearchQuery}
              style={[styles.inputStyle, { width: wp(75) }]}
            />
          </View>
        </View>
        <ScrollView
          showsVerticalScrollIndicator={false}
          refreshControl={
            <RefreshControl refreshing={refreshing} onRefresh={onRefresh} />
          }>
          {/* <View
            style={{
              justifyContent: 'space-between',
              alignItems: 'center',
              flexDirection: 'row',
              marginHorizontal: wp(5),
              marginTop: wp(4),
            }}>
            <TouchableOpacity
              onPress={() =>
                navigation.navigate('SubCategory', {
                  Id: firstcatdata?.id,
                })
              }
              style={{
                width: wp(42),
                height: wp(21),
                borderRadius: wp(3),
                backgroundColor: '#DBEBF1',
                flexDirection: 'row',
                justifyContent: 'space-between',
                alignItems: 'center',
              }}>
              <Image
                source={{ uri: firstcatdata?.icon }}
                resizeMode="cover"
                style={{
                  width: wp(21),
                  height: wp(21),
                  borderTopLeftRadius: wp(3),
                  borderBottomLeftRadius: wp(3),
                }}
              />
              <View
                style={{
                  width: wp(21),
                  justifyContent: 'center',
                  alignItems: 'center',
                  paddingHorizontal: wp(2),
                }}>
                <Text
                  style={{
                    fontSize: 14,
                    fontFamily: fonts.semibold,
                    color: Colors.black,
                    textAlign: 'center',
                  }}
                  numberOfLines={2}>
                  {firstcatdata?.name}
                </Text>
              </View>
            </TouchableOpacity>
            <TouchableOpacity
              onPress={() =>
                navigation.navigate('SubCategory', {
                  Id: secondcatdata?.id,
                })
              }
              style={{
                width: wp(42),
                height: wp(21),
                elevation: 2,
                borderRadius: wp(3),
                backgroundColor: '#DBEBF1',
                flexDirection: 'row',
                justifyContent: 'space-between',
                alignItems: 'center',
              }}>
              <View
                style={{
                  width: wp(21),
                  justifyContent: 'center',
                  alignItems: 'center',
                }}>
                <Text
                  style={{
                    fontSize: 14,
                    fontFamily: fonts.semibold,
                    color: Colors.black,
                    textAlign: 'center',
                  }}
                  numberOfLines={2}>
                  {secondcatdata?.name}
                </Text>
              </View>
              <Image
                source={{ uri: secondcatdata?.icon }}
                resizeMode="cover"
                style={{
                  width: wp(21),
                  height: wp(21),
                  borderTopRightRadius: wp(3),
                  borderBottomRightRadius: wp(3),
                }}
              />
            </TouchableOpacity>
          </View> */}
          {searchQuery === '' && (
            <>
              <View
                style={{
                  flex: 1,
                  alignSelf: 'center',
                  flexDirection: 'row',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  marginTop: wp(4),
                  marginBottom: wp(3),
                  marginLeft: wp(4),
                }}>
                <FlatList
                  data={displayedData}
                  numColumns={3}
                  showsHorizontalScrollIndicator={false}
                  keyExtractor={(item) => item.id.toString()}
                  renderItem={({ item, index }) => {
                    const itemWidth = wp(100) / 3 - wp(3);
                    // const isLastItem = index === Math.min(categoriedata.length, 5) - 1;
                    if (item.isDummy) {
                      // Render dummy item differently
                      return (
                        <TouchableOpacity
                          activeOpacity={0.8}
                          style={{
                            width: itemWidth,
                            justifyContent: 'center',
                            alignItems: 'center',
                            // marginRight: wp(3.8),
                            height: wp(32),
                            marginBottom:wp(3)


                          }}
                          onPress={() => refRBSheet.current.open()}
                        >
                          <View style={styles.cateView}>
                            <Image
                              source={images.viewmore} // Dummy image URL
                              resizeMode="cover"
                              style={{
                                width: wp(20),
                                height: wp(20),
                                borderRadius: wp(2),
                                // tintColor:Colors.buttoncolor
                              }}
                            />
                          </View>
                          <Text
                            numberOfLines={1}
                            style={[
                              styles.flatlistTExt,
                              {
                                fontSize: 11,
                                width: 100,
                                color: Colors.black,
                                marginTop: wp(1),
                              },
                            ]}
                          >
                            View More
                          </Text>
                        </TouchableOpacity>
                      );
                    }

                    // Render regular items
                    const isLastItem = index === displayedData.length - 1;
                    return (
                      <TouchableOpacity
                        activeOpacity={0.8}
                        onPress={() => handleCatItemPress(item, index)}
                        style={{
                          width: itemWidth,
                          justifyContent: 'space-between',
                          alignItems: 'center',
                          // marginRight: isLastItem ? wp(4) : wp(3.8),
                          
                          height: wp(32),
                          marginBottom:wp(3),
                          
                        }}
                      >
                        <View style={styles.cateView}>
                          <Image
                            source={{ uri: item.icon }}
                            resizeMode="cover"
                            style={{
                              width: wp(22),
                              height: wp(22),
                              borderRadius: wp(2),
                            }}
                          />
                        </View>
                        <Text
                          numberOfLines={1}
                          style={[
                            styles.flatlistTExt,
                            {
                              fontSize: 11,
                              width: 100,
                              color: Colors.black,
                              marginTop: wp(1),
                            },
                          ]}
                        >
                          {item.name}
                        </Text>
                      </TouchableOpacity>
                    );
                  }}
                />
              </View>
              <View
                style={{
                  width: wp(90),
                  height: wp(30),
                  borderRadius: wp(4),
                  backgroundColor: '#DBEBF1',
                  elevation: 5,
                  alignSelf: 'center',
                  paddingHorizontal: wp(4),
                  justifyContent: 'space-evenly',
                }}>
                <View
                  style={{
                    flexDirection: 'row',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                  }}>
                  <View style={{ width: wp(60) }}>
                    <Text
                      style={{
                        fontSize: 14,
                        fontFamily: fonts.semibold,
                        color: Colors.black,
                      }}
                      numberOfLines={2}>
                      Post a job ad on runner
                    </Text>
                  </View>
                  <Image
                    source={images.runningman}
                    resizeMode="contain"
                    style={{ width: wp(12), height: wp(12) }}
                  />
                </View>
                <View
                  style={{
                    flexDirection: 'row',
                    alignItems: 'center',
                    justifyContent: 'space-around',
                  }}>
                  <TouchableOpacity onPress={() => {
                    Linking.openURL('https://linkupbb.com/index.html');
                  }} style={{}}>
                    <Text
                      style={{
                        fontSize: 14,
                        fontFamily: fonts.medium,
                        color: Colors.black,
                      }}>
                      Learn more
                    </Text>
                  </TouchableOpacity>
                  <View
                    style={{
                      width: wp(0.3),
                      height: wp(8),
                      backgroundColor: Colors.lightgrey,
                    }}></View>
                  <TouchableOpacity
                    onPress={() => {
                      navigation.navigate('Runner')
                      // Toast.show({
                      //   type: 'success',
                      //   text1: 'Coming Soon',
                      //   text2: 'This feature will be available soon',
                      //   topOffset: 80,
                      // });
                    }}
                    activeOpacity={0.7}
                    style={{}}>
                    <Text
                      style={{
                        fontSize: 14,
                        fontFamily: fonts.medium,
                        color: Colors.black,
                      }}>
                      History
                    </Text>
                  </TouchableOpacity>
                  <View
                    style={{
                      width: wp(0.3),
                      height: wp(8),
                      backgroundColor: Colors.lightgrey,
                    }}></View>

                  <TouchableOpacity
                    onPress={() => {
                      navigation.navigate('AddRunner')
                      // Toast.show({
                      //   type: 'success',
                      //   text1: 'Coming Soon',
                      //   text2: 'This feature will be available soon',
                      //   topOffset: 80,
                      // });
                    }}
                    activeOpacity={0.7}
                    style={{}}>
                    <Text
                      style={{
                        fontSize: 14,
                        fontFamily: fonts.medium,
                        color: Colors.black,
                      }}>
                      Add Post
                    </Text>
                  </TouchableOpacity>
                </View>
              </View>

              <View style={styles.switch2Container}>
                <Text style={styles.labelTExt}>Our Company Promos And Advertising</Text>

                {promotionsdata?.length < 3 ? (
                  <View></View>
                ) : (
                  <TouchableOpacity
                    onPress={() =>
                      navigation.navigate('Promotions', { promotionsdata })
                    }>
                    <Text style={styles.seeText}>View all</Text>
                  </TouchableOpacity>
                )}
              </View>
              {promotionsdata?.length === 0 ? (
                <View style={{ marginTop: wp(2) }}>
                  <Text
                    style={{
                      fontSize: 14,
                      fontFamily: fonts.medium,
                      color: Colors.black,
                      textAlign: 'center',
                    }}>
                    No company promos and advertising available!
                  </Text>
                </View>
              ) : (
                <View style={{ marginTop: wp(2) }}>
                  <SwiperFlatList
                    autoplay
                    autoplayDelay={3}
                    data={promotionsdata}
                    autoplayLoop
                    index={0}
                    showPagination={false}
                    renderItem={({ item, index }) => {
                      const isSecondItem = index === 1; // Check if the item is the second one

                      return (
                        <TouchableOpacity
                          key={index}
                          onPress={() => handleItemPress2(item)}
                          style={{
                            // justifyContent: isSecondItem ? 'center' : 'flex-start', // Center the second item
                            marginHorizontal: isSecondItem ? wp(2) : wp(3), // Add margin for non-second items
                          }}>
                          <ImageBackground
                            source={images.proBackground}
                            resizeMode="cover"
                            borderRadius={wp(3)}
                            style={{
                              width: wp(95),
                              height: wp(50),
                              flexDirection: 'row',
                              justifyContent: 'space-between',
                              alignItems: 'center',
                              paddingHorizontal: wp(3),
                            }}>
                            <View style={{ width: wp(45) }}>
                              <View>
                                <Text
                                  style={{
                                    fontSize: 10,
                                    fontFamily: fonts.medium,
                                    color: Colors.white,
                                  }}>
                                  Best Service
                                </Text>
                              </View>
                              <View style={{ marginTop: wp(5) }}>
                                <Text
                                  style={{
                                    fontSize: 18,
                                    fontFamily: fonts.bold,
                                    color: Colors.white,
                                  }}
                                  numberOfLines={1}>
                                  Save up to {item.percentage}%
                                </Text>
                                <Text
                                  style={{
                                    fontSize: 18,
                                    fontFamily: fonts.bold,
                                    color: Colors.white,
                                  }}
                                  numberOfLines={1}>
                                  on {item.service.sub_cat.name}
                                </Text>
                                <Text
                                  style={{
                                    fontSize: 12,
                                    fontFamily: fonts.medium,
                                    color: Colors.white,
                                  }}
                                  numberOfLines={1}>
                                  {item.percentage}% OFF
                                </Text>
                              </View>
                              <View
                                style={{
                                  flexDirection: 'row',
                                  alignItems: 'flex-end',
                                }}>
                                <Text
                                  style={{
                                    fontSize: 18,
                                    fontFamily: fonts.bold,
                                    color: Colors.white,
                                  }}>
                                  ₱
                                  {parseInt(item.service.price) -
                                    parseInt(item.discountPrice)}
                                </Text>
                                <Text
                                  style={{
                                    fontSize: 10,
                                    fontFamily: fonts.medium,
                                    color: Colors.white,
                                    textDecorationLine: 'line-through',
                                  }}>
                                  ₱ {item.service.price}
                                </Text>
                              </View>
                            </View>
                            <View
                              style={{
                                width: wp(40),
                                height: wp(40),
                                backgroundColor: 'white',
                                borderRadius: wp(20),
                                justifyContent: 'center',
                                alignItems: 'center',
                              }}>
                              <Image
                                source={{ uri: item.service.images[0].image }}
                                resizeMode="cover"
                                style={{
                                  width: wp(38),
                                  height: wp(38),
                                  borderRadius: wp(20),
                                }}
                              />
                            </View>
                          </ImageBackground>
                        </TouchableOpacity>
                      );
                    }}
                  />
                </View>
              )}
            </>
          )}
          {/* <View style={styles.switch2Container}>
                    <Text style={styles.labelTExt}>Category</Text>
                    <TouchableOpacity onPress={() => navigation.navigate('Category')}>
                        <Text style={styles.seeText}>View all</Text>
                    </TouchableOpacity>
                </View> */}

          {/* <View style={{ marginLeft: wp(2), marginBottom: wp(2), marginTop: wp(4) }}>
                    <FlatList
                        data={data}
                        keyExtractor={(item) => item.id.toString()}
                        horizontal
                        showsHorizontalScrollIndicator={false}
                        renderItem={({ item, index }) => {
                            const isLastItem = index === data.length - 1;
                            return (
                                <TouchableOpacity onPress={() => handleItemPress(item.id)} activeOpacity={0.7} style={[styles.flatlistView, { height: wp(33), elevation: 2, marginBottom: wp(1), right: index != 0 ? 0 : 0, marginRight: isLastItem ? wp(4) : 0 }]}>
                                    <View style={styles.imgTopView}>
                                        <Image source={item.image} resizeMode='contain' style={{ width: wp(13), height: wp(13) }} />
                                    </View>
                                    <View>
                                        <Text style={[styles.flatlistTExt, { paddingHorizontal: wp(1) }]}>{item.text}</Text>
                                    </View>
                                </TouchableOpacity>
                            )
                        }}
                    />
                </View> */}

          <View style={styles.switch2Container}>
            <Text style={styles.labelTExt}>Hot Selling Services</Text>

            {filteredServiceData?.length < 3 ? (
              <View></View>
            ) : (
              <TouchableOpacity
                onPress={() =>
                  navigation.navigate('ScheduledServices', {
                    myservicesdata: filteredServiceData,
                  })
                }
                activeOpacity={0.7}>
                <Text style={styles.seeText}>View all</Text>
              </TouchableOpacity>
            )}
          </View>
          {filteredServiceData?.length === 0 ? (
            <View style={{ marginTop: wp(2) }}>
              <Text
                style={{
                  fontSize: 14,
                  fontFamily: fonts.medium,
                  color: Colors.black,
                  textAlign: 'center',
                }}>
                No hot selling services available!
              </Text>
            </View>
          ) : (
            <View
              style={{
                marginLeft: wp(2),
                marginBottom: wp(2),
                marginTop: wp(2),
              }}>
              <FlatList
                data={filteredServiceData}
                keyExtractor={item => item.id.toString()}
                horizontal
                showsHorizontalScrollIndicator={false}
                renderItem={({ item, index }) => {
                  const isLastItem = index === filteredServiceData?.length - 1;
                  // const firstImage = item.images.length > 0 ? item.images[0].image : '';
                  return (
                    <TouchableOpacity
                      onPress={() =>
                        navigation.navigate('HairCare', { item })
                      }
                      activeOpacity={0.7}
                      style={[
                        styles.serviceFlatView,
                        {
                          elevation: 2,
                          marginBottom: wp(1),
                          right: index != 0 ? 0 : 0,
                          marginRight: isLastItem ? wp(4) : 0,
                        },
                      ]}>
                      <ImageBackground
                        source={{ uri: item?.images[0]?.image }}
                        resizeMode="cover"
                        borderTopLeftRadius={wp(3)}
                        borderTopRightRadius={wp(3)}
                        style={{ width: wp(75), height: wp(36) }}>
                        <View
                          style={{
                            width: wp(15),
                            flexDirection: 'row',
                            justifyContent: 'space-evenly',
                            alignItems: 'center',
                            height: wp(7),
                            backgroundColor: '#C6B6B6',
                            borderRadius: wp(2),
                            margin: wp(3),
                          }}>
                          <Entypo name="star" size={17} color={'#FFBD00'} />
                          <Text
                            style={{
                              fontSize: 14,
                              fontFamily: fonts.medium,
                              color: Colors.white,
                              marginLeft: wp(-2),
                            }}>
                            {item?.avgRating
                              ? Number(item?.avgRating).toFixed(1)
                              : 'N/A'}
                          </Text>
                        </View>
                      </ImageBackground>

                      <View
                        style={{
                          flexDirection: 'row',
                          justifyContent: 'space-around',
                          alignItems: 'center',
                          marginTop: wp(3),
                          marginHorizontal: wp(3),
                        }}>
                        <View style={{ width: wp(48) }}>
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
                            width: wp(15),
                            alignItems: 'center',
                            justifyContent: 'center',
                            height: wp(7),
                            backgroundColor: '#1DBA9B',
                            borderRadius: wp(2),
                          }}>
                          <Text
                            style={{
                              fontSize: 14,
                              fontFamily: fonts.medium,
                              color: Colors.white,
                            }}>
                            ₱{item?.price}
                          </Text>
                        </View>
                      </View>
                      <View style={{ marginHorizontal: wp(3), marginTop: wp(4) }}>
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
                          width: wp(70),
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
                          }}>
                          Created by:
                        </Text>
                        <Text
                          style={{
                            fontSize: 12,
                            fontFamily: fonts.medium,
                            color: '#1DBA9B',
                          }}>
                          {item?.seller?.type}
                        </Text>
                      </View>
                    </TouchableOpacity>
                  );
                }}
              />
            </View>
          )}

          {/* <View style={styles.switch2Container}>
            <Text style={styles.labelTExt}>Featured</Text>
            {myFeatureServices?.length < 3 ? (
              <View></View>
            ) : (
              <TouchableOpacity
                onPress={() =>
                  navigation.navigate('FeaturedServices', { myFeatureServices })
                }>
                <Text style={styles.seeText}>View all</Text>
              </TouchableOpacity>
            )}
          
          </View>
          {myFeatureServices?.length < 0 ? (
            <View style={{ marginTop: wp(2) }}>
              <Text
                style={{
                  fontSize: 14,
                  fontFamily: fonts.medium,
                  color: Colors.black,
                  textAlign: 'center',
                }}>
                No Featured Services Available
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
                data={myFeatureServices}
                keyExtractor={item => item.id.toString()}
                horizontal
                showsHorizontalScrollIndicator={false}
                renderItem={({ item, index }) => {
                  const isLastItem = index === myFeatureServices?.length - 1;
                  return (
                    <TouchableOpacity
                      onPress={() =>
                        navigation.navigate('FeaturedItemDetails', { item })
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
                        source={{ uri: item.images[0].image }}
                        resizeMode="cover"
                        style={{ width: wp(45), height: wp(27) }}
                        borderTopLeftRadius={wp(3)}
                        borderTopRightRadius={wp(3)}>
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
                              marginLeft: wp(-2),
                            }}>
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
                        <View style={{ width: wp(23.5) }}>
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
                            ${item?.price}
                          </Text>
                        </View>
                      </View>
                      <View style={{ marginHorizontal: wp(3), marginTop: wp(4) }}>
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
          )} */}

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
                  height: wp(45),
                  backgroundColor: Colors.white,
                  elevation: 2,
                  borderRadius: wp(4),
                  justifyContent: 'space-evenly',
                }}>
                <View style={{ marginTop: wp(3) }}>
                  <Text
                    style={{
                      fontSize: 16,
                      fontFamily: fonts.semibold,
                      color: Colors.black,
                      textAlign: 'center',
                    }}>
                    Post add page first
                  </Text>
                </View>

                <TouchableOpacity
                  onPress={() => {
                    navigation.navigate('AddRunner'), close1modal();
                  }}
                  activeOpacity={0.7}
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
                  <Text
                    style={{
                      fontSize: 16,
                      fontFamily: fonts.semibold,
                      color: Colors.white,
                      marginLeft: wp(3),
                    }}>
                    ADD POST
                  </Text>
                </TouchableOpacity>
              </View>
            </View>
          </Modal>
        </ScrollView>
      </Wrapper>
      <RBSheet
        ref={refRBSheet}
        height={320}
        draggable={true}
        // closeOnDragDown={true}
        openDuration={250}
        customStyles={{
          container: {
            // padding: 15,
            justifyContent:'center',
            alignItems:'center',
            paddingTop:wp(3),
            borderTopLeftRadius: 20,
            borderTopRightRadius: 20,

          },
        }}
      >
        <FlatList
          data={categoriedata}
          numColumns={3}

          showsHorizontalScrollIndicator={false}
          key={3}
          keyExtractor={(item) => item.id.toString()}
          renderItem={({ item, index }) => {
            const itemWidth = wp(100) / 3 - wp(3);

            // const isLastItem = index === categoriedata.length - 1;
            return (
              <TouchableOpacity
                activeOpacity={0.8}
                onPress={() => handleItemPress(item, index)}
                style={{
                  justifyContent: 'center',
                  alignItems: 'center',
                  // marginRight: isLastItem ? wp(3) : wp(3.8),
                  height: wp(32),
                  width:itemWidth,
                  marginBottom:wp(3)
                }}
              >
                <View style={styles.cateView}>
                  <Image
                    source={{ uri: item.icon }}
                    resizeMode="cover"
                    style={{
                      width: wp(22),
                      height: wp(22),
                      borderRadius: wp(2),
                    }}
                  />
                </View>
                <Text
                  numberOfLines={1}
                  style={[
                    styles.flatlistTExt,
                    {
                      fontSize: 11,
                      width: 100,
                      color: Colors.black,
                      marginTop: wp(1),
                    },
                  ]}
                >
                  {item.name}
                </Text>
              </TouchableOpacity>
            );
          }}
        />
      </RBSheet>
      <Loader visible={isloading} />
    </View>
  );
};

export default Home;

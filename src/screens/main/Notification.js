import {
  Image,
  StyleSheet,
  Text,
  View,
  TouchableOpacity,
  RefreshControl,
  Modal,
  ScrollView,
  ImageBackground,
  FlatList,
  ToastAndroid,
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
import PullToRefreshWrapper from '../../components/PullToRefreshWrapper';
import Loader from '../../components/Loader';
import {useSelector} from 'react-redux';
import {useIsFocused} from '@react-navigation/native';
import {AllGetAPI, PostAPiwithToken} from '../../components/ApiRoot';
import {useSafeAreaInsets} from 'react-native-safe-area-context';
import Toast from 'react-native-toast-message';

const Notification = ({navigation}) => {
  const user = useSelector(state => state.user.user);
  const isFocused = useIsFocused();

  const [isloading, setIsLoading] = useState(false);
  const [notifyData, setnotificationData] = useState([]);

  const [itemid, setitemid] = useState(null);
  const [selectedItem, setSelectedItem] = useState(null);
  const [refreshing, setRefreshing] = useState(false); // Add this state

  const [confirm2, setconfirm2] = useState(false);

  const close1modal = () => {
    setSelectedItem(null);
    setconfirm2(false);
  };
  const openModal = item => {
    setSelectedItem(item);
    setconfirm2(true);
  };

  const fetchNotificationData = () => {
    setIsLoading(true);

    AllGetAPI({url: 'viewAllNotification', Token: user?.api_token})
      .then(res => {
        console.log('response dataaaaaaaaa runner', res.data);
        setnotificationData(res.data);
        setIsLoading(false);
        setRefreshing(false);
      })
      .catch(err => {
        console.log('api error', err);
        setIsLoading(false);
      });
  };

  useEffect(() => {
    if (isFocused) {
      fetchNotificationData();
    }
  }, [isFocused]);

  const NotificationDelete = serviceId => {
    const formdata = new FormData();
    formdata.append('id', serviceId);
    const headers = {
      Authorization: `Bearer ${user?.api_token}`,
    };
    setIsLoading(true);

    PostAPiwithToken(
      {url: 'deleteNotification', Token: user.api_token},
      formdata,
    )
      .then(res => {
        if (res.status === 'success') {
          console.log('response', res);
          // Service deleted successfully
          setRefreshing(false);

          // ToastAndroid.show(res.message, ToastAndroid.SHORT);
          Toast.show({
            type: 'success',
            text1: 'Success',
            text2: res.message,
            topOffset: 80,
          });
          fetchNotificationData();
        } else {
          // Handle error
          console.log('Error deleting notification:', res.message);
        }
        setIsLoading(false);
      })
      .catch(err => {
        console.log('API error', err);
        setIsLoading(false);
      });
  };
  const ChangeStauts = id => {
    const formdata = new FormData();
    formdata.append('id', id);
    const headers = {
      Authorization: `Bearer ${user?.api_token}`,
    };
    setIsLoading(true);

    PostAPiwithToken(
      {url: 'changeStatusNotification', Token: user.api_token},
      formdata,
    )
      .then(res => {
        if (res.status === 'success') {
          console.log('response', res);
          setRefreshing(false);
        } else {
          // Handle error
          console.log('Error deleting service:', res.message);
        }
        setIsLoading(false);
      })
      .catch(err => {
        console.log('API error', err);
        setIsLoading(false);
      });
  };

  // const handleItemPress = (itemId) => {
  //     if (itemId === 1) {
  //         navigation.navigate('Manicure');
  //     }
  //     if (itemId === 2) {
  //         navigation.navigate('HairCare');
  //     }

  // };
  const onRefresh = () => {
    setRefreshing(true);
    fetchNotificationData();
  };
  const {top} = useSafeAreaInsets();
  return (
    <View style={[styles.mainContainer, {marginTop: top}]}>
      <Header head="Notifications" onPress={() => navigation.goBack()} />
      <ScrollView
        refreshControl={
          <RefreshControl refreshing={refreshing} onRefresh={onRefresh} />
        }>
        <View
          style={{
            marginBottom: wp(2),
            marginTop: wp(4),
            marginHorizontal: wp(4),
          }}>
          {notifyData.length === 0 ? (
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
              data={notifyData}
              keyExtractor={item => item.id.toString()}
              inverted
              renderItem={({item, index}) => {
                return (
                  <TouchableOpacity
                    onPress={() => {
                      item.type === 'job'
                        ? navigation.navigate('RunnerDetail', {item: item.job})
                        : item.type === 'booking'
                        ? navigation.navigate('NewBooking', {
                            item: item.booking,
                          })
                        : console.log('first', item),
                        ChangeStauts(item.id);
                    }}
                    style={[styles.SubCategoryView]}>
                    <View
                      style={{
                        flexDirection: 'row',
                        alignItems: 'center',
                        justifyContent: 'space-between',
                      }}>
                      <View style={{width: wp(16), marginLeft: wp(2)}}>
                        {item.type === 'booking' ? (
                          <Image
                            source={images.bookingIcon}
                            resizeMode="contain"
                            style={styles.SubimgStyle}
                          />
                        ) : item.type === 'job' ? (
                          <Image
                            source={images.jobsIcon}
                            resizeMode="contain"
                            style={styles.SubimgStyle}
                          />
                        ) : (
                          <Image
                            source={require('../../assets/notificationPic.png')}
                            resizeMode="contain"
                            style={styles.SubimgStyle}
                          />
                        )}
                      </View>
                      <View style={{width: wp(72), marginLeft: wp(2)}}>
                        <Text
                          style={{
                            fontSize: 15,
                            fontFamily: fonts.semibold,
                            color: Colors.black,
                          }}
                          numberOfLines={1}>
                          {item.title}
                        </Text>
                        <Text
                          style={{
                            fontSize: 12,
                            fontFamily: fonts.regular,
                            color: Colors.lightblack,
                            lineHeight: 17,
                          }}
                          numberOfLines={2}>
                          {item.message}
                        </Text>
                      </View>
                      <TouchableOpacity
                        onPress={() => {
                          openModal(item), setitemid(item.id);
                        }}
                        style={{
                          position: 'absolute',
                          right: wp(2),
                          top: wp(0),
                        }}>
                        <Entypo name="cross" size={20} color={'#666666'} />
                      </TouchableOpacity>
                      {item.status == 0 ? (
                        <View
                          style={{
                            position: 'absolute',
                            left: wp(2),
                            top: wp(0),
                            width: wp(3),
                            height: wp(3),
                            borderRadius: wp(2),
                            backgroundColor: 'red',
                          }}></View>
                      ) : null}
                    </View>
                  </TouchableOpacity>
                );
              }}
            />
          )}
        </View>
      </ScrollView>
      <Loader visible={isloading} />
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
                Are you sure you want to delete the Notification!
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
                  NotificationDelete(itemid);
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
    </View>
  );
};

export default Notification;

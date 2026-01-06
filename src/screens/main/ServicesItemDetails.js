import {
  Image,
  StyleSheet,
  Text,
  View,
  TouchableOpacity,
  Modal,
  TextInput,
  ScrollView,
  ImageBackground,
  FlatList,
} from 'react-native';
import React, {useState, useEffect} from 'react';
import {images, fonts, Colors, styles} from '../../constant/Style';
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
const ServicesItemDetails = ({navigation, route}) => {
  const {item} = route.params;
  console.log('first', item);

  const onRefresh = async () => {
    return new Promise(resolve => setTimeout(resolve, 2000));
  };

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

  const showDatePicker = () => {
    setDatePickerVisibility(true);
  };

  const hideDatePicker = () => {
    setDatePickerVisibility(false);
  };

  const handleConfirm = date => {
    setSelectedDate(moment(date).format('YYYY-MM-DD'));
    hideDatePicker();
  };

  const data2 = [
    {
      id: 1,
      image: require('../../assets/handcarePkg.png'),
      heading: 'Fragrant Hands',
      priceText: 'Package Price',
      price2: '$34',
      text: 'Le Lorem Ipsum est simplement du faux texte employé dans la...',
    },
    {
      id: 2,
      image: require('../../assets/haircarePkg.png'),
      heading: 'Hair Care',
      priceText: 'Package Price',
      price2: '$36',
      text: 'Le Lorem Ipsum est simplement du faux texte employé dans la...',
    },
    {
      id: 3,
      image: require('../../assets/productPkg.png'),
      heading: 'Branded Products',
      priceText: 'Package Price',
      price2: '$38',
      text: 'Le Lorem Ipsum est simplement du faux texte employé dans la...',
    },
    {
      id: 4,
      image: require('../../assets/hyginicPkg.png'),
      heading: 'Hygienic',
      priceText: 'Package Price',
      price2: '$40',
      text: 'Le Lorem Ipsum est simplement du faux texte employé dans la...',
    },
  ];
  const tvfixerdata = [
    {
      id: 1,
      imagef: require('../../assets/tvfixer.png'),
      texthead2: 'Fixing TV Wire',
      rating: '4.5',
      price2: '$150',
      textc: 'Created by:',
      textb: 'Company xyz',
      decsTv: 'Le Lorem Ipsum est simplement du faux texte employé dans la....',
    },
    {
      id: 2,
      imagef: require('../../assets/tvfixer.png'),
      texthead2: 'Fixing TV Wire',
      rating: '4.5',
      price2: '$150',
      textc: 'Created by:',
      textb: 'Freelancer',
      decsTv: 'Le Lorem Ipsum est simplement du faux texte employé dans la....',
    },
    {
      id: 3,
      imagef: require('../../assets/tvfixer.png'),
      texthead2: 'Fixing TV Wire',
      rating: '4.5',
      price2: '$150',
      textc: 'Created by:',
      textb: 'Company xyz',

      decsTv: 'Le Lorem Ipsum est simplement du faux texte employé dans la....',
    },
  ];
  useEffect(() => {
    if (confirm2) {
      const timer = setTimeout(() => {
        setconfirm2(false);
        navigation.navigate('ChatScreen');
      }, 4000);

      return () => clearTimeout(timer);
    }
  }, [confirm2]);
  return (
    <PullToRefreshWrapper onRefresh={onRefresh}>
      <View style={[styles.mainContainer]}>
        <ScrollView>
          <View>
            <ImageBackground
              source={images.paintgirl}
              resizeMode="cover"
              style={{width: wp(100), height: wp(68)}}>
              <TouchableOpacity
                onPress={() => navigation.goBack()}
                style={{
                  marginTop: wp(5),
                  marginLeft: wp(4),
                  width: wp(12),
                  height: wp(12),
                  borderRadius: wp(3),
                  backgroundColor: '#DBEBF1',
                  justifyContent: 'center',
                  alignItems: 'center',
                }}>
                <AntDesign name="left" size={20} color={'#2D3D54'} />
              </TouchableOpacity>
            </ImageBackground>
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
                {item.category}
              </Text>
            </View>
            <View>
              <Text style={[styles.headerText, {textAlign: 'left'}]}>
                {item.subcategory}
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
                {item.price}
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
                  }}>
                  {item.rating}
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
              {item.textb}
            </Text>
          </View>
          <View style={styles.switch2Container}>
            <Text style={styles.labelTExt}>Description</Text>
          </View>
          <View style={{marginHorizontal: wp(5)}}>
            <Text
              style={[
                styles.pargraphStyle,
                {textAlign: 'left', marginTop: wp(2), lineHeight: 21},
              ]}>
              {item.decs}
            </Text>
          </View>
          <View style={styles.switch2Container}>
            <Text style={styles.labelTExt}>Included Services</Text>
          </View>
          <View
            style={{
              marginBottom: wp(2),
              marginTop: wp(4),
              marginHorizontal: wp(4),
            }}>
            <FlatList
              data={data2}
              keyExtractor={item => item.id.toString()}
              renderItem={({item, index}) => {
                return (
                  <TouchableOpacity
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
                          source={item.image}
                          resizeMode="contain"
                          style={[
                            styles.SubimgStyle,
                            {width: wp(20), height: wp(12.5)},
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
                          {item.heading}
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
                          {item.text}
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
                            {item.priceText}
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
                            {item.price2}
                          </Text>
                        </View>
                      </View>
                    </View>
                  </TouchableOpacity>
                );
              }}
            />
          </View>

          <TouchableOpacity
            onPress={() => navigation.navigate('ChatScreen')}
            style={[styles.SubCategoryView, {alignSelf: 'center'}]}>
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
                source={images.userImg}
                resizeMode="contain"
                style={{width: wp(16), height: wp(16), borderRadius: wp(8)}}
              />
              <View style={{flexDirection: 'column', width: wp(50)}}>
                <View style={{flexDirection: 'row', alignItems: 'center'}}>
                  <Text
                    style={{
                      fontSize: 15,
                      fontFamily: fonts.medium,
                      color: Colors.black,
                    }}
                    numberOfLines={1}>
                    Owen Hunt
                  </Text>
                  <View style={{flexDirection: 'row', marginLeft: wp(2)}}>
                    <Entypo name="star" size={16} color={'#FFBD00'} />
                    <Text
                      style={{
                        fontSize: 14,
                        color: Colors.black,
                        marginLeft: wp(1),
                      }}>
                      4.5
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
                  Le Lorem Ipsum est simplement du faux texte employé dans
                  lae......
                </Text>
              </View>
              <View
                style={{
                  width: wp(10),
                  height: wp(10),
                  justifyContent: 'center',
                  alignItems: 'center',
                  backgroundColor: Colors.buttoncolor,
                  borderRadius: wp(3),
                }}>
                <Image
                  source={images.messageIcon}
                  style={{width: wp(6), height: wp(6)}}
                />
              </View>
            </View>
          </TouchableOpacity>
          <View style={styles.switch2Container}>
            <Text style={styles.labelTExt}>Related Services</Text>
            <TouchableOpacity>
              <Text style={styles.seeText}>View all</Text>
            </TouchableOpacity>
          </View>
          <View
            style={{marginLeft: wp(2), marginBottom: wp(3), marginTop: wp(2)}}>
            <FlatList
              data={tvfixerdata}
              keyExtractor={item => item.id.toString()}
              horizontal
              showsHorizontalScrollIndicator={false}
              renderItem={({item, index}) => {
                const isLastItem = index === tvfixerdata.length - 1;
                return (
                  <TouchableOpacity
                    onPress={() => handleItemPressTVServices(item.id)}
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
                      source={item.imagef}
                      resizeMode="stretch"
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
                          {item.rating}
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
                          {item.texthead2}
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
                          {item.price2}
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
                        {item.decsTv}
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
                        {item.textc}
                      </Text>
                      <Text
                        style={{
                          fontSize: 12,
                          fontFamily: fonts.medium,
                          color: '#1DBA9B',
                        }}
                        numberOfLines={1}>
                        {item.textb}
                      </Text>
                    </View>
                  </TouchableOpacity>
                );
              }}
            />
          </View>
          <View style={{marginVertical: wp(7)}}>
            <MainButton
              title="Add Service Now"
              onPress={() => setconfirm(true)}
            />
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
                <ScrollView>
                  <TouchableOpacity
                    onPress={() => {
                      setPropertyType(!propertytype);
                    }}
                    activeOpacity={0.9}
                    style={[styles.modalinputs]}>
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
                        data={prop}
                        nestedScrollEnabled
                        numColumns={3}
                        renderItem={({item}) => {
                          return (
                            <TouchableOpacity
                              onPress={() => {
                                setpropdata(item);
                                setPropertyType(false);
                              }}
                              style={{
                                width: wp(22),
                                borderRadius: wp(2),
                                marginBottom: wp(4),
                                backgroundColor: '#F6F7F9',
                                borderWidth: 0.4,
                                borderColor: Colors.buttoncolor,
                                justifyContent: 'center',
                                alignItems: 'center',
                                marginRight: wp(4),
                                paddingVertical: wp(2.5),
                              }}>
                              <Text style={{fontSize: 10, color: Colors.black}}>
                                {item}
                              </Text>
                            </TouchableOpacity>
                          );
                        }}
                      />
                    </View>
                  ) : null}
                  <TouchableOpacity
                    onPress={() => {
                      showDatePicker();
                    }}
                    style={[styles.modalinputs, {marginTop: wp(3)}]}>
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
                      style={{width: wp(6), height: wp(6)}}
                    />
                  </TouchableOpacity>
                  <View
                    overflow="hidden"
                    style={[
                      styles.modalinputs,
                      {marginTop: wp(3), height: wp(38), marginBottom: wp(5)},
                    ]}>
                    <TextInput
                      placeholder="Write a note"
                      placeholderTextColor={Colors.black}
                      multiline={true}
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
                    onPress={() => {
                      setconfirm(false), setconfirm2(true);
                    }}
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
                <View style={{marginTop: wp(45)}}>
                  <Image
                    source={images.tickImage}
                    resizeMode="contain"
                    style={{width: wp(28), height: wp(28), alignSelf: 'center'}}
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
        </ScrollView>
      </View>
    </PullToRefreshWrapper>
  );
};

export default ServicesItemDetails;

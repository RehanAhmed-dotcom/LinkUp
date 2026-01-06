import {
  Image,
  StyleSheet,
  Text,
  View,
  TouchableOpacity,
  BackHandler,
  Modal,
  ScrollView,
  ImageBackground,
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
import MainButton from '../../components/MainButton';
import AntDesign from 'react-native-vector-icons/AntDesign';
import CheckBox from '@react-native-community/checkbox';
import {useSafeAreaInsets} from 'react-native-safe-area-context';
const AddCard = ({navigation}) => {
  const [expandedCardId, setExpandedCardId] = useState(null);
  const [showDelete, setShowDelete] = useState(false);
  const [selectedCards, setSelectedCards] = useState([]);
  const [confirm2, setconfirm2] = useState(false);

  const close1modal = () => {
    setconfirm2(false);
  };
  const data = [
    {
      id: 1,
      image: require('../../assets/masterpic.png'),
      heading: 'Master Card',
      number: 'XXXX  XXXX  XXXX  5678',
      expiry: '01/22',
      cvv: '908',
    },
    {
      id: 2,
      image: require('../../assets/masterpic.png'),
      heading: 'Master Card',
      number: 'XXXX  XXXX  XXXX  5678',
      expiry: '01/22',
      cvv: '908',
    },
    {
      id: 3,
      image: require('../../assets/masterpic.png'),
      heading: 'Master Card',
      number: 'XXXX  XXXX  XXXX  5678',
      expiry: '01/22',
      cvv: '908',
    },
    {
      id: 4,
      image: require('../../assets/masterpic.png'),
      heading: 'Master Card',
      number: 'XXXX  XXXX  XXXX  5678',
      expiry: '01/22',
      cvv: '908',
    },
  ];
  const handleDeletePress = () => {
    setShowDelete(!showDelete);
    if (showDelete) {
      // Perform deletion logic here with selectedCards
      console.log('Selected cards for deletion:', selectedCards);
      // For example, filter out the selected cards from the data array
      const newData = data.filter(item => !selectedCards.includes(item.id));
      console.log('Remaining cards:', newData);
      setSelectedCards([]);
    }
  };

  const handleCardSelection = id => {
    if (selectedCards.includes(id)) {
      setSelectedCards(selectedCards.filter(cardId => cardId !== id));
    } else {
      setSelectedCards([...selectedCards, id]);
    }
  };
  const {top} = useSafeAreaInsets();
  return (
    <View style={[styles.mainContainer, {marginTop: top}]}>
      <View
        style={{
          width: wp(100),
          justifyContent: 'space-between',
          flexDirection: 'row',
          alignItems: 'center',
          height: wp(20),
          // marginHorizontal: wp(5),
          paddingHorizontal: wp(5),
          // paddingTop: wp(2),
          backgroundColor: Colors.white,
          borderBottomLeftRadius: wp(8),
          borderBottomRightRadius: wp(8),
          elevation: 2,
        }}>
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <AntDesign name="left" size={20} color={'#2D3D54'} />
        </TouchableOpacity>
        <Text style={styles.headerText}>Payment</Text>
        {/* <TouchableOpacity activeOpacity={0.7} onPress={() => navigation.navigate('Notification')}>
                        <Image source={images.notificationIcon} resizeMode='contain' style={{ width: wp(6), width: wp(6) }} />
                    </TouchableOpacity> */}
        {showDelete ? (
          <TouchableOpacity
            disabled={selectedCards.length !== 0 ? false : true}
            onPress={() => setconfirm2(true)}>
            <Feather name="trash-2" size={20} color={'#2D3D54'} />
          </TouchableOpacity>
        ) : (
          <TouchableOpacity onPress={handleDeletePress}>
            <MaterialCommunityIcons
              name="checkbox-multiple-outline"
              size={20}
              color={'#2D3D54'}
            />
          </TouchableOpacity>
        )}
      </View>
      <ScrollView>
        <View
          style={{
            marginBottom: wp(2),
            marginTop: wp(4),
            marginHorizontal: wp(4),
          }}>
          <FlatList
            data={data}
            keyExtractor={item => item.id.toString()}
            renderItem={({item}) => {
              const isExpanded = item.id === expandedCardId;
              const isSelected = selectedCards.includes(item.id);
              return (
                <View style={styles.MastercardView}>
                  <View
                    style={{
                      flexDirection: 'row',
                      justifyContent: 'space-between',
                      marginHorizontal: wp(2),
                      alignItems: 'center',
                      marginVertical: wp(4),
                    }}>
                    <View style={{flexDirection: 'row', alignItems: 'center'}}>
                      {showDelete ? (
                        <CheckBox
                          value={isSelected}
                          onValueChange={() => handleCardSelection(item.id)}
                          tintColors={{true: 'green', false: 'grey'}}
                        />
                      ) : null}
                      <Image
                        source={item.image}
                        resizeMode="contain"
                        style={{width: wp(15), height: wp(15)}}
                      />
                      <View style={{marginLeft: wp(3)}}>
                        <Text
                          style={{
                            fontSize: 15,
                            fontFamily: fonts.medium,
                            color: Colors.black,
                          }}
                          numberOfLines={1}>
                          {item.heading}
                        </Text>
                        {isExpanded && (
                          <View>
                            <Text
                              style={{
                                fontSize: 12,
                                fontFamily: fonts.regular,
                                color: Colors.lightblack,
                                lineHeight: 19,
                              }}
                              numberOfLines={1}>
                              {item.number}
                            </Text>
                            <View style={{flexDirection: 'row'}}>
                              <Text
                                style={{
                                  fontSize: 12,
                                  fontFamily: fonts.regular,
                                  color: Colors.black,
                                  lineHeight: 19,
                                }}>
                                Expiry : {item.expiry}
                              </Text>
                              <Text
                                style={{
                                  fontSize: 12,
                                  fontFamily: fonts.regular,
                                  color: Colors.black,
                                  lineHeight: 19,
                                }}>
                                CVV : {item.cvv}
                              </Text>
                            </View>
                          </View>
                        )}
                      </View>
                    </View>

                    <TouchableOpacity
                      onPress={() => {
                        setExpandedCardId(isExpanded ? null : item.id);
                      }}>
                      <MaterialCommunityIcons
                        name={
                          isExpanded
                            ? 'arrow-up-drop-circle-outline'
                            : 'arrow-down-drop-circle-outline'
                        }
                        color={Colors.buttoncolor}
                        size={20}
                      />
                    </TouchableOpacity>
                  </View>
                </View>
              );
            }}
          />
        </View>
        <View style={{marginTop: wp(30), marginBottom: wp(5)}}>
          <MainButton
            title="ADD CARD"
            onPress={() => navigation.navigate('MyCard_P')}
          />
        </View>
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
                  Are you sure you want to delete the Card!
                </Text>
              </View>
              <View
                style={{
                  flexDirection: 'row',
                  justifyContent: 'space-around',
                  alignItems: 'center',
                }}>
                <TouchableOpacity
                  onPress={() => close1modal()}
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
      </ScrollView>
      {/* <Text style={{ fontSize: 12, fontFamily: fonts.regular, color: Colors.lightblack, lineHeight: 19 }} numberOfLines={1}>{item.number}</Text> */}
      {/* <View style={{ flexDirection: 'row' }}>
                                                    <Text style={{ fontSize: 12, fontFamily: fonts.regular, color: Colors.black, lineHeight: 19 }}>Expiry : {item.expiry}</Text>
                                                    <Text style={{ fontSize: 12, fontFamily: fonts.regular, color: Colors.black, lineHeight: 19 }}>CVV : {item.cvv}</Text>

                                                </View> */}
    </View>
  );
};

export default AddCard;

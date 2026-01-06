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
} from 'react-native';
import React from 'react';
import Header from '../../components/Header';
import {images, fonts, Colors, styles} from '../../constant/Style';
import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from 'react-native-responsive-screen';
import Feather from 'react-native-vector-icons/Feather';
import Entypo from 'react-native-vector-icons/Entypo';
import {SwiperFlatList} from 'react-native-swiper-flatlist';
import PullToRefreshWrapper from '../../components/PullToRefreshWrapper';

const Promotions = ({navigation, route}) => {
  const {promotionsdata} = route.params;

  const onRefresh = async () => {
    return new Promise(resolve => setTimeout(resolve, 2000));
  };

  const bannerData = [
    {
      id: '1',
      image: images.bannerpic1,
    },
    {
      id: '2',
      image: images.bannerpic2,
    },
    {
      id: '3',
      image: images.bannerpic1,
    },
    {
      id: '4',
      image: images.bannerpic2,
    },
  ];
  const handleItemPress = item => {
    navigation.navigate('DiscountItemDetail', {item});
  };
  return (
    <PullToRefreshWrapper onRefresh={onRefresh}>
      <View style={[styles.mainContainer]}>
        <Header head="Promotions" onPress={() => navigation.goBack()} />
        <ScrollView>
          <View style={{marginBottom: wp(2), marginTop: wp(8)}}>
            <FlatList
              data={promotionsdata}
              keyExtractor={item => item.id.toString()}
              renderItem={({item, index}) => {
                const isLastItem = index === promotionsdata.length - 1;
                return (
                  <TouchableOpacity
                    key={index}
                    onPress={() => handleItemPress(item)}
                    style={{
                      alignSelf: 'center',
                      marginBottom: isLastItem ? wp(4) : wp(3),
                    }}>
                    <ImageBackground
                      source={images.proBackground}
                      resizeMode="cover"
                      borderRadius={wp(3)}
                      style={{
                        width: wp(90),
                        height: wp(50),
                        flexDirection: 'row',
                        justifyContent: 'space-between',
                        alignItems: 'center',
                        paddingHorizontal: wp(3),
                      }}>
                      <View style={{width: wp(45)}}>
                        <View style={{}}>
                          <Text
                            style={{
                              fontSize: 10,
                              fontFamily: fonts.medium,
                              color: Colors.white,
                            }}>
                            Best Service
                          </Text>
                        </View>
                        <View style={{marginTop: wp(5)}}>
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
                            on {item.service.sub_cat.name}{' '}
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
                            $
                            {parseInt(item.service.price) -
                              parseInt(item.discountPrice)}{' '}
                          </Text>
                          <Text
                            style={{
                              fontSize: 10,
                              fontFamily: fonts.medium,
                              color: Colors.white,
                              textDecorationLine: 'line-through',
                            }}>
                            $ {item.service.price}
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
                          source={{uri: item.service.images[0].image}}
                          resizeMode="contain"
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
        </ScrollView>
      </View>
    </PullToRefreshWrapper>
  );
};

export default Promotions;

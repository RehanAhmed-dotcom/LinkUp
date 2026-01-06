import {
  Image,
  StyleSheet,
  Text,
  View,
  TouchableOpacity,
  BackHandler,
  TextInput,
  ScrollView,
  ImageBackground,
  FlatList,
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
import AntDesign from 'react-native-vector-icons/AntDesign';
import PullToRefreshWrapper from '../../components/PullToRefreshWrapper';
import {useIsFocused} from '@react-navigation/native';
import {AllGetAPI} from '../../components/ApiRoot';
import Loader from '../../components/Loader';
import {useSelector} from 'react-redux';
import {useSafeAreaInsets} from 'react-native-safe-area-context';

const FeaturedServices = ({navigation}) => {
  const onRefresh = async () => {
    return new Promise(resolve => setTimeout(resolve, 2000));
  };
  const [isloading, setIsLoading] = useState(false);
  const user = useSelector(state => state.user.user);

  const isFocused = useIsFocused();
  const [myFeatureServices, setFeatureServices] = useState([]);
  console.log('my featured data', myFeatureServices);

  const fetchFeaturedData = () => {
    setIsLoading(true);

    AllGetAPI({url: 'customerHome', Token: user?.api_token})
      .then(res => {
        setFeatureServices(res.featured);
        // console.log('response dataaaaaaaaa home', JSON.stringify(res));
        setIsLoading(false);
      })
      .catch(err => {
        console.log('api error', err);
        setIsLoading(false);
      });
  };
  useEffect(() => {
    if (isFocused) {
      fetchFeaturedData();
    }
  }, [isFocused]);
  const {top} = useSafeAreaInsets();
  return (
    <PullToRefreshWrapper onRefresh={onRefresh}>
      <View style={[styles.mainContainer, {marginTop: top}]}>
        <Header head="Featured Services" onPress={() => navigation.goBack()} />
        <ScrollView>
          <View
            style={{marginLeft: wp(2), marginBottom: wp(2), marginTop: wp(4)}}>
            <FlatList
              data={myFeatureServices}
              keyExtractor={item => item.id.toString()}
              renderItem={({item, index}) => {
                const isLastItem = index === myFeatureServices.length - 1;
                return (
                  <TouchableOpacity
                    activeOpacity={0.7}
                    onPress={() =>
                      navigation.navigate('FeaturedItemDetails', {item})
                    }
                    style={[
                      styles.serviceFlatView,
                      {
                        elevation: 2,
                        borderRadius: wp(3),
                        width: wp(90),
                        height: wp(80),
                        marginBottom: wp(3),
                        right: index != 0 ? 0 : 0,
                        marginRight: isLastItem ? wp(4) : 0,
                      },
                    ]}>
                    <ImageBackground
                      source={{uri: item.images[0].image}}
                      resizeMode="cover"
                      style={{width: wp(90), height: wp(43)}}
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
                          }}>
                          {item.avgRating}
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
                      <View style={{width: wp(68)}}>
                        <Text
                          style={{
                            fontSize: 14,
                            fontFamily: fonts.semibold,
                            color: Colors.black,
                          }}>
                          {item.sub_cat.name}
                        </Text>
                      </View>
                      <View
                        style={{
                          width: wp(15),
                          alignItems: 'center',
                          justifyContent: 'center',
                          height: wp(7),
                          backgroundColor: Colors.buttoncolor,
                          borderRadius: wp(2),
                        }}>
                        <Text
                          style={{
                            fontSize: 14,
                            fontFamily: fonts.medium,
                            color: Colors.white,
                          }}>
                          ${item.price}
                        </Text>
                      </View>
                    </View>
                    <View style={{marginHorizontal: wp(3), marginTop: wp(2)}}>
                      <Text
                        style={{
                          fontSize: 12,
                          fontFamily: fonts.medium,
                          color: Colors.lightblack,
                          lineHeight: 17,
                        }}
                        numberOfLines={2}>
                        {item.description}
                      </Text>
                    </View>
                    <View
                      style={{
                        width: wp(85),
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
                        {item.seller.type}
                      </Text>
                    </View>
                  </TouchableOpacity>
                );
              }}
            />
          </View>
        </ScrollView>
        <Loader visible={isloading} />
      </View>
    </PullToRefreshWrapper>
  );
};

export default FeaturedServices;

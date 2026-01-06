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
  ToastAndroid,
} from 'react-native';
import React, {useEffect, useState} from 'react';
import {images, fonts, Colors, styles} from '../../constant/Style';
import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from 'react-native-responsive-screen';
import Feather from 'react-native-vector-icons/Feather';
import Entypo from 'react-native-vector-icons/Entypo';
import Header from '../../components/Header';
import PullToRefreshWrapper from '../../components/PullToRefreshWrapper';
import {PostAPiwithToken} from '../../components/ApiRoot';
import {useIsFocused} from '@react-navigation/native';
import {useSelector} from 'react-redux';
import Loader from '../../components/Loader';
import {useSafeAreaInsets} from 'react-native-safe-area-context';

const SubCategory = ({navigation, route}) => {
  const onRefresh = async () => {
    return new Promise(resolve => setTimeout(resolve, 2000));
  };
  const user = useSelector(state => state.user.user);
  const [isloading, setIsLoading] = useState(false);

  const {Id} = route.params;
  console.log('ideeeeeeeee', Id);

  const isFocused = useIsFocused();

  const [mydata, setMyData] = useState([]);
  console.log('mydata', JSON.stringify(mydata));

  const handleItemPress = itemId => {
    if (itemId === 1) {
      navigation.navigate('Manicure');
    }
    if (itemId === 2) {
      navigation.navigate('HairCare');
    }
  };

  const servicePassApi = () => {
    const formdata = new FormData();
    const token = user.api_token;
    formdata.append('subCat_id', Id);
    setIsLoading(true);
    PostAPiwithToken({url: 'getServices', Token: token}, formdata)
      .then(res => {
        console.log('ressss of--------------------get services', res);
        setIsLoading(false);
        if (res.status === 'success') {
          console.log('Response:', JSON.stringify(res));
          setMyData(res.data);
        } else {
          console.log('API response status not success:', res);
        }
      })
      .catch(err => {
        setIsLoading(false);
        console.log('API error:', err);
      });
  };

  useEffect(() => {
    if (isFocused) {
      servicePassApi();
    }
  }, [isFocused]);
  const {top} = useSafeAreaInsets();
  return (
    <View style={[styles.mainContainer, {paddingTop: top}]}>
      <Header head="Services" onPress={() => navigation.goBack()} />
      <PullToRefreshWrapper onRefresh={onRefresh}>
        <ScrollView>
          <View
            style={{
              marginBottom: wp(2),
              marginTop: wp(4),
              marginHorizontal: wp(4),
            }}>
            {mydata?.length === 0 ? (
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
                data={mydata}
                keyExtractor={item => item.id.toString()}
                renderItem={({item, index}) => {
                  console.log('0-------------------------', item);
                  return (
                    <TouchableOpacity
                      onPress={() => navigation.navigate('HairCare', {item})}
                      activeOpacity={0.7}
                      style={styles.SubCategoryView}>
                      <View
                        style={{
                          flexDirection: 'row',
                          alignItems: 'center',
                          justifyContent: 'space-between',
                        }}>
                        <View style={{width: wp(16), marginLeft: wp(2)}}>
                          <Image
                            source={{uri: item.images[0].image}}
                            resizeMode="cover"
                            style={styles.SubimgStyle}
                          />
                        </View>
                        <View style={{width: wp(52), marginLeft: wp(2)}}>
                          <Text
                            style={{
                              fontSize: 14,
                              fontFamily: fonts.semibold,
                              color: Colors.black,
                            }}
                            numberOfLines={1}>
                            {item?.name}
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
                            {item.description}
                          </Text>
                        </View>
                        <View
                          style={{
                            flexDirection: 'column',
                            alignItems: 'center',
                            justifyContent: 'space-evenly',
                            width: wp(20),
                            height: wp(22),
                          }}>
                          <View
                            style={{
                              width: wp(15),
                              flexDirection: 'row',
                              justifyContent: 'space-evenly',
                              alignItems: 'center',
                              alignSelf: 'center',
                              borderRadius: wp(1),
                              margin: wp(2),
                            }}>
                            <Entypo name="star" size={18} color={'#FFBD00'} />
                            <Text
                              style={{
                                fontSize: 14,
                                color: Colors.black,
                                marginLeft: wp(-1),
                              }}>
                              {Number(item.avgRating).toFixed(1)}
                            </Text>
                          </View>
                          <Text
                            style={{
                              fontSize: 15,
                              fontFamily: fonts.semibold,
                              color: Colors.buttoncolor,
                              textAlign: 'center',
                              marginLeft: wp(1),
                            }}>
                            ₱{item.price}
                          </Text>
                        </View>
                      </View>
                    </TouchableOpacity>
                  );
                }}
              />
            )}
          </View>
          <Loader visible={isloading} />
        </ScrollView>
      </PullToRefreshWrapper>
    </View>
  );
};

export default SubCategory;

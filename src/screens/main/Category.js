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
import React from 'react';
import {images, fonts, Colors, styles} from '../../constant/Style';
import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from 'react-native-responsive-screen';
import Feather from 'react-native-vector-icons/Feather';
import Entypo from 'react-native-vector-icons/Entypo';
import Header from '../../components/Header';

const Category = ({navigation}) => {
  const data = [
    {
      id: 1,
      image: require('../../assets/plumberIcon.png'),
      text: 'Plumber',
    },
    {
      id: 2,
      image: require('../../assets/homeIcon.png'),
      text: 'Smart Home',
    },
    {
      id: 3,
      image: require('../../assets/guardIcon.png'),
      text: 'Security',
    },
    {
      id: 4,
      image: require('../../assets/salonIcon.png'),
      text: 'Beauty Salon',
    },
    {
      id: 5,
      image: require('../../assets/paintingIcon.png'),
      text: 'Painting',
    },
    {
      id: 6,
      image: require('../../assets/carpenterIcon.png'),
      text: 'Carpenter',
    },
  ];
  const handleItemPress = itemId => {
    navigation.navigate('SubCategory');
  };
  return (
    <View style={[styles.mainContainer]}>
      <ScrollView>
        <Header head="Category" onPress={() => navigation.goBack()} />
        {/* <View style={{ borderWidth: 0.4, borderColor: '#DBDBDB', width: wp(90), alignSelf: 'center' }}>
                </View> */}
        <View
          style={{
            flexDirection: 'row',
            alignItems: 'center',
            justifyContent: 'space-around',
            marginTop: wp(4),
            marginHorizontal: wp(5),
          }}>
          <View
            style={[
              styles.inputViewStyle,
              {width: wp(75), height: wp(13), elevation: 1},
            ]}>
            <Feather name="search" size={22} color={Colors.lightgrey} />
            <TextInput
              placeholder="Search here....."
              placeholderTextColor={Colors.lightgrey}
              style={[styles.inputStyle, {width: wp(60)}]}
            />
          </View>
          <TouchableOpacity
            onPress={() => navigation.navigate('Notification')}
            style={styles.filterView}
            activeOpacity={0.7}>
            <Image
              source={images.notificationIcon}
              resizeMode="contain"
              style={{width: wp(7), height: wp(7)}}
            />
          </TouchableOpacity>
        </View>
        <View
          style={{
            marginBottom: wp(2),
            marginTop: wp(4),
            marginHorizontal: wp(4),
          }}>
          <FlatList
            data={data}
            keyExtractor={item => item.id.toString()}
            numColumns={2}
            renderItem={({item, index}) => {
              return (
                <TouchableOpacity
                  onPress={() => handleItemPress(item.id)}
                  activeOpacity={0.7}
                  style={[
                    styles.flatlistCtgView,
                    {marginRight: wp(3), elevation: 2, marginBottom: wp(4)},
                  ]}>
                  <View style={styles.imgTopCtgView}>
                    <Image
                      source={item.image}
                      resizeMode="contain"
                      style={{width: wp(17), height: wp(17)}}
                    />
                  </View>
                  <View>
                    <Text style={styles.flatlistCtgTExt}>{item.text}</Text>
                  </View>
                </TouchableOpacity>
              );
            }}
          />
        </View>
      </ScrollView>
    </View>
  );
};

export default Category;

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
import React, {useState} from 'react';
import {images, fonts, Colors, styles} from '../../constant/Style';
import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from 'react-native-responsive-screen';
import Feather from 'react-native-vector-icons/Feather';
import Entypo from 'react-native-vector-icons/Entypo';
import Header from '../../components/Header';
import PullToRefreshWrapper from '../../components/PullToRefreshWrapper';
import {useSafeAreaInsets} from 'react-native-safe-area-context';

const SubCatScreen = ({route, navigation}) => {
  const onRefresh = async () => {
    // Simulate a network request or any async operation
    return new Promise(resolve => setTimeout(resolve, 2000));
  };
  const {subCategories} = route.params;
  console.log('sub cateeeeee', subCategories);
  const [numColumns, setNumColumns] = useState(2);
  // console.log('catsub', categoryName)

  const {top} = useSafeAreaInsets();
  return (
    <PullToRefreshWrapper onRefresh={onRefresh}>
      <View style={[styles.mainContainer, {marginTop: top}]}>
        <Header head="Sub Categories" onPress={() => navigation.goBack()} />
        <ScrollView>
          <View
            style={{
              flex: 1,
              marginTop: wp(5),
              marginBottom: wp(5),
              marginLeft: wp(5),
            }}>
            <FlatList
              data={subCategories?.sub_cat}
              numColumns={numColumns}
              key={numColumns}
              showsHorizontalScrollIndicator={false}
              keyExtractor={item => item.id.toString()}
              renderItem={({item, index}) => {
                const isLastItem = index === subCategories?.sub_cat?.length - 1;
                return (
                  <TouchableOpacity
                    activeOpacity={0.8}
                    onPress={() =>
                      navigation.navigate('SubCategory', {Id: item.id})
                    }
                    style={{
                      justifyContent: 'center',
                      alignItems: 'center',
                      right: index != 0 ? 0 : 0,
                      marginRight: isLastItem ? wp(5) : wp(10),
                      height: wp(47),
                      marginBottom:wp(3)

                    }}>
                    <View
                      style={{
                        width: wp(40),
                        height: wp(40),
                        borderRadius: wp(3),
                        elevation: 1,
                      backgroundColor: '#DBEBF1',
                      justifyContent:'center',
                      alignItems:'center',

                      }}>
                      <Image
                        source={{uri: item.icon}}
                        resizeMode="cover"
                        style={{
                          width: wp(35),
                          height: wp(35),
                          borderRadius: wp(3),
                        }}
                      />
                    </View>
                    <Text
                      style={[
                        styles.flatlistTExt,
                        {fontSize: 14, color: Colors.black, marginTop: wp(1)},
                      ]}>
                      {item.name}
                    </Text>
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

export default SubCatScreen;

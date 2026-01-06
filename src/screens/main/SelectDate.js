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
import {images, fonts, Colors, styles} from '../../constant/Style';
import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from 'react-native-responsive-screen';
import Feather from 'react-native-vector-icons/Feather';
import Entypo from 'react-native-vector-icons/Entypo';
import Header from '../../components/Header';
import CalendarPicker from 'react-native-calendar-picker';
import {colors} from 'react-native-swiper-flatlist/src/themes';
import MainButton from '../../components/MainButton';

const SelectDate = ({navigation}) => {
  const [selectedDate, setSelectedDate] = useState(new Date());

  const formatDate = date => {
    if (date instanceof Date && !isNaN(date)) {
      return date.toDateString(); // Format the date as per your requirement
    }
    return ''; // Return empty string if date is not valid
  };
  useEffect(() => {
    const currentDate = new Date();
    setSelectedDate(currentDate);
  }, []);

  const isToday = date => {
    const today = new Date();
    return (
      date.getDate() === today.getDate() &&
      date.getMonth() === today.getMonth() &&
      date.getFullYear() === today.getFullYear()
    );
  };
  const customDayStyles = date => {
    if (isToday(date)) {
      return {
        textStyle: styles.todayTextStyle, // Style for today's date text
        containerStyle: styles.todayContainerStyle, // Style for today's date container
      };
    }
    return {}; // Return empty object for other dates
  };

  return (
    <View style={[styles.mainContainer]}>
      <ScrollView>
        <Header head="Select Date" onPress={() => navigation.goBack()} />
        {/* <View style={{ borderWidth: 0.4, borderColor: '#DBDBDB', width: wp(90), alignSelf: 'center' }}>
                </View> */}
        <View
          style={{
            width: wp(90),
            height: wp(17),
            flexDirection: 'row',
            alignItems: 'center',
            justifyContent: 'space-between',
            paddingHorizontal: wp(5),
            backgroundColor: Colors.buttoncolor,
            alignSelf: 'center',
            marginTop: wp(5),
          }}>
          <View>
            <Text
              style={{
                fontSize: 14,
                fontFamily: fonts.medium,
                color: Colors.white,
              }}>
              Select date
            </Text>
            <Text
              style={{
                fontSize: 16,
                fontFamily: fonts.semibold,
                color: Colors.white,
              }}>
              {formatDate(selectedDate)}
            </Text>
          </View>
          <View>
            <Image
              source={images.calendarpic}
              resizeMode="contain"
              style={{width: wp(9), height: wp(9)}}
            />
          </View>
        </View>
        <View
          style={{
            flex: 1,
            backgroundColor: Colors.white,
            elevation: 2,
            marginBottom: wp(2),
            borderRadius: wp(3),
            marginTop: wp(3),
            width: wp(90),
            height: wp(75),
            alignSelf: 'center',
          }}>
          <CalendarPicker
            weekdays={['S', 'M', 'T', 'W', 'T', 'F', 'S']}
            // allowRangeSelection={true}
            nextTitle=">"
            previousTitle="<"
            width={wp(90)}
            height={wp(120)}
            monthTitleStyle={{fontSize: 16}}
            yearTitleStyle={{fontSize: 16}}
            textStyle={{
              fontFamily: fonts.semibold,
              color: '#000000',
              fontSize: 14,
            }}
            selectedDayColor={Colors.buttoncolor}
            selectedDayTextColor={Colors.white}
            customDatesStyles={customDayStyles}
            onDateChange={date => {
              setSelectedDate(date);
            }}
          />
        </View>
        <View style={{marginTop: wp(45), marginBottom: wp(5)}}>
          <MainButton
            title="OK"
            onPress={() => navigation.navigate('AddCard')}
          />
        </View>
      </ScrollView>
    </View>
  );
};

export default SelectDate;

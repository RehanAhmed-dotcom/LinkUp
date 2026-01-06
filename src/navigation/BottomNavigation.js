import {
  Image,
  StyleSheet,
  Text,
  View,
  TouchableOpacity,
  Animated,
  SafeAreaView,
  ScrollView,
} from 'react-native';
import React, {useEffect, useRef, useState} from 'react';
import {images, fonts, Colors, styles} from '../constant/Style';
import {createBottomTabNavigator} from '@react-navigation/bottom-tabs';
import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from 'react-native-responsive-screen';
import AntDesign from 'react-native-vector-icons/AntDesign';
import FontAwesome6 from 'react-native-vector-icons/FontAwesome6';
import Home from '../screens/main/Home';
import Bookings from '../screens/main/Bookings';
import Profile from '../screens/main/Profile';

const Tab = createBottomTabNavigator();
const BottomNavigation = () => {
  return (
    <SafeAreaView style={{flex: 1, backgroundColor: Colors.background}}>
      <Tab.Navigator
        initialRouteName="Home"
        tabBarPosition="bottom"
        screenOptions={{
          headerShown: false,
          tabBarStyle: {
            height: wp(18),
            borderTopLeftRadius: wp(8),
            borderTopRightRadius: wp(8),
            backgroundColor: Colors.white,
            // marginBottom: wp(1),
            // position: 'absolute',
            // marginTop: wp(3),
            elevation: 8,
            shadowColor: '#000000',
            shadowOffset: {width: 0, height: -3},
            shadowOpacity: 0.1,
            shadowRadius: 3,
          },
        }}
        tabBarOptions={{
          activeTintColor: '#1DBA9B',
          inactiveTintColor: '#D8D8D8',
          style: {
            backgroundColor: '#F6F7F9',
            elevation: 2,
            width: wp(100),
            marginTop: wp(3),
          },

          tabStyle: {
            justifyContent: 'center',
            alignItems: 'center',
            paddingVertical: wp(2.5),
          },
          labelStyle: {
            fontSize: 10,
            fontFamily: fonts.semibold,
            marginTop: wp(1),
          },
          iconStyle: {
            width: wp(6),
            height: wp(6),
            justifyContent: 'center',
            alignItems: 'center',
          },
        }}>
        <Tab.Screen
          name="Home"
          component={Home}
          options={{
            tabBarShowLabel: false,
            tabBarIcon: ({focused}) => (
              <View
                style={{
                  alignItems: 'center',
                  //   backgroundColor: 'red',
                  marginTop: 15,
                }}>
                <Image
                  source={images.homebIcon}
                  resizeMode="contain"
                  style={[
                    styles.bottomImg,
                    {tintColor: focused ? '#1DBA9B' : '#D8D8D8'},
                  ]}
                />
                <Text
                  style={{
                    color: focused ? Colors.green : 'grey',
                    width: '100%',
                    fontFamily: fonts.semibold,
                  }}>
                  Home
                </Text>
              </View>
            ),
          }}
       
        />

        <Tab.Screen
          name="Bookings"
          component={Bookings}
          options={{
            tabBarShowLabel: false,
            tabBarIcon: ({focused}) => (
              <View
                style={{
                  alignItems: 'center',
                  //   backgroundColor: 'red',
                  marginTop: 15,
                }}>
                <Image
                  source={images.bookingIcon}
                  resizeMode="contain"
                  style={[
                    styles.bottomImg,
                    {tintColor: focused ? '#1DBA9B' : '#D8D8D8'},
                  ]}
                />
                <Text
                  style={{
                    color: focused ? Colors.green : 'grey',
                    width: '100%',
                    fontFamily: fonts.semibold,
                  }}>
                  Bookings
                </Text>
              </View>
            ),
          }}
          //   options={{
          //     tabBarIcon: ({focused}) => (
          //       <Image
          //         source={images.bookingIcon}
          //         resizeMode="contain"
          //         style={[
          //           styles.bottomImg,
          //           {tintColor: focused ? '#1DBA9B' : '#D8D8D8'},
          //         ]}
          //       />
          //     ),
          //   }}
        />
        <Tab.Screen
          name="Profile"
          component={Profile}
          options={{
            tabBarShowLabel: false,
            tabBarIcon: ({focused}) => (
              <View
                style={{
                  alignItems: 'center',
                  //   backgroundColor: 'red',
                  marginTop: 15,
                }}>
                <Image
                  source={images.ProfileIcon}
                  resizeMode="contain"
                  style={[
                    styles.bottomImg,
                    {tintColor: focused ? '#1DBA9B' : '#D8D8D8'},
                  ]}
                />
                <Text
                  style={{
                    color: focused ? Colors.green : 'grey',
                    width: '100%',
                    fontFamily: fonts.semibold,
                  }}>
                  Profile
                </Text>
              </View>
            ),
          }}
          //   options={{
          //     tabBarIcon: ({focused}) => (
          //       <Image
          //         source={images.ProfileIcon}
          //         resizeMode="contain"
          //         style={[
          //           styles.bottomImg,
          //           {tintColor: focused ? '#1DBA9B' : '#D8D8D8'},
          //         ]}
          //       />
          //     ),
          //   }}
        />
        {/* <Tab.Screen
                    name="Settings"
                    component={Settings}
                    options={{
                        tabBarIcon: ({ focused }) => (
                            <Image
                                source={images.settingIcon}
                                resizeMode="contain"
                                style={[styles.bottomImg, { tintColor: focused ? '#1DBA9B' : '#D8D8D8', }]}
                            />
                        ),
                    }}
                /> */}
      </Tab.Navigator>
    </SafeAreaView>
  );
};

export default BottomNavigation;

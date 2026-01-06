import React, { useCallback, useEffect, useState } from 'react';
import {
    Image,
    StyleSheet,
    Text,
    View,
    TouchableOpacity,
    TextInput,
    Modal,
    FlatList,
    TouchableWithoutFeedback,
    Platform,
    KeyboardAvoidingView,
    Keyboard,
    ScrollView
} from 'react-native';

import database from '@react-native-firebase/database';
import { useSelector } from 'react-redux';
import { images, fonts, Colors, styles } from '../../constant/Style';
import {
    widthPercentageToDP as wp,
    heightPercentageToDP as hp,
} from 'react-native-responsive-screen';
import moment from 'moment';
import Header from '../../components/Header';
import { useSafeAreaInsets } from 'react-native-safe-area-context';


const Chat = ({ navigation }) => {
    const user = useSelector(state => state.user.user)


    const [List, setList] = useState([]);
    console.log('user data', List)

    useEffect(() => {
        _usersList();
    }, []);


    const _usersList = useCallback(async () => {
        try {
            database()
                .ref('users/' + user?.email.replace(/[^a-zA-Z0-9 ]/g, ''))
                .on('value', dataSnapshot => {
                    let users = [];
                    dataSnapshot.forEach(child => {
                        const userData = child.val();
                        console.log('Fetched user data:', userData); // Log full userData

                        // Check if image is defined and where it is being accessed from
                        users.push({
                            ...userData,
                            imageUrl: userData?.user?.image // Access the image URL from the user object
                        });
                    });
                    console.log('Processed users:', users); // Log processed user array

                    // Sort the users based on timestamp in descending order
                    users.sort((a, b) => b.timestamp - a.timestamp);
                    setList(users);
                });
        } catch (error) {
            console.error('Error fetching user list:', error);
        }
    }, [user.email]);




    // const _allUsers = async () => {
    //   AllGetAPI({ url: 'getuser', Token: user?.api_token })
    //     .then(res => {
    //       console.log('response of all messanger user', res);
    //       setAllusers(res); // Make sure res is an array
    //     })
    //     .catch(err => {
    //       console.log('error in users', err);
    //     });
    // };



    const renderItem = ({ item, index }) => {
        //   const user = Array.isArray(allusers) ? allusers.find((userObj) => userObj.id === item.user.id) : null;

        return (
            <>
                <TouchableOpacity
                    onPress={() => navigation.navigate('ChatScreen', { item2: item })}
                    style={[
                        {
                            width: wp(90),
                            height: wp(20),
                            alignItems: 'center',
                            flexDirection: 'row',
                            justifyContent: 'space-between',
                            alignSelf: 'center',
                            borderBottomWidth: 1,
                            borderBottomColor: Colors.grey
                        },
                    ]}>
                    <View style={{ flexDirection: 'row', alignItems: 'center' }}>
                        <View>
                            <Image
                                resizeMode='contain' style={{ width: wp(12), height: wp(12), borderRadius: wp(6) }}
                                source={item?.user?.image ? { uri: item?.user?.image } : images.avatar2}
                            />
                        </View>

                        <View style={{ marginLeft: wp(2), marginTop: wp(2), }}>
                            <Text style={styles.flattoptext}>{item?.user?.username}</Text>
                            <>
                                <Text style={[styles.chatdic, { marginRight: wp(3) }]} numberOfLines={1}>
                                    {item?.latestMessage}
                                </Text>
                            </>
                        </View>
                    </View>
                    <View style={{}}>
                        <Text style={styles.chatdic} >
                            {moment(item?.timestamp).format('hh:mm: A')}
                        </Text>
                        {item.counter > 0 ? (
                            <>
                                {/* style={userstyle.countrview} */}
                                <View style={{ width: wp(5), height: wp(5), borderRadius: wp(3), backgroundColor: Colors.buttoncolor, justifyContent: 'center', alignItems: 'center', alignSelf: 'flex-end' }}>
                                    <Text style={{ color: '#263238', fontSize: 12, fontFamily: fonts.regular }}>
                                        {item?.counter}
                                    </Text>
                                </View>
                            </>
                        ) : null}
                    </View>
                </TouchableOpacity>
            </>
        );
    };
    const { top } = useSafeAreaInsets();

    return (
        <View style={[styles.mainContainer, { marginTop: top }]}>
            <Header head="Chat" onPress={() => navigation.goBack()} />
            <ScrollView showsVerticalScrollIndicator={false}>

                <View style={{ flex: 1, marginLeft: wp(2), marginBottom: wp(3), marginTop: wp(5) }}>

                    <FlatList
                        data={List}
                        showsVerticalScrollIndicator={false}
                        renderItem={renderItem}
                        ListEmptyComponent={() => {
                            return (
                                <View style={{ marginTop: wp(65) }}>
                                    <View style={{ paddingVertical: wp(2), marginHorizontal: wp(3), alignSelf: "center" }}>
                                        {/* <Image
                                        resizeMode='contain' style={{ width: wp(12), height: wp(12), borderRadius: wp(6) }}
                                        source={images.avatar}
                                     /> */}
                                        <Text style={{ fontSize: 20, fontFamily: fonts.semibold, color: Colors.black }}>No Chat Yet</Text>
                                    </View>
                                </View>
                            )
                        }}
                    />

                    {/* <FlatList
              data={alluser.users}
              keyExtractor={(item) => item.id.toString()}
              showsVerticalScrollIndicator={false}
              renderItem={({ item, index }) => {
                const lastseentime = new Date(item.last_seen).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
                return (
                  <TouchableOpacity onPress={() => handleItemPress(item.id)} style={styles.chatContainer}>
                    <View style={{ flexDirection: 'row', alignItems: 'center' }}>
                      <Image source={{ uri: item.image }} resizeMode='contain' style={{ width: wp(12), height: wp(12), borderRadius: wp(6) }} />
                      <View style={{ marginLeft: wp(2), marginTop: wp(2) }}>
                        <Text style={styles.flattoptext}>{item.username}</Text>
                        <Text style={styles.chatdic}>{item.address}</Text>
                      </View>
                    </View>
                    <Text style={[styles.chatdic, { fontSize: 10 }]}>{lastseentime}</Text>
                  </TouchableOpacity>
                )
              }} /> */}
                </View>
            </ScrollView>
        </View>
    );
};



export default Chat;

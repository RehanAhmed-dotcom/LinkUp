import { Image, StyleSheet, Text, View, TouchableOpacity, TextInput, ScrollView, ImageBackground, FlatList, Alert } from 'react-native'
import React, { useState } from 'react'
import Header from '../../components/Header'
import { images, fonts, Colors, styles } from '../../constant/Style'
import { widthPercentageToDP as wp, heightPercentageToDP as hp } from 'react-native-responsive-screen';
import Feather from 'react-native-vector-icons/Feather'
import MaterialIcons from 'react-native-vector-icons/MaterialIcons'
import { RadioButton } from 'react-native-paper';
import MainButton from '../../components/MainButton';
import { PostAPiwithToken } from '../../components/ApiRoot';
import { useSelector } from 'react-redux';
import Loader from '../../components/Loader';
import moment from 'moment';
import Toast from 'react-native-toast-message';
const AddRunner = ({ navigation }) => {

    const user = useSelector(state => state.user.user);

    const [isloading, setIsLoading] = useState(false)
    const [title, setTitle] = useState('')
    const [postdescription, setPostDescription] = useState('')
    const [postPrice, setPostPrice] = useState('')

    const [pickup, setPickup] = useState('')
    const [dropoff, setDropoff] = useState('')



    const servicesData = [
        { id: 1, name: 'Normal' },
        { id: 2, name: 'Urgent' },

    ];
    const [selectedServiceId, setSelectedServiceId] = useState(1);



    const AddPostApi = () => {
        const formdata = new FormData();
        const token = user.api_token;

        const now = moment();
        if (!title || !postdescription || !postPrice) {
            Toast.show({
                type: 'error',  
                text1: 'Error',
                text2: 'Please fill all required fields.',  // Set the main message
            });
            // Alert.alert('All fields are required.');
            return;
        }
        const date = now.format('YYYY-MM-DD');
        const time = now.format('HH:mm:ss');
        formdata.append('title', title);
        formdata.append('description', postdescription);
        formdata.append('fee', postPrice);
        formdata.append('pick_up', pickup);
        formdata.append('drop_off', dropoff);

        formdata.append('date', date);
        formdata.append('time', time);


        setIsLoading(true);
        PostAPiwithToken({ url: 'addJob', Token: token }, formdata)
            .then(res => {
                if (res.status === 'success') {
                    setIsLoading(false);
                    navigation.navigate('Runner')
                    console.log('Response:', res);
                } else {
                    console.log('API response status not success:', res.data);
                    setIsLoading(false);

                }
            })
            .catch(err => {
                setIsLoading(false);
                console.log('API error:', err);
            });
    };

    return (
        <View style={[styles.mainContainer]}>
            <Header head='Add Post' onPress={() => navigation.goBack()} />
            <ScrollView>


                <View style={[styles.inputView, { marginTop: wp(6) }]}>
                    <Text style={styles.labelStyle}>Title/Name</Text>
                    <View style={[styles.inputViewStyle, { paddingLeft: wp(0), marginBottom: wp(1) }]}>

                        <TextInput placeholder='Enter Title/Name'
                            placeholderTextColor={Colors.lightgrey}
                            keyboardType='default'
                            onChangeText={(text) => setTitle(text)}
                            value={title}
                            style={[styles.inputStyle, { width: wp(88), paddingLeft: wp(3) }]}

                        />

                    </View>

                </View>
                <View style={[styles.inputView, {}]}>
                    <Text style={styles.labelStyle}>Descrition</Text>
                    <View style={{ width: wp(90), height: wp(35), borderRadius: wp(3), elevation: 2, backgroundColor: 'white', alignSelf: 'center', }}>
                        <TextInput
                            style={{ paddingHorizontal: wp(3), height: wp(32), color: Colors.black, fontFamily: fonts.regular, fontSize: 14, verticalAlign: 'top', paddingVertical: wp(2), marginVertical: wp(2), paddingTop: wp(-3) }}
                            multiline
                            placeholder="Write here..."
                            onChangeText={(text) => setPostDescription(text)}
                            value={postdescription}
                            placeholderTextColor={Colors.lightblack}

                        />
                    </View>
                </View>
                <View style={[styles.inputView, {}]}>
                    <Text style={styles.labelStyle}>Fee</Text>
                    <View style={[styles.inputViewStyle, { paddingLeft: wp(0), marginBottom: wp(1) }]}>
                        <TextInput placeholder='Enter ₱'
                            placeholderTextColor={Colors.lightgrey}
                            keyboardType='number-pad'
                            style={[styles.inputStyle, { width: wp(88), paddingLeft: wp(3) }]}
                            onChangeText={(text) => setPostPrice(text)}
                            value={postPrice}
                        />

                    </View>

                </View>
                <View style={[styles.inputView, { marginTop: wp(3) }]}>
                    <Text style={styles.labelStyle}>Pickup Location</Text>
                    <View style={[styles.inputViewStyle, { paddingLeft: wp(0), marginBottom: wp(1) }]}>

                        <TextInput placeholder='Pickup location (Optional)'
                            placeholderTextColor={Colors.lightgrey}
                            keyboardType='default'
                            onChangeText={(text) => setPickup(text)}
                            value={pickup}
                            style={[styles.inputStyle, { width: wp(88), paddingLeft: wp(3) }]}

                        />

                    </View>

                </View>
                <View style={[styles.inputView, { marginTop: wp(3) }]}>
                    <Text style={styles.labelStyle}>Drop off Location</Text>
                    <View style={[styles.inputViewStyle, { paddingLeft: wp(0), marginBottom: wp(1) }]}>

                        <TextInput placeholder='Drop off location (Optional)'
                            placeholderTextColor={Colors.lightgrey}
                            keyboardType='default'
                            onChangeText={(text) => setDropoff(text)}
                            value={dropoff}
                            style={[styles.inputStyle, { width: wp(88), paddingLeft: wp(3) }]}

                        />

                    </View>

                </View>


                {/* <View style={{ flexDirection: 'row', justifyContent: 'space-between', width: wp(90), alignSelf: 'center', marginVertical: wp(3) }}>
                    {servicesData.map(service => (
                        <TouchableOpacity key={service.id} onPress={() => setSelectedServiceId(service.id)} style={{ flexDirection: 'row', alignItems: 'center' }}>
                            <MaterialIcons
                                color={Colors.buttoncolor}
                                name={selectedServiceId === service.id ? 'radio-button-checked' : 'radio-button-unchecked'}
                                size={20}
                            />
                            <Text style={{ marginLeft: wp(2), fontSize: 16, color: Colors.black }}>{service.name}</Text>
                        </TouchableOpacity>
                    ))}
                </View> */}
                <View style={{ marginTop: wp(15), marginBottom: wp(5) }}>
                    <MainButton title='POST' onPress={() => AddPostApi()} />
                </View>

                <Loader visible={isloading} />

            </ScrollView>
        </View>
    )
}

export default AddRunner
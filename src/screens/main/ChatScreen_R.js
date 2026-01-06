import React, { useState, useRef } from 'react';
import { Image, StyleSheet, Text, View, TouchableOpacity, TextInput, ScrollView, Modal, Switch } from 'react-native';
import { images, fonts, Colors, styles } from '../../constant/Style';
import { widthPercentageToDP as wp, heightPercentageToDP as hp } from 'react-native-responsive-screen';
import AntDesign from 'react-native-vector-icons/AntDesign';
import MaterialIcons from 'react-native-vector-icons/MaterialIcons';
import ImagePicker from 'react-native-image-crop-picker';
const ChatScreen_R = ({ navigation }) => {
    const [confirm2, setconfirm2] = useState(false);
    const [message, setMessage] = useState('');
    const [image, setImage] = useState(null);
    const [messages, setMessages] = useState([
        { text: "Hi! May I ask about your services neighborhood?", time: "02:22", sender: "user" },
        { text: "Sure, man! You can check it from the description section of the services.", time: "02:24", sender: "other" },
        { text: "I see, thanks for informing!", time: "02:28", sender: "user" },
        { text: "Thanks for contacting me!", time: "02:30", sender: "other" }
    ]);

    const scrollViewRef = useRef();

    const openmodal = () => {
        setconfirm2(true);
    }

    const close1modal = () => {
        setconfirm2(false);
    }

    const handleTextChange = (text) => {
        setMessage(text);
    };

    const uploadFromGallery = () => {
        ImagePicker.openPicker({
            multiple: false,
            cropping: true,
            mediaType: 'photo',
        })
            .then(image => {
                setImage(image);
            })
            .catch(err => console.log(err));
    };

    const uploadFromCamera = () => {
        ImagePicker.openCamera({
            // cropping: true,
            mediaType: 'photo',
        })
            .then(image => {
                setImage(image);
            })
            .catch(err => console.log(err));
    };

    const sendMessage = () => {
        if (message.trim() || image) {
            const newMessage = {
                text: message,
                time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
                sender: "user",
                image: image ? { uri: image.path } : null
            };
            setMessages([...messages, newMessage]);
            setMessage('');
            setImage(null);
            setTimeout(() => {
                scrollViewRef.current.scrollToEnd({ animated: true });
            }, 100);
        }
    };
    return (
        <View style={[styles.mainContainer, { paddingHorizontal: wp(4) }]}>
            <View style={{
                width: wp(100),
                flexDirection: 'row',
                alignItems: 'center',
                alignSelf: 'center',
                height: wp(20),
                paddingHorizontal: wp(5),
                backgroundColor: Colors.white,
                borderBottomLeftRadius: wp(8),
                borderBottomRightRadius: wp(8),
                elevation: 2
            }}>
                <TouchableOpacity onPress={() => navigation.goBack()} style={{}}>
                    <AntDesign name='left' size={22} color="#1A1E25" />
                </TouchableOpacity>
                <Image source={images.userImg} resizeMode='contain' style={{ width: wp(10), height: wp(10), borderRadius: wp(6), marginLeft: wp(5) }} />
                <Text style={[styles.topText, { fontSize: 16, fontFamily: fonts.bold, marginLeft: wp(2) }]}>Shephard</Text>
            </View>
            <ScrollView
                ref={scrollViewRef}
                showsVerticalScrollIndicator={false}
                style={{ marginBottom: wp(20) }}
                contentContainerStyle={{}}
            >
                {messages.map((msg, index) => (
                    <View key={index} style={{ marginTop: wp(4), flexDirection: 'row', justifyContent: msg.sender === 'user' ? 'flex-start' : 'flex-end' }}>
                        {msg.sender === 'user' && (
                            <View style={{ width: wp(15), backgroundColor: Colors.background, justifyContent: 'flex-end', alignItems: 'flex-end', marginRight: wp(2) }}>
                                <Text style={styles.chattime}>{msg.time}</Text>
                            </View>
                        )}
                        <View style={msg.sender === 'user' ? styles.chatView : [styles.chatView, { backgroundColor: Colors.white, borderBottomRightRadius: wp(3), borderBottomLeftRadius: wp(0), elevation: 1, marginBottom: wp(1), marginLeft: wp(1) }]}>
                            {msg.image && <Image source={msg.image} style={{ width: wp(50), height: wp(50), marginBottom: wp(2) }} />}
                            <Text style={[styles.chatmessages, { color: msg.sender === 'user' ? Colors.white : '#1A1E25' }]}>{msg.text}</Text>
                        </View>
                        {msg.sender !== 'user' && (
                            <View style={{ width: wp(15), backgroundColor: Colors.background, justifyContent: 'flex-end', alignItems: 'baseline', marginLeft: wp(2) }}>
                                <Text style={styles.chattime}>{msg.time}</Text>
                            </View>
                        )}
                    </View>
                ))}
            </ScrollView>
            <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-around', position: 'absolute', bottom: wp(5), alignSelf: 'center', width: wp(100), paddingHorizontal: wp(4) }}>
                <TouchableOpacity style={{}} onPress={() => openmodal()}>
                    <AntDesign name="pluscircleo" size={25} color={Colors.lightgrey} />
                </TouchableOpacity>
                <View style={[styles.inputViewStyle, { flex: 1, height: wp(13), marginLeft: wp(3) }]}>
                    {image && <Image source={{ uri: image.path }} style={{ width: wp(10), height: wp(10), marginRight: wp(2) }} />}
                    <TextInput
                        placeholder='Type something...'
                        placeholderTextColor={Colors.lightgrey}
                        value={message}
                        onChangeText={handleTextChange}
                        style={[styles.inputStyle, { flex: 1, paddingLeft: wp(3) }]}
                    />
                    <TouchableOpacity onPress={sendMessage} style={{ marginRight: wp(3) }}>
                        <MaterialIcons name="send" size={25} color={message || image ? Colors.buttoncolor : Colors.lightgrey} style={{ paddingLeft: wp(1) }} />
                    </TouchableOpacity>
                </View>
            </View>
            <Modal
                transparent={true}
                visible={confirm2}
                onRequestClose={close1modal}
                animationType="none">
                <View style={{ width: wp(20), position: 'absolute', bottom: wp(16), left: wp(4), height: wp(18), justifyContent: 'center', alignItems: 'center', backgroundColor: Colors.white, elevation: 2, borderRadius: wp(3) }}>
                    <TouchableOpacity style={{ borderBottomWidth: 1, borderBottomColor: Colors.grey, paddingBottom: wp(1) }} onPress={() => { uploadFromCamera(); close1modal(); }}>
                        <Text style={{ fontSize: 14, fontFamily: fonts.medium, color: Colors.black }}>Camera</Text>
                    </TouchableOpacity>
                    <TouchableOpacity onPress={() => { uploadFromGallery(); close1modal(); }}>
                        <Text style={{ fontSize: 14, fontFamily: fonts.medium, color: Colors.black }}>Gallery</Text>
                    </TouchableOpacity>
                </View>
            </Modal>
        </View>
    )
}

export default ChatScreen_R
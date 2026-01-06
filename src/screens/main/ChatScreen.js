import React, { useState, useRef, useEffect } from 'react';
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
} from 'react-native';
import { images, fonts, Colors, styles } from '../../constant/Style';
import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from 'react-native-responsive-screen';
import AntDesign from 'react-native-vector-icons/AntDesign';
import MaterialIcons from 'react-native-vector-icons/MaterialIcons';
import ImagePicker from 'react-native-image-crop-picker';
import { useSelector } from 'react-redux';
import database from '@react-native-firebase/database';
import moment from 'moment';
import { recieverMsg, senderMsg } from '../../components/ChatComponent';
// import storage from '@react-native-firebase/storage';
import Loader from '../../components/Loader';
import { PostAPiwithToken } from '../../components/ApiRoot';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
const ChatScreen = ({ navigation, route }) => {
  const item = route.params.item;
  const item2 = route.params.item2;
  console.log('itemeeeeee22222',item2)

  const user = useSelector(state => state.user.user);
  const dataToUse = item;
  
  console.log('iteme2222',item)

  const [messages, setMessages] = useState([]);
  const [message, setMessage] = useState('');
  const [confirm2, setconfirm2] = useState(false);
  const [image, setImage] = useState(null);
  console.log('image', image);
  const [stickyDate, setStickyDate] = useState('');
  const [itemLayouts, setItemLayouts] = useState([]);
  const [isloading, setIsLoading] = useState(false);
  const [isImageModalVisible, setImageModalVisible] = useState(false);
  const [selectedImage, setSelectedImage] = useState(null);

  const scrollViewRef = useRef();
  const flatListRef = useRef();

  useEffect(() => {
    _getMeesages();
    _updateChatCount();
  }, []);

  const handleScroll = event => {
    const offsetY = event.nativeEvent.contentOffset.y;
    const index = itemLayouts.findIndex(
      layout => offsetY <= layout.y + layout.height,
    );
    if (index >= 0 && index < messages.length) {
      const formattedDate = formatDate(messages[index].date);
      setStickyDate(formattedDate);
    }
  };

  const handleItemLayout = index => event => {
    const layout = event.nativeEvent.layout;
    setItemLayouts(prevLayouts => {
      const updatedLayouts = [...prevLayouts];
      updatedLayouts[index] = layout;
      return updatedLayouts;
    });
  };
  const [keyboardHeight, setKeyboardHeight] = useState(0);
  const { top } = useSafeAreaInsets();
  useEffect(() => {
    function onKeyboardDidShow(e: KeyboardEvent) {
      // Remove type here if not using TypeScript
      setKeyboardHeight(e.endCoordinates.height);
    }

    function onKeyboardDidHide() {
      setKeyboardHeight(0);
    }

    const showSubscription = Keyboard.addListener(
      'keyboardDidShow',
      onKeyboardDidShow,
    );
    const hideSubscription = Keyboard.addListener(
      'keyboardDidHide',
      onKeyboardDidHide,
    );
    return () => {
      showSubscription.remove();
      hideSubscription.remove();
    };
  }, []);
  console.log('height', keyboardHeight);
  const [isKeyboardVisible, setKeyboardVisible] = useState(false);

  useEffect(() => {
    const keyboardDidShowListener = Keyboard.addListener(
      'keyboardDidShow',
      () => {
        setKeyboardVisible(true); // or some other action
      },
    );
    const keyboardDidHideListener = Keyboard.addListener(
      'keyboardDidHide',
      () => {
        setKeyboardVisible(false); // or some other action
      },
    );

    return () => {
      keyboardDidHideListener.remove();
      keyboardDidShowListener.remove();
    };
  }, []);
  const Wrapper = Platform.OS === 'ios' ? KeyboardAvoidingView : View;
  const formatDate = date => {
    const today = moment().startOf('day');
    const yesterday = moment().subtract(1, 'days').startOf('day');
    const providedDate = moment(date);

    if (providedDate.isSame(today, 'day')) {
      return 'Today';
    } else if (providedDate.isSame(yesterday, 'day')) {
      return 'Yesterday';
    } else {
      return moment(date).format('MMM D, YYYY');
    }
  };

  const guestData = {
    username: dataToUse?.fullname || item2?.user?.username,
    email: dataToUse?.email || item2?.user?.email,
    image: dataToUse?.image || item2?.user?.image,
    id: dataToUse?.id || item2?.user?.id,
  };

  const userData2 = {
    username: user?.fullname,
    email: user?.email,
    image: user?.image,
    id: user?.id,
  };

  const _chatUsers = async () => {
    try {
      database()
        .ref('users/' + user.email.replace(/[^a-zA-Z0-9 ]/g, ''))
        .child(guestData.email.replace(/[^a-zA-Z0-9 ]/g, ''))
        .set({
          latestMessage: message,
          timestamp: database.ServerValue.TIMESTAMP,
          counter: 0,
          user: guestData,
        });

      database()
        .ref('users/' + guestData.email.replace(/[^a-zA-Z0-9 ]/g, ''))
        .child(user.email.replace(/[^a-zA-Z0-9 ]/g, ''))
        .once('value', snapshot => {
          const counts = snapshot?.val()?.counter;
          database()
            .ref('users/' + guestData.email.replace(/[^a-zA-Z0-9 ]/g, ''))
            .child(user.email.replace(/[^a-zA-Z0-9 ]/g, ''))
            .set({
              latestMessage: message,
              timestamp: database.ServerValue.TIMESTAMP,
              counter: counts ? counts + 1 : 1,
              user: userData2,
            });
        });
    } catch (error) {
      console.log('error in crate chat', error);
    }
  };

  const _updateChatCount = async () => {
    try {
      database()
        .ref('users/' + user.email.replace(/[^a-zA-Z0-9 ]/g, ''))
        .child(guestData.email.replace(/[^a-zA-Z0-9 ]/g, ''))
        .once('value', snapshot => {
          if (snapshot.val() != null) {
            database()
              .ref('users/' + user.email.replace(/[^a-zA-Z0-9 ]/g, ''))
              .child(guestData.email.replace(/[^a-zA-Z0-9 ]/g, ''))
              .update({
                counter: 0,
              });
          }
        });
    } catch (error) { }
  };

  const _getMeesages = async () => {
    try {
      database()
        .ref('messeges')
        .child(user.email.replace(/[^a-zA-Z0-9 ]/g, ''))
        .child(guestData.email.replace(/[^a-zA-Z0-9 ]/g, ''))
        .on('value', dataSnapshot => {
          let msgs = [];
          dataSnapshot.forEach(child => {
            msgs.push({
              sendBy: child.val().messege.sender,
              receivedBy: child.val().messege.reciever,
              msg: child.val().messege.msg,
              date: child.val().messege.date,
              image: child.val().messege.image || null,
            });
            return undefined;
          });
          setMessages(msgs.reverse());
        });
    } catch (error) { }
  };

  const uploadFromGallery = () => {
    ImagePicker.openPicker({
      multiple: false,
      cropping: true,
      mediaType: 'photo',
      compressImageQuality: 1,
    })
      .then(image => {
        const formData = new FormData();
        formData.append('file', {
          uri: image.path,
          type: 'image/jpeg',
          name: `image${new Date()}.jpg`,
        });
        PostAPiwithToken(
          { url: 'upload_Image', Token: user.api_token },
          formData,
        ).then(res => {
          console.log('res of image', res);
          setImage(res);
        });
        // setImage(image);
      })
      .catch(err => console.log(err));
  };

  const uploadFromCamera = () => {
    ImagePicker.openCamera({
      mediaType: 'photo',
      compressImageQuality: 1,
    })
      .then(image => {
        setImage(image);
      })
      .catch(err => console.log(err));
  };

  const openmodal = () => {
    setconfirm2(true);
  };

  const close1modal = () => {
    setconfirm2(false);
  };

  // const uploadImageToStorage = async imagePath => {
  //   const fileName = imagePath.substring(imagePath.lastIndexOf('/') + 1);
  //   const reference = storage().ref(fileName);
  //   await reference.putFile(imagePath);
  //   return await reference.getDownloadURL();
  // };
  const handleImagePress = imageUri => {
    setSelectedImage(imageUri);
    setImageModalVisible(true);
  };
  const ChatList = ({ item, index }) => {
    return (
      <>
        {item.receivedBy === user.email.replace(/[^a-zA-Z0-9 ]/g, '') && (
          <View
            style={[
              styles.chatView,
              {
                alignSelf: 'flex-start',
                backgroundColor: Colors.white,
                borderBottomRightRadius: wp(3),
                borderBottomLeftRadius: wp(0),
                elevation: 1,
                marginBottom: wp(1),
                marginLeft: wp(1),
              },
            ]}>
            {item.image && (
              <TouchableOpacity onPress={() => handleImagePress(item.image)}>
                <Image
                  source={{ uri: item.image }}
                  resizeMode="cover"
                  style={{ width: wp(50), height: wp(50) }}
                />
              </TouchableOpacity>
            )}
            <Text
              style={[
                styles.chatmessages,
                {
                  color: '#1A1E25',
                  // marginTop: wp(2),
                  textAlign: 'left',
                  alignSelf: 'flex-start',
                },
              ]}>
              {item.msg}
            </Text>

            <Text
              style={{ color: 'lightgrey', fontSize: 8, alignSelf: 'flex-end' }}>
              {' '}
              {moment(item.date).format('hh:mm A')}
            </Text>
          </View>
        )}
        {item.sendBy === user.email.replace(/[^a-zA-Z0-9 ]/g, '') && (
          <View
            style={[
              styles.chatView,
              { alignSelf: 'flex-end', marginRight: wp(3) },
            ]}>
            {item.image && (
              <TouchableOpacity onPress={() => handleImagePress(item.image)}>
                <Image
                  source={{ uri: item.image }}
                  resizeMode="cover"
                  style={{ width: wp(50), height: wp(50) }}
                />
              </TouchableOpacity>
            )}
            <Text
              style={[
                styles.chatmessages,
                {
                  color: Colors.white,
                  // marginTop: wp(2),
                  textAlign: 'left',
                  alignSelf: 'flex-start',
                },
              ]}>
              {item.msg}
            </Text>
            <Text
              style={{
                color: 'white',
                fontSize: 8,
                alignSelf: 'flex-end',
                fontFamily: fonts.regular,
                marginTop: 3,
              }}>
              {moment(item.date).format('hh:mm A')}
            </Text>
          </View>
        )}
      </>
    );
  };

  const Send_notifi = async (message, image) => {
    const data = new FormData();
    data.append('id', item?.id);
    data.append('title', `${user?.fullname} messaged you`);
    data.append('message', image ? `${user?.fullname} sent an image` : message);
    data.append('type', 'message');

    PostAPiwithToken(
      {
        url: 'getFCM',
        Token: user.api_token,
      },
      data,
    )
      .then(res => {
        // console.log('response update-fcm', res);
      })
      .catch(error => {
        // crashlytics().recordError(error);
        console.log('Error FCMToke()()()', error);
      });
  };
  const handleSend = async () => {
    setIsLoading(true);
    try {
      if (message || image) {
        let imageUrl = null;
        if (image) {
          imageUrl = image.path;
        }
        const msg = {
          message,
          image: imageUrl,
          sender: user.email.replace(/[^a-zA-Z0-9 ]/g, ''),
          receiver: guestData.email.replace(/[^a-zA-Z0-9 ]/g, ''),
          date: Date.now(),
        };
        await senderMsg(
          msg.message,
          msg.sender,
          msg.receiver,
          msg.date,
          msg.image,
        );
        await _chatUsers();
        await recieverMsg(
          msg.message,
          msg.sender,
          msg.receiver,
          msg.date,
          msg.image,
        );
        await _chatUsers();
        Send_notifi(msg.message, msg.image);
        setMessage('');
        setImage(null);
      }
    } catch (error) {
      console.error('Error sending message:', error);
      setIsLoading(false);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <View
      style={[
        styles.mainContainer,
        { paddingHorizontal: wp(4), marginTop: Platform.OS == 'ios' ? top : 0 },
      ]}>
      <View
        style={{
          width: wp(100),
          flexDirection: 'row',
          alignItems: 'center',

          alignSelf: 'center',
          paddingVertical: wp(5),
          paddingHorizontal: wp(3),
          backgroundColor: Colors.white,
          borderBottomLeftRadius: wp(8),
          borderBottomRightRadius: wp(8),
          elevation: 2,
        }}>
        <TouchableOpacity
          onPress={() => navigation.navigate('Chat')}
          style={{}}>
          <AntDesign name="left" size={22} color="#1A1E25" />
        </TouchableOpacity>
        <Image
          source={guestData?.image ? { uri: guestData?.image } : images.avatar2}
          resizeMode="cover"
          style={{
            width: wp(10),
            height: wp(10),
            borderRadius: wp(6),
            marginLeft: wp(5),
          }}
        />
        <Text
          style={[
            styles.topText,
            { fontSize: 16, fontFamily: fonts.bold, marginLeft: wp(2) },
          ]}>
          {dataToUse?.fullname || item2?.user?.username}
        </Text>
        {item ?
        <TouchableOpacity
          onPress={() => navigation.navigate('CustomOffer_U')}
          style={{
            position: 'absolute',
            right: wp(4),
            borderWidth: 1,
            padding: wp(1),
            borderRadius: wp(1),
          }}>
          <Text
            style={{
              fontSize: 10,
              fontFamily: fonts.semibold,
              color: Colors.black,
            }}>
            Show Offer
          </Text>
        </TouchableOpacity>
        :null
        }
      </View>
      <Wrapper behavior="padding" style={{ flex: 1 }}>
        <View
          style={{
            flex: 1,
            marginLeft: wp(2),
            marginBottom: isKeyboardVisible ? wp(8) : wp(1),
            marginTop: wp(4),
          }}>
          <FlatList
            ref={flatListRef}
            data={messages}
            renderItem={({ item, index }) => (
              <View
                style={{ marginBottom: wp(1) }}
                onLayout={handleItemLayout(index)}>
                <ChatList item={item} index={index} />
              </View>
            )}
            keyExtractor={(item, index) => index.toString()}
            onScroll={handleScroll}
            scrollEventThrottle={16}
            inverted
          />
        </View>
        <View style={{ marginBottom: wp(18) }}></View>
        <View
          style={{
            flexDirection: 'row',
            alignItems: 'center',
            justifyContent: 'space-around',
            position: 'absolute',
            bottom:Platform.OS==='ios'&& isKeyboardVisible ? keyboardHeight : wp(5),
            alignSelf: 'center',
            width: wp(100),
            paddingHorizontal: wp(4),
          }}>
          <TouchableOpacity onPress={openmodal}>
            <AntDesign name="pluscircleo" size={25} color={Colors.lightgrey} />
          </TouchableOpacity>
          <View
            style={[
              styles.inputViewStyle,
              { flex: 1, height: wp(13), marginLeft: wp(3) },
            ]}>
            {image && (
              <Image
                source={{ uri: image.path }}
                style={{ width: wp(10), height: wp(10), marginRight: wp(2) }}
              />
            )}
            <TextInput
              placeholder="Type something..."
              placeholderTextColor={Colors.lightgrey}
              value={message}
              onChangeText={setMessage}
              style={[styles.inputStyle, { flex: 1, paddingLeft: wp(1) }]}
            />
            <TouchableOpacity onPress={handleSend} style={{ marginRight: wp(3) }}>
              <MaterialIcons
                name="send"
                size={25}
                color={message || image ? Colors.buttoncolor : Colors.lightgrey}
                style={{ paddingLeft: wp(1) }}
              />
            </TouchableOpacity>
          </View>
        </View>
      </Wrapper>
      <Modal
        transparent={true}
        visible={confirm2}
        onRequestClose={close1modal}
        animationType="none">
        <TouchableWithoutFeedback onPress={close1modal}>
          <View style={{ flex: 1 }}>
            <View
              style={{
                width: wp(22),
                position: 'absolute',
                bottom: wp(16),
                left: wp(4),
                height: wp(25),
                justifyContent: 'space-evenly',
                alignItems: 'center',
                backgroundColor: Colors.white,
                elevation: 2,
                borderRadius: wp(3),
              }}>
              <TouchableOpacity
                style={{
                  //   borderBottomWidth: 1,
                  //   borderBottomColor: Colors.grey,
                  paddingBottom: wp(1),
                }}
                onPress={() => {
                  setTimeout(() => {
                    uploadFromCamera();
                  }, 500);
                  close1modal();
                }}>
                <Text
                  style={{
                    fontSize: 14,
                    fontFamily: fonts.medium,
                    color: Colors.black,
                  }}>
                  Camera
                </Text>
              </TouchableOpacity>
              <View
                style={{
                  width: wp(20),
                  height: wp(0.3),
                  backgroundColor: Colors.grey,
                  alignSelf: 'center',
                }}></View>
              <TouchableOpacity
                onPress={() => {
                  setTimeout(() => {
                    uploadFromGallery();
                  }, 500);
                  close1modal();
                }}>
                <Text
                  style={{
                    fontSize: 14,
                    fontFamily: fonts.medium,
                    color: Colors.black,
                  }}>
                  Gallery
                </Text>
              </TouchableOpacity>
            </View>
          </View>
        </TouchableWithoutFeedback>
      </Modal>
      <Modal
        visible={isImageModalVisible}
        transparent={true}
        onRequestClose={() => setImageModalVisible(false)}>
        {/* <TouchableWithoutFeedback onPress={() => setImageModalVisible(false)}> */}
        <View
          style={{
            flex: 1,
            justifyContent: 'center',
            alignItems: 'center',
            backgroundColor: 'rgba(0, 0, 0, 0.8)',
            marginTop: top,
          }}>
          <TouchableOpacity
            onPress={() => setImageModalVisible(false)}
            style={{
              position: 'absolute',
              top: wp(4),
              right: wp(4),
              zIndex: 1,
              width: wp(9),
              height: wp(9),
              borderRadius: wp(6),
              backgroundColor: '#DBEBF1',
              justifyContent: 'center',
              alignItems: 'center',
            }}>
            <AntDesign name="close" size={22} color={'grey'} />
          </TouchableOpacity>
          <Image
            source={{ uri: selectedImage }}
            style={{ width: '100%', height: '100%' }}
          // resizeMode="cover"
          />
        </View>
        {/* </TouchableWithoutFeedback> */}
      </Modal>
      <Loader visible={isloading} />
    </View>
  );
};

export default ChatScreen;

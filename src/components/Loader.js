import {StyleSheet, Text, View, Modal, TouchableOpacity} from 'react-native';
import React from 'react';
import {ActivityIndicator} from 'react-native-paper';
import {
  heightPercentageToDP as hp,
  widthPercentageToDP as wp,
} from 'react-native-responsive-screen';
import LottieView from 'lottie-react-native';

export default function Loader({visible}) {
  return (
    <View style={{}}>
      <Modal
        animationType="fade"
        transparent={true}
        visible={visible}
        // onRequestClose={onClose}
      >
        <View style={styles.container}>
          <View
            style={{
              width: wp(18),
              height: wp(18),
              backgroundColor: 'black',
              borderRadius: 100,
              alignItems: 'center',
              justifyContent: 'center',
            }}>
            {/* <ActivityIndicator
                            size="large"
                            color="white" /> */}
            <LottieView
              source={require('../assets/newloader.json')}
              autoPlay
              loop
              style={{width: 50, height: 50, marginTop: wp(0)}}
            />
          </View>
        </View>
      </Modal>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
});

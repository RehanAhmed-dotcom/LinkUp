import {StyleSheet, Text, View} from 'react-native';
import React, {Fragment} from 'react';
import {NavigationContainer} from '@react-navigation/native';
import {createNativeStackNavigator} from '@react-navigation/native-stack';
import SignUp from '../screens/auth/SignUp';
import Login from '../screens/auth/Login';
import Forget from '../screens/auth/Forget';
import Terms from '../screens/auth/Terms';
import Verification from '../screens/auth/Verification';
import UpgradePass from '../screens/auth/UpgradePass';
import License from '../screens/auth/License';
import BottomNavigation from './BottomNavigation';
import Locationpin from '../screens/main/Locationpin';
import EditRunnerJob from '../screens/main/EditRunnerJob';
import RePostad from '../screens/main/RePostad';
import AgainBooking from '../screens/main/AgainBooking';
import ChatScreen from '../screens/main/ChatScreen';
import ContactUs from '../screens/main/ContactUs';
import AddCard from '../screens/main/AddCard';
import MyCard from '../screens/main/MyCard';
import NewBooking from '../screens/main/NewBooking';
import ScheduledServices from '../screens/main/ScheduledServices';
import ServicesItemDetails from '../screens/main/ServicesItemDetails';
import FeaturedItemDetails from '../screens/main/FeaturedItemDetails';
import Category from '../screens/main/Category';
import Settings from '../screens/main/Settings';
import SubCategory from '../screens/main/SubCategory';
import HairCare from '../screens/main/HairCare';
import DiscountItemDetail from '../screens/main/DiscountItemDetail';
import Promotions from '../screens/main/Promotions';
import Runner from '../screens/main/Runner';
import AddRunner from '../screens/main/AddRunner';
import MyAccount from '../screens/main/MyAccount';
import History from '../screens/main/History';
import CompletedBooking from '../screens/main/CompletedBooking';
import AcceptedBooking from '../screens/main/AcceptedBooking';
import CancelledBooking from '../screens/main/CancelledBooking';
import Notification from '../screens/main/Notification';
import Help from '../screens/main/Help';
import EditProfile from '../screens/main/EditProfile';
import ChangePassword from '../screens/main/ChangePassword';
import AboutUs from '../screens/main/AboutUs';
import FeaturedServices from '../screens/main/FeaturedServices';
import Reviews from '../screens/main/Reviews';
import OnboardingSwiper from '../screens/auth/OnboardingSwiper';
import {useSelector} from 'react-redux';
import SubCatScreen from '../screens/main/SubCatScreen';
import RunnerDetail from '../screens/main/RunnerDetail';
import PrivacyPolicy from '../screens/main/PrivacyPolicy';
import Creposted from '../screens/main/Creposted';
import CustomOffer_U from '../screens/main/CustomOffer_U';
import Chat from '../screens/main/Chat';
import CompleteProfile_U from '../screens/auth/CompleteProfile_U';

const Stack = createNativeStackNavigator();
const StackNavigator = () => {
  const user = useSelector(state => state.user.user);
  const onboarding = useSelector(state => state.onboarding.onBoardingStatus);

  return (
    <NavigationContainer>
      <Stack.Navigator
        screenOptions={{headerShown: false}}
        initialRouteName="OnboardingSwiper">
        {!onboarding ? (
          <Stack.Screen name="OnboardingSwiper" component={OnboardingSwiper} />
        ) : (
          <>
            {user === null ? (
              <>
                <Stack.Screen name="Login" component={Login} />
                <Stack.Screen name="SignUp" component={SignUp} />
                <Stack.Screen name="Forget" component={Forget} />
                <Stack.Screen name="Terms" component={Terms} />
                <Stack.Screen name="Verification" component={Verification} />
                <Stack.Screen name="UpgradePass" component={UpgradePass} />
                <Stack.Screen name="License" component={License} />
                <Stack.Screen name="CompleteProfile_U" component={CompleteProfile_U} />

              </>
            ) : (
              <>
                <Stack.Screen
                  name="BottomNavigation"
                  component={BottomNavigation}
                />
                <Stack.Screen name="Locationpin" component={Locationpin} />
                <Stack.Screen name="EditRunnerJob" component={EditRunnerJob} />
                <Stack.Screen name="RePostad" component={RePostad} />
                <Stack.Screen name="AgainBooking" component={AgainBooking} />
                <Stack.Screen name="ChatScreen" component={ChatScreen} />
                <Stack.Screen name="ContactUs" component={ContactUs} />
                <Stack.Screen name="AddCard" component={AddCard} />
                <Stack.Screen name="MyCard" component={MyCard} />
                <Stack.Screen name="NewBooking" component={NewBooking} />
                <Stack.Screen
                  name="ScheduledServices"
                  component={ScheduledServices}
                />
                <Stack.Screen
                  name="ServicesItemDetails"
                  component={ServicesItemDetails}
                />
                <Stack.Screen name="CustomOffer_U" component={CustomOffer_U} />
                <Stack.Screen
                  name="FeaturedItemDetails"
                  component={FeaturedItemDetails}
                />
                <Stack.Screen name="SubCatScreen" component={SubCatScreen} />
                <Stack.Screen name="Chat" component={Chat} />

                <Stack.Screen name="Category" component={Category} />
                <Stack.Screen name="Settings" component={Settings} />
                <Stack.Screen name="SubCategory" component={SubCategory} />
                <Stack.Screen name="HairCare" component={HairCare} />
                <Stack.Screen
                  name="DiscountItemDetail"
                  component={DiscountItemDetail}
                />
                <Stack.Screen name="Promotions" component={Promotions} />
                <Stack.Screen name="Runner" component={Runner} />
                <Stack.Screen name="AddRunner" component={AddRunner} />
                <Stack.Screen name="MyAccount" component={MyAccount} />
                <Stack.Screen name="History" component={History} />
                <Stack.Screen name="Creposted" component={Creposted} />

                <Stack.Screen
                  name="CompletedBooking"
                  component={CompletedBooking}
                />
                <Stack.Screen
                  name="AcceptedBooking"
                  component={AcceptedBooking}
                />
                <Stack.Screen
                  name="CancelledBooking"
                  component={CancelledBooking}
                />
                <Stack.Screen name="Notification" component={Notification} />
                <Stack.Screen name="Help" component={Help} />
                <Stack.Screen name="EditProfile" component={EditProfile} />
                <Stack.Screen
                  name="ChangePassword"
                  component={ChangePassword}
                />
                <Stack.Screen name="AboutUs" component={AboutUs} />
                <Stack.Screen
                  name="FeaturedServices"
                  component={FeaturedServices}
                />
                <Stack.Screen name="Reviews" component={Reviews} />
                <Stack.Screen name="RunnerDetail" component={RunnerDetail} />
                <Stack.Screen name="PrivacyPolicy" component={PrivacyPolicy} />
              </>
            )}
          </>
        )}
      </Stack.Navigator>
    </NavigationContainer>
  );
};

export default StackNavigator;

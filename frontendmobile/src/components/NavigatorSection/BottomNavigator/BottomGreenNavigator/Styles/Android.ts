import { StyleSheet, Dimensions, ViewStyle, TextStyle, ImageStyle, Platform } from 'react-native';


const { width } = Dimensions.get('window');

// Define styles that can be handled by StyleSheet.create
const baseStyles = StyleSheet.create({
    tabBarStyle: {
        height: '8%', // Adjusted height for mobile devices.
        backgroundColor: '#59C09B', // Background color for the tab bar.
    } as ViewStyle,
    tabBarItemStyle: {
        flexDirection: "column", // Ensures Vectors and texts are one above the other.
        alignItems: 'center', // Centers items horizontally.
        justifyContent: 'flex-start', // Centers items vertically.
        paddingTop: '25',
        width: width / 5, // Ensures each tab has equal width, adapted to the screen width.
        marginBottom: Platform.OS === 'ios' ? '-8%' : 0,
    } as ViewStyle,
    tabBarIcon: {
        width: 44, // Fixed width for all Vectors for uniformity.
        height: 44, // Fixed height for all Vectors.
    } as ImageStyle,
    tabBarLabel: {
        fontSize: 12, // Font size adapted for mobile devices.
        margin: 0, // Removes margins around the text.
        padding: 0, // Removes padding around the text.
    } as TextStyle,

    tabBarIconContainer: {
        position: "relative",
    },

    floatingMessageNotification:{
        top: -7,
        width: 20,
        height:20,
        right: -7,
        zIndex: 10,
        borderRadius: 150,
        position: "absolute",
        alignItems: "center",
        justifyContent: "center",
        backgroundColor: "red",
    },

    floatingMessageNotificationText: {
        color: "white"
    }

});

// Define custom styles object with additional properties
const customStyles = {
    screenOptionsStyles: {
        tabBarStyle: baseStyles.tabBarStyle,
        tabBarItemStyle: baseStyles.tabBarItemStyle,
        tabBarActiveTintColor: "white", // Text color for the active tab.
        tabBarInactiveTintColor: "white", // Text color for the inactive tabs.
        tabBarActiveBackgroundColor: "#F48225",
        tabBarInactiveBackgroundColor: "#59C09B",
    },
    tabScreenOptions: {
        tabBarIcon: baseStyles.tabBarIcon,
        tabBarLabel: baseStyles.tabBarLabel,
    },
    tabBarIconContainer: baseStyles.tabBarIconContainer,
    floatingMessageNotification: baseStyles.floatingMessageNotification,
    floatingMessageNotificationText: baseStyles.floatingMessageNotificationText
};

export default customStyles;

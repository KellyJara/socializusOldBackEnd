import {StyleSheet} from 'react-native';

export default StyleSheet.create({
    userContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        marginBottom: 10,
        backgroundColor: '#fff',
        borderBottomWidth: 1,
        borderBottomColor: '#BCBCBC',
    },
    userImage: {
        width: 60,
        height: 60,
        borderRadius: 30,
        marginRight: 15,
    },
    userInfo: {
        justifyContent: 'center',
        maxWidth: 130,
    },
    userName: {
        fontSize: 15,
        fontWeight: 'bold',
    },
    userRole: {
        fontSize: 14,
        color: '#888',
    },
    userCity: {
        fontSize: 14,
        color: '#666',
    },
    profileImage: {
        width: 70,
        height: 70,
        borderRadius: 100,
        borderWidth: 5,
        borderColor: '#9D9D9D',
    },
    profileImageFriend: {
        borderColor: '#65B3EA',
    },
    InteractionContainer: {
        width: 80,
        height: '100%',
        marginLeft: 'auto',
        alignItems: 'center',
        justifyContent: 'center',
        flexDirection: 'row',
    },
    interactionLike: {
        padding: '15%',
        marginLeft: 'auto',
        transform: [{scaleX: 1.3}, {scaleY: 1.3}],
    },
    interactionAddFriend: {
        padding: 10,
        marginLeft: 'auto',
        transform: [{scaleX: 1.6}, {scaleY: 1.6}],
    },
    profileMedal: {
        padding: 15,
    },
});
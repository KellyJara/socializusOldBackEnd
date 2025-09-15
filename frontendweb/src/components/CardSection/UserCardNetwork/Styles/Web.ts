import {StyleSheet} from 'react-native';

export default StyleSheet.create({
    userContainer: {
        flex: 1,
        flexDirection: 'row',
        padding: 10,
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
        maxWidth: 150,
    },
    userName: {
        fontSize: 18,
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
        width: 100,
        height: '100%',
        marginLeft: 'auto',
        alignItems: 'center',
        justifyContent: 'center',
        flexDirection: 'row',
    },
    interactionLike: {
        padding: 10,
        marginLeft: 'auto',
        transform: [{scaleX: 1.3}, {scaleY: 1.3}],
    },
    interactionAddFriend: {
        padding: 10,
        marginLeft: 'auto',
        transform: [{scaleX: 1.4}, {scaleY: 1.4}],
    },
    profileMedal: {
        padding: 15,
    },
});
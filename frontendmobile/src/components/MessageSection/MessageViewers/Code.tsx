import React from "react";
import { Modal, ScrollView, View, Image, Text, TouchableOpacity } from "react-native";
import styles from "./Styles/Android";
import Vectors from "../../../constants/Vectors";
import {User} from "../../../redux/Features/Users/userTypes";

interface MessageViewersProps {
  onClose: () => void;
}

const MessageViewers: React.FC<MessageViewersProps> = ({ onClose }) => {

  const viewers: User[] = [];

  return (
    <Modal
      transparent={true}
      animationType="slide"
      onRequestClose={onClose}
      style={styles.modal}
      visible={viewers && viewers.length > 0}
    >
      <View style={styles.container}>

        <View style={{ height: 70 }} />
        <TouchableOpacity style={styles.closeIcon} onPress={onClose}>
            <View>
                <Vectors.CloseSign width={40} height={40}/> 
            </View>
        </TouchableOpacity>

        <ScrollView style={styles.section}>
          {viewers.map((receiver, index) => (

            <View key={index} style={styles.userCard}>

                <Image
                    source={{ uri: receiver.profile.mainProfileImageUrl }}
                    style={styles.userImage}
                />
                <Text style={styles.userName}>
                    {`${receiver.profile.firstName} ${receiver.profile.lastName}`}
                </Text>

                <View style={styles.checkIconContainer}>
                    <Vectors.ActiveCheckMessage width={25} height={25} />
                </View>
            </View>

          ))}
        </ScrollView>

      </View>
    </Modal>
  );
}

export default MessageViewers;

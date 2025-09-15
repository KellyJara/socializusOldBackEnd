// Fr Ce component affiche le modal pour rejoindre la liste d'attente (FrameFigma041A)
// GB This component displays the modal to join the waitlist  (FrameFigma041A)

// Import Modules
import React from "react";
import { View, Text, Pressable } from "react-native";
import { useSelector } from "react-redux";
import { RootState } from "../../../redux/Store";

interface JoinWaitlistProps {
    handleJoinWaitingList: (_action: string) => void;
    userStatus: {
      inWaitingList: boolean; 
      userId: string;
    };
    attendeeValidation: boolean;
}

const JoinWaitlist: React.FC<JoinWaitlistProps> = ({ handleJoinWaitingList, userStatus, attendeeValidation }) => {
  // const {translations} = useLanguage();
  const {translations}=useSelector((state: RootState)=>state.language);
  return (
    <View>
      {userStatus.inWaitingList ? (
        <>
          <Text>{translations.JsonActivityPages.JsonActivityScreen.JsonPopupMessage.JsonLeaveWaitList}</Text>
          <Pressable onPress={() => handleJoinWaitingList('Leave')}>
            <Text>{translations.JsonActivityPages.JsonActivityScreen.JsonPopupMessage.JsonLeaveButton}</Text>
          </Pressable>
        </>
      ) : (
        <>
          <Text>{attendeeValidation ? translations.JsonActivityPages.JsonActivityScreen.JsonPopupMessage.JsonAttendenceMustApproved : translations.JsonActivityPages.JsonActivityScreen.JsonPopupMessage.JsonActivityfull }</Text>
          <Text>{translations.JsonActivityPages.JsonActivityScreen.JsonPopupMessage.JsonJoinWaitingList}</Text>
          <View>
            <Pressable onPress={() => handleJoinWaitingList('Yes')}>
              <Text>{translations.JsonActivityPages.JsonActivityScreen.JsonPopupMessage.JsonJoinWaitingListButton}</Text>
            </Pressable>
          </View>
        </>
      )}
    </View>
  );
};

export default JoinWaitlist;

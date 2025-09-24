//FR gère le processus de demande pour devenir co-organisateur d'une activité (FrameFigma041,FrameFigma041p1,FrameFigma041p2,FrameFigma041p3,FrameFigma041p4,FrameFigma041pC)
//EN Manage the request process to become a co-organizer of an activity (FrameFigma041,FrameFigma041p1,FrameFigma041p2,FrameFigma041p3,FrameFigma041p4,FrameFigma041pC)

// FR : Importe les modules
// GB : Import modules
import React, { useState, useEffect } from "react";
import { Modal, View, Pressable, Platform } from "react-native";
import { CoOrganizerServices } from "../../../services/activities/CoOrganizerServices";


// FR : Importe les composants
// GB : Import components
import ExistingRequestModal from "../../ModalPopUpModule/ModalSection/BecomeCoOrganiserConfirmationModal/ExistingRequestModal";
import ConfirmationModal from "../../ModalPopUpModule/ModalSection/BecomeCoOrganiserConfirmationModal/ConfirmationModal";
import CreateRequestModal from "../../ModalPopUpModule/ModalSection/BecomeCoOrganiserConfirmationModal/CreateRequestModal";

// FR : Importe les vecteurs 
// GB : Import vectors 
import Vectors from "../../../constants/Vectors";
import { useSelector } from "react-redux";
import { RootState } from "../../../redux/Store";
import {Activity} from '../../../redux/Features/Activity/activityTypes';
import { useDispatch } from "react-redux";
import ActivitiesSlice from '../../../redux/Features/Activity/activitySlice';

// FR : Importe les styles
// GB : Import styles
import StylesAndroid from "./Styles/Android";
import StylesIos from "./Styles/Ios";

const getStyles = () => {
  if (Platform.OS === "ios") {
    return StylesIos;
  } else {
    return StylesAndroid;
  }
};
const styles = getStyles();

// FR : Définit les types de props pour le composant
// GB : Define the prop types for the component
interface BecomeCoOrganiserProps {
  activity: {
    _id: string;
    coOrganizerConditions?: string;
    coOrganizerGifts?: string;
    coOrganizerRequests: string[];
    coOrganizers: string[];
  };
  user: {
    _id: string;
  };
  showCoOrgModal: boolean;
  setShowCoOrgModal: (_show: boolean) => void;
}

const BecomeCoOrganiser: React.FC<BecomeCoOrganiserProps> = ({ activity, user, showCoOrgModal, setShowCoOrgModal }) => {

  const {translations:_translations}=useSelector((state: RootState)=>state.language);
  const {userToken:_userToken}=useSelector((state: RootState)=>state.auth);
  const { author:_author, activityView } = useSelector((state: RootState) => state.activities);
  const { author:_author, activityView } = useSelector((state: RootState) => state.activity);

  const [success, setSuccess] = useState(false);
  const [alreadyRequested, setAlreadyRequested] = useState(false);
  const [_alreadyCoOrganizer, setAlreadyCoOrganizer] = useState(false);

  const conditions = activity?.coOrganizerConditions ? activity.coOrganizerConditions.split(',') : [];
  const gifts = activity?.coOrganizerGifts ? activity.coOrganizerGifts.split(',') : [];
  const message = {
    success: "Congratulations! You are now on the waiting list to become a co-organizer",
    alreadyRequested: "You have already requested to become a co-organizer",
  }
  const setActivityView = (data: Activity) => {
            dispatch(ActivitiesSlice.actions.setActivityView({...data}))
        };
  const dispatch = useDispatch();

    
  const handleSendCoOrganiserRequest = () => {
    CoOrganizerServices.sendCoOrganiserRequest(activityView._id, user._id,setActivityView,activityView, setSuccess);
    
  };

  useEffect(() => {
    if (activity?.coOrganizerRequests.includes(user?._id)) setAlreadyRequested(true);
    if (activity?.coOrganizers.includes(user?._id)) setAlreadyCoOrganizer(true);
  }, [activity, user]);

  const [showCoOrganizers, setShowCoOrganizers] = useState(false);

  const closeCoOrganizersPopup = () => {
        setShowCoOrganizers(false);
    }

  return (
      <Modal
          animationType="slide"
          transparent={true}
          visible={showCoOrgModal}
          onRequestClose={() => {
            setShowCoOrgModal(!showCoOrgModal);
          }}
      >
        <View style={styles.container}>
          <View style={styles.modal}>
            <Pressable style={styles.close} onPress={() => setShowCoOrgModal(!showCoOrgModal)}>
              <Vectors.CloseSignGreen width={30} height={30} />
            </Pressable>
            {alreadyRequested &&
                <ExistingRequestModal message={message.alreadyRequested} onClose={() => setShowCoOrgModal(!showCoOrgModal)} />}
            {success &&
                <ConfirmationModal message={message.success} onClose={() => { setShowCoOrgModal(!showCoOrgModal); setSuccess(false); setAlreadyRequested(true); }} />
            }
            {!success && !alreadyRequested && <CreateRequestModal conditions={conditions} gifts={gifts} onConfirm={handleSendCoOrganiserRequest} showCoOrganizers={showCoOrganizers} closeCoOrganizersPopup={closeCoOrganizersPopup}/>}
          </View>
        </View>
      </Modal>
  );
};

export default BecomeCoOrganiser;

import React, { useState, useEffect } from "react";
import { Modal, View, Pressable } from "react-native";
import { CoOrganizerServices } from "../../../services/activities/CoOrganizerServices";
import ExistingRequestModal from "../../ModalPopUpModule/ModalSection/BecomeCoOrganiserConfirmationModal/ExistingRequestModal";
import ConfirmationModal from "../../ModalPopUpModule/ModalSection/BecomeCoOrganiserConfirmationModal/ConfirmationModal";
import CreateRequestModal from "../../ModalPopUpModule/ModalSection/BecomeCoOrganiserConfirmationModal/CreateRequestModal";
import Vectors from "../../../constants/Vectors";
import { useSelector, useDispatch } from "react-redux";
import { RootState } from "../../../redux/Store";
import IActivity from '../../../types/Activity/IActivity';
import ActivitiesSlice from '../../../redux/Features/Activities/AtivitiesSlice';
import StylesWeb from "./Styles/Web";

const styles = StylesWeb;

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
  const { translations: _translations } = useSelector((state: RootState) => state.language);
  const { authToken: _authToken } = useSelector((state: RootState) => state.auth); // Corrigé : userToken → authToken
  const { author: _author, activityView } = useSelector((state: RootState) => state.activities);
  const [success, setSuccess] = useState(false);
  const [alreadyRequested, setAlreadyRequested] = useState(false);
  const [_alreadyCoOrganizer, setAlreadyCoOrganizer] = useState(false);
  const conditions = activity?.coOrganizerConditions ? activity.coOrganizerConditions.split(',') : [];
  const gifts = activity?.coOrganizerGifts ? activity.coOrganizerGifts.split(',') : [];
  const message = {
    success: "Congratulations! You are now on the waiting list to become a co-organizer",
    alreadyRequested: "You have already requested to become a co-organizer",
  };
  const dispatch = useDispatch();

  const setActivityView = (data: IActivity) => {
    dispatch(ActivitiesSlice.actions.setActivityView({ ...data }));
  };

  const handleSendCoOrganiserRequest = () => {
    CoOrganizerServices.sendCoOrganiserRequest(activityView._id, user._id, setActivityView, activityView, setSuccess);
  };

  useEffect(() => {
    if (activity?.coOrganizerRequests.includes(user?._id)) setAlreadyRequested(true);
    if (activity?.coOrganizers.includes(user?._id)) setAlreadyCoOrganizer(true);
  }, [activity, user]);

  const [showCoOrganizers, setShowCoOrganizers] = useState(false);
  const closeCoOrganizersPopup = () => {
    setShowCoOrganizers(false);
  };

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
            <ConfirmationModal message={message.success} onClose={() => { setShowCoOrgModal(!showCoOrgModal); setSuccess(false); setAlreadyRequested(true); }} />}
          {!success && !alreadyRequested &&
            <CreateRequestModal
              conditions={conditions}
              gifts={gifts}
              onConfirm={handleSendCoOrganiserRequest}
              showCoOrganizers={showCoOrganizers}
              closeCoOrganizersPopup={closeCoOrganizersPopup}
            />}
        </View>
      </View>
    </Modal>
  );
};

export default BecomeCoOrganiser;
import React from 'react';
import { Modal, TouchableWithoutFeedback, View, Text, TouchableOpacity } from "react-native";

// Import styles based on the platform (web, iOS, Android)
// Importation des styles en fonction de la plateforme (web, iOS, Android)
import styles from "./Styles/Web";

// Interface defining the props for the ChatMenuModal component
// Interface définissant les propriétés du composant ChatMenuModal
interface ChatMenuModalProps {
  onClose: () => void; // Callback function to close the modal
  // Fonction de rappel pour fermer la modal
  isVisible?: boolean; // Optional boolean to control visibility
  // Booléen optionnel pour contrôler la visibilité
  activityId: string | undefined; // ID of the related activity (not used here yet)
  // ID de l'activité liée (pas encore utilisé ici)
}

// Functional component representing a chat menu modal
// Composant fonctionnel représentant une modal de menu de chat
export default function ChatMenuModal({ onClose, isVisible, activityId: _activityId }: ChatMenuModalProps) {
  return (
    <Modal
      animationType="fade" // Animation type for modal appearance
      // Type d'animation pour l'apparition de la modal
      transparent={true} // Allows the background to be visible
      // Permet au fond d'être visible
      visible={isVisible} // Controls whether the modal is shown
      // Contrôle si la modal est affichée ou non
      onRequestClose={onClose} // Called when the user tries to close the modal
      // Appelé lorsque l'utilisateur tente de fermer la modal
    >
      {/* Dismiss modal when tapping outside the content */}
      {/* Fermer la modal en appuyant en dehors du contenu */}
      <TouchableWithoutFeedback onPress={onClose}>
        <View style={styles.modalContainer}>
          {/* Prevent closing when tapping inside the modal content */}
          {/* Empêche la fermeture en appuyant à l'intérieur du contenu */}
          <TouchableWithoutFeedback>
            <View style={styles.modalContent}>

              {/* Search button */}
              {/* Bouton Rechercher */}
              <TouchableOpacity
                style={styles.modalButton}
                onPress={() => {
                  console.log("Bouton Rechercher pressé"); // Temporary action
                  // Action temporaire
                }}
              >
                <Text style={styles.modalText}>Rechercher</Text>
              </TouchableOpacity>

              {/* Report button */}
              {/* Bouton Signaler */}
              <TouchableOpacity
                style={styles.modalButton}
                onPress={() => {
                  console.log("Bouton Signaler pressé"); // Temporary action
                  // Action temporaire
                }}
              >
                <Text style={styles.modalText}>Signaler</Text>
              </TouchableOpacity>

              {/* Silent notifications button */}
              {/* Bouton pour activer les notifications en mode silencieux */}
              <TouchableOpacity
                style={styles.modalButton}
                onPress={() => {
                  console.log("Bouton Silencieux pressé"); // Temporary action
                  // Action temporaire
                }}
              >
                <Text style={styles.modalText}>Notification en mode silencieux</Text>
              </TouchableOpacity>

            </View>
          </TouchableWithoutFeedback>
        </View>
      </TouchableWithoutFeedback>
    </Modal>
  );
}

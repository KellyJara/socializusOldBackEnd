import React from 'react';
import {View, Text, Pressable, ScrollView, Image, useWindowDimensions} from 'react-native'; // Ajout de Image

// Import Styles
import StyleDesktop from './Styles/StyleDesktop';
import StyleMobile from './Styles/StyleMobile';
import StyleTablet from './Styles/StyleTablet';

// Données factices pour les utilisateurs
const likedUsersData = [
  {id: '1', name: 'En cours...', avatar: 'https://via.placeholder.com/40/0000FF/FFFFFF?text=AN'},
  {id: '2', name: 'En cours...', avatar: 'https://via.placeholder.com/40/FF0000/FFFFFF?text=SV'},
  {id: '3', name: 'En cours...', avatar: 'https://via.placeholder.com/40/00FF00/FFFFFF?text=NM'},
  {id: '4', name: 'En cours...', avatar: 'https://via.placeholder.com/40/0000FF/FFFFFF?text=AN'},
  {id: '5', name: 'En cours...', avatar: 'https://via.placeholder.com/40/FF0000/FFFFFF?text=SV'},
  {id: '6', name: 'En cours...', avatar: 'https://via.placeholder.com/40/00FF00/FFFFFF?text=NM'},
];

const blockedUsersData = [
  {id: '1', name: 'En cours...', avatar: 'https://via.placeholder.com/40/0000FF/FFFFFF?text=AN'},
  {id: '2', name: 'En cours...', avatar: 'https://via.placeholder.com/40/FF0000/FFFFFF?text=SV'},
  {id: '3', name: 'En cours...', avatar: 'https://via.placeholder.com/40/00FF00/FFFFFF?text=NM'},
  {id: '4', name: 'En cours...', avatar: 'https://via.placeholder.com/40/0000FF/FFFFFF?text=AN'},
  {id: '5', name: 'En cours...', avatar: 'https://via.placeholder.com/40/00FF00/FFFFFF?text=NM'},
];

const UserLikedBlocked = () => {
  // Supposons que 't' contienne les traductions nécessaires pour les titres
  // const t = translations.UserInteractionsScreen || {}; // Ajustez selon votre structure de traduction
  const {width} = useWindowDimensions();
  const isMobile = width <= 425;
  const isTablet = width > 425 && width <= 768; // Définition du breakpoint tablette
  // Si ce n'est ni mobile ni tablette, c'est desktop

  // Détermine le style à utiliser en fonction du mode
  let styles;
  if (isMobile) {
    styles = StyleMobile;
  } else if (isTablet) {
    styles = StyleTablet; // Applique les styles de la tablette
  } else {
    styles = StyleDesktop; // Applique les styles du desktop par défaut
  }

  const handleRemove = (userId: string) => {
    console.log(`User ${userId} removed from liked`);
    // Logique pour enlever l'utilisateur des "aimés"
  };

  const handleUnblock = (userId: string) => {
    console.log(`User ${userId} unblocked`);
    // Logique pour débloquer l'utilisateur
  };

  return (
    <View style={styles.container}>
      <Text style={styles.mainTitle}>Manage your interactions</Text>
      <Text style={styles.mainSubtitle}>Easily manage the users you&apos;ve liked or blocked</Text>

      <View style={styles.columnsContainer}>
        {/* Colonne "Liked users" */}
        <View style={styles.column}>
          <Text style={styles.columnTitle}>Liked users :</Text>
          <Text style={styles.columnSubtitle}>here are the users you&apos;ve liked.</Text>
          <ScrollView showsVerticalScrollIndicator={false} style={styles.scrollViewContent}>
            {likedUsersData.map(user => (
              <View key={user.id} style={styles.userCard}>
                <Image source={{uri: user.avatar}} style={styles.userAvatar} />
                <Text style={styles.username}>{user.name}</Text>
                <Pressable style={styles.actionButtonRemoved} onPress={() => handleRemove(user.id)}>
                  <Text style={styles.buttonTextRemoved}>Removed</Text>
                </Pressable>
              </View>
            ))}
          </ScrollView>
        </View>

        {/* Colonne "Blocked users" */}
        <View style={styles.column}>
          <Text style={styles.columnTitle}>Blocked users :</Text>
          <Text style={styles.columnSubtitle}>Blocked users can&apos;t interact with you.</Text>
          <ScrollView showsVerticalScrollIndicator={false} style={styles.scrollViewContent}>
            {blockedUsersData.map(user => (
              <View key={user.id} style={[styles.userCard, styles.blockedUserCard]}>
                <Image source={{uri: user.avatar}} style={styles.userAvatar} />
                <Text style={styles.username}>{user.name}</Text>
                <Pressable style={styles.actionButtonUnblock} onPress={() => handleUnblock(user.id)}>
                  <Text style={styles.buttonTextUnblock}>Unblock</Text>
                </Pressable>
              </View>
            ))}
          </ScrollView>
        </View>
      </View>
    </View>
  );
};

export default UserLikedBlocked;

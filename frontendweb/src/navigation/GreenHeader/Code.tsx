// GreenHeader.tsx
import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

// Ce composant doit être 'bête' et ne pas utiliser de contexte de tiroir
const GreenHeader: React.FC<{ title: string }> = ({ title }) => {
  
  return (
    <View style={styles.headerContainer}>

      {/*<BurgerButton onPress={() => navigation.dispatch(DrawerActions.openDrawer())} />*/}
      <Text style={styles.headerTitle}>{title}</Text>
      <View style={styles.rightPlaceholder} />
    </View>
  );
};



const styles = StyleSheet.create({
  headerContainer: {
    height: 60, // Ajustez si nécessaire
    backgroundColor: '#59C09B',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 15,
  },
  headerTitle: {
    color: 'white',
    fontWeight: 'bold',
    fontSize: 25, // Utilisez la constante de taille ou une valeur fixe
    textAlign: 'center',
    flex: 1, // Pour que le titre prenne l'espace restant
  },
  rightPlaceholder: {
    width: 40, // Équivalent à la largeur du BurgerButton pour centrer le titre
  }
});

export default GreenHeader;
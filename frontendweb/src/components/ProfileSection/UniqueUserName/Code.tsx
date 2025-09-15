// 🇫🇷 Génère un nom d'utilisateur unique basé sur le prénom et le nom, avec vérification de sa disponibilité dans la base de données.
// 🇬🇧 Generates a unique username based on the first and last name, with availability check in the database.

import React, { useEffect } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { hostname } from '../../../../hostName/hostName';
import { Text, View } from 'react-native';

export const verifyExistingUserName = async (userName: string): Promise<boolean> => {
  try {
    console.log('Vérification de l\'existence du nom d\'utilisateur :', userName);

    const response = await fetch(`${hostname}/verifyUserName`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ userName }),
    });
    if (response.status === 200) {
      console.log('Le nom d\'utilisateur est unique.');
      return false;
    } else if (response.status === 400) {
      console.log('Le nom d\'utilisateur existe déjà dans la base de données.');
      console.log('Nom d\'utilisateur dans la base de données :', await response.json());
      return true;
    } else {
      console.error('Erreur inattendue lors de la vérification du nom d\'utilisateur :', response.status);
      return false;
    }
  } catch (error) {
    console.error("Erreur lors de la vérification du nom d'utilisateur existant :", error);
    return false;
  }
};

export const getUsersWithSameBaseUsername = async (userName: string): Promise<string[]> => {
  try{
    const response = await fetch(`${hostname}/getUsersWithSameUsername`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ userName }),
    });
    const data = await response.json();
    if (response.status === 200){
      console.log("Utilisateurs recuperer avec succes")
    }
    return data.userNames
  }catch (error) {
    console.error("Erreur lors de la vérification du nom d'utilisateur existant :", error);
    return [];
  }
}

export const generateUsername = async (): Promise<string> => {
  try {
    const firstname = await AsyncStorage.getItem('firstname');

    if (!firstname) {
      throw new Error("Prénom ou nom de famille non disponible.");
    }

    const sanitizedFirstname = firstname.replace(/[\s']/g, '-');

    let capitalizedFirstname = sanitizedFirstname.charAt(0).toUpperCase() + sanitizedFirstname.slice(1);

    let userName = `${capitalizedFirstname}`;

    if (userName.length > 15) {
      capitalizedFirstname = capitalizedFirstname.slice(0, 15);
      userName = `${capitalizedFirstname}`;
    }

    let isUsernameExists = await verifyExistingUserName(userName);
    let nbUsers = 0
    while (isUsernameExists) {
      const userNames =  await getUsersWithSameBaseUsername(userName);
      console.log("les utilisateurs ayant le meme username : ", userNames)
      nbUsers += userNames.length;
      userName = userName + nbUsers.toString()
      capitalizedFirstname = capitalizedFirstname.slice(0, 15 - nbUsers.toString().length);
      userName = `${capitalizedFirstname}${nbUsers.toString()}`;
      let isAlreadyExist = userNames.includes(userName)
      while (isAlreadyExist) {
        ++nbUsers;
        userName = userName + nbUsers.toString()
        capitalizedFirstname = capitalizedFirstname.slice(0, 15 - nbUsers.toString().length);
        userName = `${capitalizedFirstname}${nbUsers.toString()}`;
        isAlreadyExist = userNames.includes(userName)
      }
      isUsernameExists = await verifyExistingUserName(userName);
    }

    console.log('Username généré avec succès :', userName);
    return userName;
  } catch (error) {
    console.error('Erreur lors de la génération du username :', error);
    throw error;
  }
};

export const generateUsernameSuggestions = async (baseUsername: string): Promise<string[]> => {
  if (baseUsername.length >= 14) {
    baseUsername = baseUsername.slice(0,13)
  }
  const suggestions: string[] = [];
  for (let i = 0; i < 4; i++) {
    const suggestion = baseUsername + (Math.floor(Math.random() * 100));
    const isTaken = await verifyExistingUserName(suggestion);
    if (!isTaken) {
      suggestions.push(suggestion);
    }
  }
  return suggestions;
};

const UniqueUserName: React.FC = () => {
  useEffect(() => {
    const generateAndSaveUsername = async () => {
      try {
        const generatedUsername = await generateUsername();
        // Enregistrez le username généré où vous en avez besoin dans votre application
        console.log('Username généré :', generatedUsername);
      } catch (error) {
        console.error('Erreur lors de la génération du username :', error);
      }
    };

    generateAndSaveUsername();
  }, []);

  return (
    <View>
      <Text>Vérification...</Text>
    </View>
  );
};

export default UniqueUserName;

// Fr Cette page affiche l'étape 4 du formulaire pour créer une activité (FrameFigma038A)
// En This page displays the fourth step of the form to Create an activity (FrameFigma038A)

import { StyleSheet } from "react-native";


const styles = StyleSheet.create({
  container: {
    flex:1,
    alignItems:'center',
    backgroundColor: '#f5f5f5',
    gap: 10,
  },
  content: {
    paddingVertical: 5,
    paddingLeft: 10,
    width: '90%',
    backgroundColor: '#ffffff',
    borderRadius: 8,
  },
  contentTop: {
    paddingHorizontal: 10,
    borderBottomWidth: 1,
    borderBottomColor: '#eee',
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingVertical: 5,
  },
  contentBottom: {
    
  },
  textTop: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#000',
    width: '80%'
  },
  textBottom: {
    fontSize: 16,
    color: '#000',
    width: '80%'
  },
  contentBottomItem: {
    paddingTop: 10,
    paddingHorizontal: 10,
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  contentBottomItem2: {
    paddingHorizontal: 10,
    backgroundColor: '#f5f5f5',
    marginTop: 10,
    marginHorizontal: 10,
    borderRadius: 8,
  },
});

export default styles;

import { StyleSheet } from 'react-native';

const constStyle = StyleSheet.create({
      noOutline: {
        // @ts-expect-error ne pas prendre ne compte cette erreur 
        outline: 'none', 
      },

      container: {
        padding: 20,
        backgroundColor: '#fff',
        flexGrow: 1,
        paddingBottom: 150,
      },

      title: {
        fontSize: 24,
        fontWeight: 'bold',
      },

      title1: {
        marginTop: 15,
        marginBottom: 5,
        fontSize: 18,
        fontWeight: 'bold',

      },

      header: {
        fontSize: 24,
        fontWeight: 'bold',
        marginBottom: 30,
        alignSelf: 'center',
      },

      label: {
        fontSize: 16,
        padding: 10,
      },

      dateContainer: {
        borderWidth: 1,
        borderRadius: 14,
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginTop: '1%',
      },

      activitieslabel: {
        fontSize: 16,
        fontWeight: '400',
        textAlign: 'center',
        color: 'gray', 
        marginBottom: 8,
        marginTop: 20,
      },
      toggleLabel: {
        fontSize: 16,
        fontWeight: '600', 
        color: '#000',
      },     
      row: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        marginBottom: 10,
        gap: 10,
      },
      sliderCenter: {
        textAlign: 'center',
        fontSize: 12,
        color: '#555',
      },
      tagGroup: {
        flexDirection: 'row',
        flexWrap: 'wrap',
        gap: 10,
        marginTop: 10,
      },
      tagBtn: {
        borderWidth: 1,
        borderColor: '#ccc',
        borderRadius: 20,
        paddingVertical: 6,
        paddingHorizontal: 14,
        backgroundColor: '#fff',
      },
      tagSelected: {
        backgroundColor: '#59C09B',
        borderColor: '#59C09B',
      },
      tagText: {
        fontSize: 13,
        color: '#000',
      },
      toggleRow: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginTop: 10,
      },
      questionContainer: {
        flexDirection: 'row',
        width: '100%',
        marginTop:'10%',
        height: 45,
      },
      cityContainer: {
        borderWidth: 1,
        borderColor: '#ccc',
        borderRadius: 14,
        paddingHorizontal: 12,
      height: 50,
        marginBottom: 10,
        flexDirection: 'row',
        alignItems: 'center'
      },     
      
      inputField: {
        borderWidth: 1,
        borderColor: '#ccc',
        borderRadius: 14,
        paddingHorizontal: 12,
        backgroundColor: '#fff',
        height: 50,
        justifyContent: 'center',
      },
      leftButton: {
        borderWidth: 1,
        width: '50%',
        height: '100%',
        borderTopLeftRadius: 20,
        borderBottomLeftRadius: 20,
        justifyContent: 'center',
        alignItems: 'center',
        borderColor: '#ccc',
        backgroundColor: '#fff',
      },
      rightButton: {
        borderWidth: 1,
        width: '50%',
        height: '100%',
        borderTopRightRadius: 20,
        borderBottomRightRadius: 20,
        justifyContent: 'center',
        alignItems: 'center',
        borderColor: '#ccc',
        backgroundColor: '#fff',
      },
      activeQuestion: {
        backgroundColor: '#59C09B',
        borderColor: '#59C09B',
      },
      textQuestion: {
        fontSize: 14,
        fontWeight: '600',
        color: '#000',
      },   
      bottomButtonText: {
        color: '#fff',
        fontWeight: 'bold',
        fontSize: 16,
      },      
      tagGroupColumn: {
        flexDirection: 'column',
        gap: 10,
        marginTop: 10,
      },
      
      inlineRow: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        gap: 10,
      },
      checkboxGroup: {
        gap: 8,
      },
      checkboxContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        borderWidth: 1,
        borderColor: '#59C09B',
        borderRadius: 8,
        padding: 10,
        backgroundColor: '#FFFFFF',
      },
      
      checkbox: {
        width: 20,
        height: 20,
        borderWidth: 1.5,
        borderColor: '#ccc',
        borderRadius: 4,
        backgroundColor: '#fff',
        justifyContent: 'center',
        alignItems: 'center',
      },
      
      checkboxText: {
        fontSize: 14,
        color: '#000',
      },
      picker: {
        color: '#000',
        width: '100%',
        borderWidth:0,
      },
      toggleRowSpaced: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      alignItems: 'center',
      marginTop: 10,
      marginBottom: 10,
    },    
    dateWrapper: {
      borderWidth: 1,
      borderColor: '#ccc',
      borderRadius: 12,
      paddingHorizontal: 12,
      backgroundColor: '#fff',
      height: 50,
      justifyContent: 'center',
    },
   
    });
    
export default constStyle;

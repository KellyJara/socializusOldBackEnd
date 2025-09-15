import { StyleSheet } from 'react-native';

export default StyleSheet.create({
  container: {
    width: "100%",
    justifyContent: "center"
  },
  header: {
    width:"100%",
    marginVertical:10,
    marginHorizontal: 10,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  networkNumber: {
    flexDirection: 'row',
  },
  headerLeft: {
    flexDirection: 'column',
    justifyContent: 'center',
    alignItems: 'center',
  },
  seeAll:{
    fontWeight:'bold',
    color:'white',
    backgroundColor:'#59C09B',
    textAlign: 'center',
    margin:20,
    paddingVertical:5,
    paddingHorizontal:20,
    borderRadius:30
  },
  headerRight: {
    flexDirection: 'column',
    flexWrap:'wrap',
    rowGap: 10,
    left:10,
    paddingHorizontal: '10%',
  },
  underHeader: {
    top: -10,
  },
  legendCircleGray: {
    width: 15,
    height: 15,
    borderColor: '#9D9D9D',
    borderWidth: 2,
    borderRadius: 15
  },
  legendCircleBlue: {
    width: 15,
    height: 15,
    borderColor: '#65B3EA',
    borderWidth: 2,
    borderRadius: 15
  },
  legendItem: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  legendText:{
    fontFamily:'Poppins',
    fontSize:14,
    flexShrink: 1,         // Pour autoriser le rétrécissement
    flexGrow: 1,
    maxWidth: 150,
    paddingHorizontal: 5,
  },
  membersTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    marginBottom: 5
  },
  networkCount: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#59C09B',
    marginLeft: 15
  },
  network: {
    gap:2,
    flex:1,
    marginTop: 10,
    flexWrap: 'wrap',
    flexDirection: 'row',
    justifyContent: 'center',
  },
  networkItem: {
    overflow:'visible',
    width:90,
    marginBottom:'4%',
  },
});
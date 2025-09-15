import {StyleSheet} from 'react-native';

const styles = StyleSheet.create({
  addressContainer: {
    flex: 1,
  },
  howToFindUsContainer: {
    flexDirection: 'column',
  },
  howToFindUsTitleContainer: {
    paddingTop: 10,
    paddingBottom: 10,
    backgroundColor: '#59C09B',
  },
  howToFindUsTitle: {
    textAlign: 'center',
    fontFamily: 'Poppins, sans-serif',
    fontSize: 25,
    fontWeight: 700,
  },
  howToFindUsTextContainer: {
    padding: 10,
    backgroundColor: '#ffffff',
    alignItems: 'flex-start',
  },
  howToFindUsText: {
    textAlign: 'justify',
    fontFamily: 'Poppins, sans-serif',
    fontSize: 15,
    fontWeight: 700,
  },
  howToFindUsSeeMoreContainer: {
    width: 'auto',
    alignItems: 'flex-end',
  },
  addressFooterContainer: {
    marginBottom: -25,
    overflow: 'hidden',
  },
  descriptionContainer: {
    width: '50%',
  },
  mapsContainer: {
    height: 253,
    aspectRatio: 16 / 1,
  },
});

export default styles;

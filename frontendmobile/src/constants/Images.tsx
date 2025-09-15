// /NavBar
// ./BlackAndWhite
// import NavbarBlackAndWhiteBell from '../assets/Vectors/Navbar/BlackAndWhite/Bell.svg';
// import NavbarBlackAndWhiteCalendarBottom from '../assets/Vectors/Navbar/BlackAndWhite/CalendarBottom.svg';

// import NavbarBlackAndWhiteConcept from '../assets/Vectors/Navbar/BlackAndWhite/Concept.svg';
// import NavbarBlackAndWhiteContactUs from '../assets/Vectors/Navbar/BlackAndWhite/Contact-us.svg';

// import NavbarBlackAndWhiteMap from '../assets/Vectors/Navbar/BlackAndWhite/Map.svg';
// import NavbarBlackAndWhiteMembersBottom from '../assets/Vectors/Navbar/BlackAndWhite/MembersBottom.svg';
// import NavbarBlackAndWhiteMessenger from '../assets/Vectors/Navbar/BlackAndWhite/Messenger.svg';
// import NavbarBlackAndWhiteNews from '../assets/Vectors/Navbar/BlackAndWhite/News.svg';

// ./Colors
// import NavbarColorsCalendarBottom from '../assets/Vectors/Navbar/Colors/CalendarBottom.svg';
// import NavbarColorsConcept from '../assets/Vectors/Navbar/Colors/Concept.svg';
// import NavbarColorsContactUs from '../assets/Vectors/Navbar/Colors/ContactUs.svg';

// import NavbarColorsMap from '../assets/Vectors/Navbar/Colors/Map.svg';
// import NavbarColorsMembersBottom from '../assets/Vectors/Navbar/Colors/MembersBottomColor.svg';

// import NavbarColorsMessenger from '../assets/Vectors/Navbar/Colors/Messenger.svg';
// import NavbarColorsNews from '../assets/Vectors/Navbar/Colors/News.svg';

// assets/Images
// ./Backgrounds
import BackgroundsGroupSelfieFriends from '../assets/Images/Backgrounds/GroupSelfieFriends.jpg';
// ./Concept
// import ConceptComingSoon from '../assets/Images/Concept/ComingSoon.jpg';
// import ConceptCreateActivities from '../assets/Images/Concept/CreateActivities.jpg';
// import ConceptLocalsAndInternationals from '../assets/Images/Concept/LocalsAndInternationals.jpg';
// import ConceptNeverAlone from '../assets/Images/Concept/NeverAlone.jpg';
// import ConceptPrivateAdress from '../assets/Images/Concept/PrivateAdress.jpg';
// import ConceptRealUsers from '../assets/Images/Concept/RealUsers.jpg';
// ./Emoji
// import EmojiAraidEmoji from '../assets/Images/Emoji/AraidEmoji.jpg';
import EmojiSourire from '../assets/Images/Emoji/sourire.png';
// ./General
import GeneralLogoSocializus from '../assets/Images/General/LogoSocializus.png';
import GeneralSettingsAnimated from '../assets/Images/General/SettingsAnimated.gif';
import GeneralSplash from '../assets/Images/General/Splash.png';
// ./Home
import HomeFluoParty from '../assets/Images/Home/FluoParty.jpg';
import HomeGroupApero from '../assets/Images/Home/GroupApero.jpg';
import HomeHalloweenParty from '../assets/Images/Home/HalloweenParty.jpg';
import HomeHomePageBR from '../assets/Images/Home/HomePageBR.png';
import HomeLiveConcert from '../assets/Images/Home/LiveConcert.png';
import HomeNumberParty from '../assets/Images/Home/NumberParty.jpg';
import HomePicnic from '../assets/Images/Home/GroupPicnic.jpg'; // Change name to avoid conflict of "Conflict: Multiple assets emit different content to the same filename assets/images"
import HomeSoapParty from '../assets/Images/Home/SoapParty.jpg';
// import HomeButtonWorldStart from '../assets/Images/Home/ButtonWorldStart.png';
import ApproximateLocation from '../assets/Images/Maps/ApproximateLocation.png'
import ExactLocation from '../assets/Images/Maps/ExactLocation.png'
import { ImageSourcePropType } from 'react-native';


interface ImagesInterface {
  // Navbar/BlackAndWhite
  // NavbarBlackAndWhiteBell?: string;
  // NavbarBlackAndWhiteCalendarBottom?: string;
  // NavbarBlackAndWhiteConcept?: string;
  // NavbarBlackAndWhiteContactUs?: string;
  // NavbarBlackAndWhiteMap?: string;
  // NavbarBlackAndWhiteMembersBottom?: string;
  // NavbarBlackAndWhiteMessenger?: string;
  // NavbarBlackAndWhiteNews?: string;
  // Navbar/Colors
  // NavbarColorsCalendarBottom?: string;
  // NavbarColorsConcept?: string;
  // NavbarColorsContactUs?: string;
  // NavbarColorsMap?: string;
  // NavbarColorsMembersBottom?: string;
  // NavbarColorsMessenger?: string;
  // NavbarColorsNews?: string;
  // Images
  // ImagesPaste: string;
  // Images/Backgrounds
  BackgroundsGroupSelfieFriends: string;
  // Images/Concept
  ConceptComingSoon?: string;
  ConceptCreateActivities?: string;
  ConceptLocalsAndInternationals?: string;
  ConceptNeverAlone?: string;
  ConceptPrivateAdress?: string;
  ConceptRealUsers?: string;
  // Images/Emoji
  EmojiAraidEmoji?: string;
  EmojiSourire: string;
  // Images/General
  GeneralLogoSocializus: string;
  GeneralSettingsAnimated: string;
  GeneralSplash: string;
  // Images/Home
  HomeFluoParty: string;
  HomeGroupApero: string;
  HomeHalloweenParty: string;
  HomeHomePageBR: string;
  HomeLiveConcert: string;
  HomeNumberParty: string;
  HomePicnic: string;
  HomeSoapParty: string;
  // HomeButtonWorldStart?: string;
  ApproximateLocation?: ImageSourcePropType;
  ExactLocation?: ImageSourcePropType
}

const Images: ImagesInterface = {
  // Navbar/BlackAndWhite
  // NavbarBlackAndWhiteBell,
  // NavbarBlackAndWhiteCalendarBottom,
  // NavbarBlackAndWhiteConcept,
  // NavbarBlackAndWhiteContactUs,
  // NavbarBlackAndWhiteMap,
  // NavbarBlackAndWhiteMembersBottom,
  // NavbarBlackAndWhiteMessenger,
  // NavbarBlackAndWhiteNews,
  // Navbar/Colors
  // NavbarColorsCalendarBottom,
  // NavbarColorsConcept,
  // NavbarColorsContactUs,
  // NavbarColorsMap,
  // NavbarColorsMembersBottom,
  // NavbarColorsMessenger,
  // NavbarColorsNews,
  // Images
  // ImagesPaste,
  // Images/Backgrounds
  BackgroundsGroupSelfieFriends,
  // Images/Concept (optional)
  // ConceptComingSoon,
  // ConceptCreateActivities,
  // ConceptLocalsAndInternationals,
  // ConceptNeverAlone,
  // ConceptPrivateAdress,
  // ConceptRealUsers,
  // Images/Emoji
  // EmojiAraidEmoji,
  EmojiSourire,
  // Images/General
  GeneralLogoSocializus,
  GeneralSettingsAnimated,
  GeneralSplash,
  // Images/Home
  HomeFluoParty,
  HomeGroupApero,
  HomeHalloweenParty,
  HomeHomePageBR,
  HomeLiveConcert,
  HomeNumberParty,
  HomePicnic,
  HomeSoapParty,
  // HomeButtonWorldStart,
 ApproximateLocation,
 ExactLocation
};

export default Images;

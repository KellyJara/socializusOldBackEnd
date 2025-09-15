import React from 'react';
import { Platform, Pressable, Text, View } from 'react-native';


// Import Contexts
import {useSelector} from 'react-redux';

// Import Vectors
import { RootState } from '../../../redux/Store';

// Import Styles
import StylesAndroid from '../ActivityDetailsOnlinePopupButton/Styles/Android';
import StylesIos from '../ActivityDetailsOnlinePopupButton/Styles/Ios';

const getStyles = () => {
  if (Platform.OS === "ios") {
    return StylesIos;
  } else {
    return StylesAndroid;
  }
};
const styles = getStyles();

// TypeScript interfaces
interface JoinOrCopyButtonProps {
    buttonType: string;
    clicked?: boolean;
    onPress: () => void;
}

const JoinOrCopyButton: React.FC<JoinOrCopyButtonProps> = ({ buttonType, clicked=false, onPress }) => {
    // Contexts
    const {translations} = useSelector((state: RootState) => state.language);

    return (
        <Pressable onPress={onPress} style={styles.buttonContainer}>
          {buttonType === "copy" ? (
              <>
                  <Text style={styles.icon}>{"📋"}</Text>
                  <Text style={{fontStyle: clicked ? "italic" : "normal", flexGrow: 8, textAlign: 'center'}}>{clicked ? translations.JsonActivityPages.JsonActivityScreen.JsonActivityDetailsOnlineScreen.JsonDetailsOnlineScreenLinkCopied : translations.JsonActivityPages.JsonActivityScreen.JsonActivityDetailsOnlineScreen.JsonDetailsOnlineScreenCopyLink}</Text>
                  <Text style={styles.icon}>{" "}</Text>
              </>
          ) : (
              <>
                  <Text style={styles.icon}>{"🌐"}</Text>
                  <View style={styles.joinTexts}>
                    <Text style={{fontWeight: 'bold', textAlign: 'center'}}>{translations.JsonActivityPages.JsonActivityScreen.JsonActivityDetailsOnlineScreen.JsonDetailsOnlineScreenJoinActivity}</Text>
                    <Text style={{fontSize: 10, textAlign: 'center'}}>{translations.JsonActivityPages.JsonActivityScreen.JsonActivityDetailsOnlineScreen.JsonDetailsOnlineScreenQuitApp}</Text>
                  </View>
                  <Text style={styles.icon}>{" "}</Text>
              </>
          )}
        </Pressable>
    );
};

export default JoinOrCopyButton;
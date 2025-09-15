// Import Modules
import React, { ReactNode } from "react";
import { Modal, Pressable, StyleSheet, View, ViewStyle } from "react-native";

// Import Vectors (icons)
import { Vectors } from "../../../../constants/Vectors";

interface MyModalProps {
    modalVisible: boolean;
    onClose: () => void;
    children: ReactNode;
    w: number | string;
    h?: number | string;
    jC?: ViewStyle['justifyContent'];
    animation?: "none" | "slide" | "fade";
    bgC?: string;
    crossView?: boolean;
    bR?: number;
    pad?: number;
    padBot?: number;
    top?: number;
    right?: number;
    bottom?: number;
    left?: number;
    borderColor?: string;
}

const MyModal: React.FC<MyModalProps> = ({
    modalVisible,
    onClose,
    children,
    w,
    h = 'auto',
    jC = 'center',
    animation = 'fade',
    bgC = 'white',
    crossView = true,
    bR = 0,
    pad = 50,
    padBot = 50,
    top = 0,
    right = 0,
    bottom = 0,
    left = 0,
    borderColor,
}) => {

    const styles = StyleSheet.create({
        container: {
            flex: 1,
            justifyContent: jC,
            alignItems: 'center',
            padding: pad,
            elevation: 10,
            top: top,
            right: right,
            bottom: bottom,
            left: left,
            
        } as ViewStyle,
        modal: {
            width: w,
            height: h,
            justifyContent: 'center',
            alignItems: 'center',
            backgroundColor: bgC,
            gap: 20,
            padding: 10,
            borderRadius: bR,
            boxShadow: '0 4px 8px 0 rgba(0, 0, 0, 0.2)',
            paddingBottom: padBot,
            borderColor: borderColor,  // Utilisation de borderColor
            borderWidth: borderColor ? 8 : 0,
        } as ViewStyle,
        close: {
            alignSelf: 'flex-end',
        } as ViewStyle,
    });

    return (
        <Modal
            animationType={animation}
            transparent={true}
            visible={modalVisible}
            onRequestClose={onClose}
        >
            <View style={styles.container}>
                <View style={styles.modal}>
                    {crossView && (
                        <Pressable onPress={onClose} style={styles.close}>
                            <Vectors.CloseSignGreen width={30} height={30} />
                        </Pressable>
                    )}
                    {children}
                </View>
            </View>
        </Modal>
    );
};

export default MyModal;

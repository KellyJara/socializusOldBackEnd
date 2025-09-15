// 🇫🇷 Press a button (FrameFigma031,FrameFigma032A ,FrameFigma042)
// 🇬🇧 Press a button (FrameFigma031,FrameFigma032A,FrameFigma042)

import React from 'react';
import { Pressable, StyleSheet, Text, TextStyle, View, ViewStyle } from 'react-native';

interface MyButtonPressProps {
    cb?: () => void;
    text: string;
    txtCol: string;
    txtS: number;
    txtFW: string | "normal" | "bold";
    alignItems?: string;
    w: number;
    h: number;
    bgC: string;
    br: number;
    pad?: number;
    b?: number;
    disabled?: boolean;
    bC?: string;
    Icon?: React.FC<{ width: number; height: number; viewBox?: string }> | null;
    wIcon?: number;
    hIcon?: number;
    viewBox?: string;
    textAlign? : string;
}

const MyButtonPress: React.FC<MyButtonPressProps> = ({
    cb,
    text,
    txtCol,
    txtS,
    txtFW,
    w,
    h,
    bgC,
    br,
    pad = 0,
    b = 0,
    disabled = false,
    bC = '',
    Icon = null,
    wIcon = 30,
    hIcon = 30,
    textAlign,
    viewBox,
}) => {
    const styles = StyleSheet.create({
        button: {
            justifyContent: 'center',
            alignItems: 'center',
            backgroundColor: bgC,
            borderWidth: b,
            borderColor: bC,
            borderRadius: br,
            width: w,
            height: h,
            padding: pad,
        } as ViewStyle,
        content: {
            justifyContent: 'center',
            alignItems: 'center',
            flexDirection: 'row',
        } as ViewStyle,
        text: {
            fontSize: txtS,
            color: txtCol,
            fontWeight: txtFW,
            marginRight: Icon ? 10 : 0,
            textAlign: textAlign,
        } as TextStyle,
    });
    
    return (
        <Pressable style={styles.button} onPress={cb} disabled={disabled}>
            <View style={styles.content}>
                <Text style={styles.text} selectable={false}>{text}</Text>
                {Icon ? (viewBox ? <Icon width={wIcon} height={hIcon} viewBox={viewBox} /> : <Icon width={wIcon} height={hIcon} />): null}
            </View>
        </Pressable>
    );
};

export default MyButtonPress;

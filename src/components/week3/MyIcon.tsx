import { StatusBar } from "expo-status-bar";
import React from "react";
import { FontAwesome6 } from '@react-native-vector-icons/fontawesome6';
import { Text,  View } from "react-native";
export default function MyIcon(props:any) {
  return (
    <View style={{ flex: 1 , alignItems : "center"  }}>
      <FontAwesome6 name={ props.name } size={ props.size } color={ props.color } iconStyle="solid" />
      <Text>{ props.title }</Text>
    </View>
  );
}

import { Platform, StyleSheet, View, Button, Alert, TextInput } from 'react-native';
import * as SMS from 'expo-sms';
import {Link} from 'expo-router';
import { useState } from 'react';

export default function HomeScreen() {
  const id = ['0123456789', '9876543210'];
  const [text, onChangeText] = useState("Hello!");

  function askToSend(){
    Alert.alert("SmS Send", "Send: "+id, [
      {
        text:"Cancel",
      },
      {
        text: "OK", onPress:()=>handlePressButtonAsync()
      }
    ])
  }

  async function handlePressButtonAsync(){
    const { result } = await SMS.sendSMSAsync(
      id,
      text,
      {
        attachments: {
          uri: 'https://lms.latrobe.edu.au/theme/image.php/latrobe/theme_latrobe/1770070504/logo-white',
          mimeType: 'image/png',
          filename: 'myfile.png',
        },
      }
    );
    if (result === "sent") {
      alert("sent");
    } else {
      alert("Error: check balance or check phone")
    }
  }

  return (
    <View style = {styles.header}>
      <View style = {styles.containerRow}>
        <Button title="send" onPress={()=>askToSend()}/>
      
        <Link href="./contacts" asChild>
          <Button title='Contacts'></Button>
        </Link>
      </View>

      <TextInput
        onChangeText={onChangeText}
        value={text}
        style={{backgroundColor:"white"}}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  header: {
    padding: 40
  },
  containerRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 0,
  }
});

import { Link, useLocalSearchParams } from 'expo-router';
import * as SMS from 'expo-sms';
import { useState } from 'react';
import { Alert, Button, StyleSheet, TextInput, View } from 'react-native';

export default function HomeScreen() {
  const {id} = useLocalSearchParams<{id: ["123456789", "987654321"]}>();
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

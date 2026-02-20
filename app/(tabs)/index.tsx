import { Platform, StyleSheet, View, Button, Alert } from 'react-native';
import * as SMS from 'expo-sms';

export default function HomeScreen() {
  const id = ['0123456789', '9876543210'];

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
      'My sample HelloWorld message',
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
      </View>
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

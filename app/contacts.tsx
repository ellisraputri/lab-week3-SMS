import * as Contacts from 'expo-contacts';
import { Link, router } from "expo-router";
import React, { useEffect, useState } from "react";
import { Button, FlatList, StyleSheet, Text, TouchableHighlight, View } from "react-native";
import { SafeAreaProvider, SafeAreaView } from "react-native-safe-area-context";


export default function ContactScreen(){
    const [contactdb, setContactdb] = useState(Array<Contacts.Contact>)
    let tmp;
    type ItemData = {
        firstName: string;
        lastName: string;
        phoneNo: string;
    }

    function onPress(item:Contacts.Contact) {
        tmp = item.phoneNumbers?.at(0)?.number;
        if(tmp !== undefined){
            router.setParams({id: tmp})
        }else {}
    }

    useEffect(()=>{
        (async()=>{
            const {status} = await Contacts.requestPermissionsAsync();
            if(status === "granted"){
                const {data} = await Contacts.getContactsAsync({
                    fields: [Contacts.Fields.PhoneNumbers],
                });
                if(data.length>0){
                    const contact = data[3];
                    setContactdb(data);
                }
            }
        })();        
    }, []);

    return (
        <SafeAreaProvider>
            <SafeAreaView style={styles.container}>
                <Link href="/(tabs)" asChild>
                    <Button title="Index(back)"></Button>
                </Link>

                <FlatList
                    data={contactdb}
                    renderItem={({item, separators})=>{
                        return (
                        <TouchableHighlight
                            key={item.phoneNumbers?.at(0)?.number}
                            onPress={()=>onPress(item)}
                            onHideUnderlay={separators.unhighlight}
                            onShowUnderlay={separators.highlight}
                        >
                            <View style={{backgroundColor: "white", padding:10}}>
                                <Link 
                                    href={{pathname:"/(tabs)",
                                        params:{id: (item.phoneNumbers?.at(0)?.number as string)}}
                                    }>
                                    <Text>
                                        {item.firstName}
                                        {item.lastName}
                                        {item.phoneNumbers?.at(0)?.number}
                                    </Text>
                                </Link>
                            </View>

                        </TouchableHighlight>
                        );
                    }}
                />
            </SafeAreaView>
        </SafeAreaProvider>
    )
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor:"#fff",
        alignItems: "center",
        justifyContent: "center",
        padding:40
    }
})
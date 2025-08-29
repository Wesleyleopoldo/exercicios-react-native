import React, { useState } from "react";
import { View, Text, TouchableOpacity } from "react-native";
import { styles } from "./styles";

export default function BtnState() {
    const [nome, setNome] = useState("Contoso");
    return (
        <View style={styles.container}>
            <TouchableOpacity style={styles.btn}>
                <Text style={styles.btnText}>Alterar Nome</Text>
            </TouchableOpacity>

            <Text>{nome}</Text>
        </View>
    );
}
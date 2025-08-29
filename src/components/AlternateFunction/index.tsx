import React, { useState } from "react";
import { View, Text, TouchableOpacity, TextInput } from "react-native";
import { styles } from "./styles";

export default function AlternateFunction() {
    const [nome, setNome] = useState("");
    const [input, setInput] = useState("");

    function alterarNome() {
        setNome(input);
        setInput("");
    }

    return (
        <View style={styles.container}>

            <TextInput 
                style={styles.input}
                placeholder="Digite o novo nome..."
                value={input}
                onChangeText={(texto) => setInput(texto)}
            />

            <TouchableOpacity style={styles.btn} onPress={alterarNome}>
                <Text style={styles.btnText}>Alterar Nome</Text>
            </TouchableOpacity>

            <Text>{nome}</Text>
        </View>
    );
}
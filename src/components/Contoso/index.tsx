import { StatusBar } from 'expo-status-bar';
import React, { useState } from "react";
import { Text, View } from 'react-native';
import { styles } from './styles';

export default function Contoso() {
  const [nome, setNome] = useState("Contoso");
  return (
    <View style={styles.container}>
      <Text style={styles.titulo}>{nome}</Text>
      <StatusBar style="auto" />
    </View>
  );
}
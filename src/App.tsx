import { StatusBar } from 'expo-status-bar';
import React, { useState } from "react";
import { StyleSheet, Text, View } from 'react-native';
import Contoso from './components/Contoso';
import BtnState from './components/BtnState';
import AlternateFunction from './components/AlternateFunction';

export default function App() {
  return (
    <AlternateFunction />
  );
}
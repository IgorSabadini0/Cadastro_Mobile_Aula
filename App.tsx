import { StatusBar } from 'expo-status-bar';
import { StyleSheet, TextInput, Text, View } from 'react-native';
import styles from "./styles";
import { useState } from 'react';

export default function CadastroAluno() {

  const [nome, setNome] = useState("");
  const [curso, setCurso] = useState("");
  const [telefone, setTelefone] = useState("");
  const [dataNa, setDataNa] = useState("");
  return (
    <View>
      <Text>Cadastro de Alunos</Text>

      <TextInput
        placeholder="Nome"
        value={nome}
        onChangeText={setNome}
      />

    </View>


  );
}
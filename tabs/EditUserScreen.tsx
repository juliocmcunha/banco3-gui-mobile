import { NativeStackScreenProps } from "@react-navigation/native-stack";
import React, { useContext, useState } from "react";
import { Button, Text, TextInput, View } from "react-native";
import { RootStackParamList } from "../App";
import { AuthContext } from "../AuthContext";

type Props = NativeStackScreenProps<RootStackParamList, "EditUser">;

const EditUserScreen: React.FC<Props> = ({ navigation }) => {
  const { client, updateUser } = useContext(AuthContext);

  const [nome, setNome] = useState(client?.nome ?? "");
  const [email, setEmail] = useState(client?.email ?? "");
  const [cpf, setCpf] = useState(client?.cpf ?? "");

  const handleUpdate = async () => {
    await updateUser({ nome, email, cpf });
    navigation.goBack();
  };

  return (
    <View style={{ padding: 20 }}>
      <Text style={{ fontSize: 26 }}>Editar Perfil</Text>

      <TextInput
        placeholder="Nome"
        value={nome}
        onChangeText={setNome}
        style={{ borderWidth: 1, padding: 10, marginBottom: 10 }}
      />

      <TextInput
        placeholder="Email"
        value={email}
        onChangeText={setEmail}
        style={{ borderWidth: 1, padding: 10, marginBottom: 10 }}
      />

      <TextInput
        placeholder="CPF"
        value={cpf}
        onChangeText={setCpf}
        style={{ borderWidth: 1, padding: 10, marginBottom: 10 }}
      />

      <Button title="Salvar" onPress={handleUpdate} />
    </View>
  );
};

export default EditUserScreen;

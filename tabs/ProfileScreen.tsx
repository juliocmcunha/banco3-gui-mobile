import { NativeStackScreenProps } from "@react-navigation/native-stack";
import React, { useContext } from "react";
import { Button, Text, View } from "react-native";
import { RootStackParamList } from "../App";
import { AuthContext } from "../AuthContext";

type Props = NativeStackScreenProps<RootStackParamList, "Profile">;

const ProfileScreen: React.FC<Props> = ({ navigation }) => {
  const { client } = useContext(AuthContext);

  if (!client) return null;

  return (
    <View style={{ padding: 20 }}>
      <Text style={{ fontSize: 28 }}>Perfil</Text>

      <Text>Nome: {client.nome}</Text>
      <Text>Email: {client.email}</Text>
      <Text>CPF: {client.cpf}</Text>
      <Text>Idade: {client.idade}</Text>
      <Text>Dinheiro: R$ {client.dinheiro}</Text>

      <Button title="Editar Perfil" onPress={() => navigation.navigate("EditUser")} />
    </View>
  );
};

export default ProfileScreen;

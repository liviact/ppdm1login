
import React, { useState } from 'react';
import {
  View, Text, TextInput, TouchableOpacity, StyleSheet, Alert,
  ImageBackground
} from 'react-native';

export default function App() {
  const [email, setEmail] = useState();
  const [senha, setSenha] = useState();
  const realizarLogin = () => {
    if (email === '' || senha === '') {
      Alert.alert("Preencha todos os campos!")
    } else {
      Alert.alert("Bem-vindo(a)" + email)
    }
  }
  return (
    <ImageBackground
    source={{uri:('https://i.pinimg.com/736x/2a/c6/4b/2ac64baae17e94f9d1e7735c29342435.jpg')}}
    resizeMode='cover'
    style={styles.fundo}>
    <View style={styles.container}>
      <Text style={styles.titulo}>ÁREA DE LOGIN</Text>
      <TextInput placeholder="Digite seu e-mail"
        style={styles.input}
        onChangeText={setEmail}
        keyboardType='email-adress'
      />
      <TextInput
        placeholder="Digite sua senha"
        style={styles.input}
        secureTextEntrv={true}
        onChangeText={setSenha}
      /><TouchableOpacity
        style={styles.botao}
        onPress={realizarLogin}>
        <Text style={styles.textoBotao}>Confirmar</Text>

      </TouchableOpacity>
      <Text style={styles.forgotPasswd}>Esqueci minha senha</Text>
    </View>
   </ImageBackground>
  )
}

const styles = StyleSheet.create({
  container: {
    width: '70%',
    height:'50%',
    backgroundColor: '#88b0e164', /* camelCase*/
    alignItems: 'center',
    justifyContent: 'center',
    padding: 20,

  },
fundo:{
   flex:1,
   justifyContent:'center',
   alignItems:'center'

},
forgotPasswd:{
  fontWeight: 'bold',
  paddingTop: 10,
  color: '#230552',
  textDecorationLine: 'underline',
  textAlign: 'center'
},

  titulo: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 30,
    textAlign: 'center',
    color: 'rgb(9, 7, 127)'

  },
  input: {
    backgroundColor: '#fff',
    borderBottomWidth: 1,
    borderBottomColor: '#000',
    marginBottom: 20,
    padding: 15,
    borderRadius: 5
  },
  botao: {
    backgroundColor: '#0f27b1',
    padding: 15,
    borderRadius: 10,
    marginTop: 10,
  },
  textoBotao: {
    color:'#fff',
    textAlign:'center',
    fontWeight:'bold',
    fontSize: 15

  }
});

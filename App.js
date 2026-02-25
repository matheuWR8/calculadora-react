import { StatusBar } from 'expo-status-bar';
import { cacheSignal, useState } from 'react';
import { Alert, StyleSheet, Text, TextInput, TouchableOpacity, View, Image } from 'react-native';
import styles from './style';
import iconeCalculadora from './assets/calculadora.png';
import Entypo from '@expo/vector-icons/Entypo';
import MaterialCommunityIcons from '@expo/vector-icons/MaterialCommunityIcons';
import FontAwesome from '@expo/vector-icons/FontAwesome';
import AntDesign from '@expo/vector-icons/AntDesign';

export default function App() {
  const [valor1, setValor1] = useState(0);
  const [valor2, setValor2] = useState(0);
  const [resultado, setResultado] = useState(0);

  function somar() {

    if (valor1 == "" || valor2 == "") {
      Alert.alert("Preencha os campos.");
      return;
    }
    let v1 = Number.parseFloat(valor1.replace(',', '.'));
    let v2 = Number.parseFloat(valor2.replace(',', '.'));

    setResultado(v1 + v2);
  }

  function subtrair() {

    if (valor1 == "" || valor2 == "") {
      Alert.alert("Preencha os campos.");
      return;
    }
    let v1 = Number.parseFloat(valor1.replace(',', '.'));
    let v2 = Number.parseFloat(valor2.replace(',', '.'));

    setResultado(v1 - v2);
  }

  function multiplicar() {

    if (valor1 == "" || valor2 == "") {
      Alert.alert("Preencha os campos.");
      return;
    }
    let v1 = Number.parseFloat(valor1.replace(',', '.'));
    let v2 = Number.parseFloat(valor2.replace(',', '.'));

    setResultado(v1 * v2);
  }

  function dividir() {

    if (valor1 == "" || valor2 == "") {
      Alert.alert("Preencha os campos.");
      return;
    }

    let v1 = Number.parseFloat(valor1.replace(',', '.'));
    let v2 = Number.parseFloat(valor2.replace(',', '.'));

    setResultado(v1 / v2);
  }

  
  function potenciacao() {

    if (valor1 == "" || valor2 == "") {
      Alert.alert("Preencha os campos.");
      return;
    }

    let v1 = Number.parseFloat(valor1.replace(',', '.'));
    let v2 = Number.parseFloat(valor2.replace(',', '.'));

    if (v2 == 0) {
      Alert.alert("Não se pode dividir por zero.");
      return;
    }

    setResultado(v1 ** v2);
  }

  function limparCampos() {
    setValor1(0);
    setValor2(0);
    setResultado(0)
  }

  return (
    <View style={styles.container}>

      <Image source={iconeCalculadora} style={styles.imagem} />

      <Text style={styles.titulo}>ULTRA CALCULADORA 2000!!!!!</Text>

      <Text style={styles.labelCampo}>Valor 1</Text>
      <TextInput
        onChangeText={setValor1}
        style={styles.caixaTexto}
        keyboardType='decimal-pad'
        value={valor1}
      />

      <Text style={[styles.labelCampo]}>Valor 2</Text>
      <TextInput
        onChangeText={setValor2}
        style={styles.caixaTexto}
        keyboardType='decimal-pad'
        value={valor2}
      />

      <TouchableOpacity
        style={styles.botao}
        onPress={somar}
      >
        <Text status={styles.textoBotao}>Somar <FontAwesome name="plus-square" style={styles.icone}/></Text>
      </TouchableOpacity>

      <TouchableOpacity
        style={styles.botao}
        onPress={subtrair}
      >
        <Text status={styles.textoBotao}>Subtrair <FontAwesome name="minus-square" style={styles.icone}/></Text>
      </TouchableOpacity>

      <TouchableOpacity
        style={styles.botao}
        onPress={multiplicar}
      >
        <Text status={styles.textoBotao}>Multiplicar <Entypo name="squared-cross" style={styles.icone} /></Text>
      </TouchableOpacity>

      <TouchableOpacity
        style={styles.botao}
        onPress={dividir}
      >
        <Text status={styles.textoBotao}>Dividir <MaterialCommunityIcons name="division-box" style={styles.icone}/></Text>
      </TouchableOpacity>

      <TouchableOpacity
        style={styles.botao}
        onPress={potenciacao}
      >
        <Text status={styles.textoBotao}>Potenciação <MaterialCommunityIcons name="exponent-box" style={styles.icone}/></Text>
      </TouchableOpacity>

      <TouchableOpacity
        style={styles.botao}
        onPress={limparCampos}
      >
        <Text status={styles.textoBotao}>Limpar campos <AntDesign name="clear" style={styles.icone} /></Text>
      </TouchableOpacity>

      <Text style={styles.resultado}>
        Resultado: {resultado}
      </Text>


      <StatusBar style="auto" />
    </View>
  );
}


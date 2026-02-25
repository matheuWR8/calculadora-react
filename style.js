import { StyleSheet } from "react-native";


const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    alignItems: 'center',
    justifyContent: 'center',
  },
  titulo: {
    fontSize: 35,
    textAlign: 'center',

  },
  labelCampo: {
    fontSize: 25,
    marginTop: 20,
    color: "#FAA"
  },
  complementoCampo2: {
    color: "#AAF"
  },
  caixaTexto: {
    fontSize: 25,
    width: "70%",
    borderBottomWidth: 2,
    borderBottomColor: "#4d613dff",
    textAlign: 'center',

  },
  botao: {
    width: "70%",
    alignItems: 'center',
    marginTop: 10,
    backgroundColor: "#e5ff00ff",
    height: 30,
    borderRadius: 10,
    justifyContent: 'center',
  },
  resultado: {
    fontSize: 30,
    marginTop: 20,
    color: "#096900ff"
  },
  textoBotao: {
    fontSize: 30,
    color: "#ff0000ff",
  },
  imagem: {
    width: 140,
    height: 140,
    resizeMode: 'center', 
  },
  icone: {
    fontSize: 25,
  }
});


export default styles;
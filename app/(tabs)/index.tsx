import { Checkbox } from 'expo-checkbox';
import React, { useState } from "react";
import { StyleSheet, Text, TextInput, View } from "react-native";

export default function Index() {
  const [valorHora, setValorHora] = useState(0.0);
  const [quantHorasTrabalhadas, setQuantHorasTrabalhadas] = useState(0);
  const [valeTransporte, setValeTransporte] = useState(false);
  const [deducao, setDeducao] = useState(0.0);
  let salarioBruto = parseFloat((valorHora * quantHorasTrabalhadas).toFixed(2));
  let descontoINSS = 0.0;
  let descontoIRPF = 0.0;
  const descontoValeTransporte = valeTransporte ? salarioBruto * 0.06 : 0;

  if (salarioBruto <= 1320.00) {
    descontoINSS = salarioBruto * 0.075;
  } else if (salarioBruto <= 2571.29) {
    descontoINSS = (1320 * 0.075) + ((salarioBruto - 1320) * 0.09);
  } else if (salarioBruto <= 3856.94) {
    descontoINSS = (1320 * 0.075) + (1251.29 * 0.09) + ((salarioBruto - 2571.29) * 0.12);
  } else if (salarioBruto <= 7507.49) {
    descontoINSS = (1320 * 0.075) + (1251.29 * 0.09) + (1285.65 * 0.12) + ((salarioBruto - 3856.94) * 0.14);
  } else {
    descontoINSS = (1320 * 0.075) + (1251.29 * 0.09) + (1285.65 * 0.12) + ((Math.min(salarioBruto, 7507.49) - 3856.94) * 0.14);
  }
  let baseIRPF = salarioBruto - descontoINSS;
  if (baseIRPF <= 2112.00) {
    descontoIRPF = baseIRPF * 0.0;
  } else if (baseIRPF <= 2826.65) {
    descontoIRPF = (baseIRPF * 0.075) - 158.40;
  } else if (baseIRPF <= 3751.06) {
    descontoIRPF = (baseIRPF * 0.15) - 370.40;
  } else if (baseIRPF <= 4664.68) {
    descontoIRPF = (baseIRPF * 0.225) - 651.73;
  } else {
    descontoIRPF = (baseIRPF * 0.275) - 884.96;
  }
  descontoIRPF = Math.max(0, descontoIRPF);
  let salarioLiquido = (salarioBruto - descontoINSS - descontoIRPF - descontoValeTransporte - deducao);
  return (
    <View style={styles.mainView}>
      <Text style={styles.title}>Calculo Trabalhista</Text>
      <Text>Valor da hora: </Text>
      <TextInput keyboardType="numeric" style={styles.input} onChangeText={(e) => setValorHora(parseFloat(e) || 0)} />
      <Text>Quantidade de horas trabalhadas: </Text>
      <TextInput keyboardType="numeric" style={styles.input} onChangeText={(e) => setQuantHorasTrabalhadas(parseInt(e) || 0)} />
      <Text>Tem vale transporte: </Text>
      <Checkbox value={valeTransporte} onValueChange={setValeTransporte} color={valeTransporte ? '#4630EB' : undefined}/>
      <Text>Outras Deduções: </Text>
      <TextInput keyboardType="numeric" style={styles.input} onChangeText={(e) => setDeducao(parseFloat(e) || 0)} />
      <Text>Salário Bruto: R${salarioBruto}</Text>
      <Text>Desconto INSS: -R${descontoINSS.toFixed(2)}</Text>
      <Text>Desconto IRPF: -R${descontoIRPF.toFixed(2)}</Text>
      <Text>Desconto Vale Transporte: -R${descontoValeTransporte.toFixed(2)}</Text>
      <Text>Outras Deduções: -R${deducao.toFixed(2)}</Text>
      <Text>Salário Líquido: R${salarioLiquido.toFixed(2)}</Text>
    </View>
  );
}
const styles = StyleSheet.create({
  mainView: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    fontFamily: 'Comic Sans MS'
  },
  title: {
    fontFamily: 'Arial',
    fontSize: 45,
    fontWeight: "bold"
  },
  input: {
    height: 40,
    margin: 12,
    borderWidth: 1,
    padding: 10,
  },
});
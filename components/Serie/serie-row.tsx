import { StyleSheet, Text, View } from "react-native";

export default function SerieRow() {
  return (
    <View style={styles.row}>
      <View style={styles.colNome}>
        <Text style={styles.title}>Nome</Text>
      </View>

      <View style={styles.colPequena}>
        <Text style={styles.title}>Carga</Text>
      </View>

      <View style={styles.colPequena}>
        <Text style={styles.title}>Reps{"\n"}Duração</Text>
      </View>

      <View style={styles.colPequena}>
        <Text style={styles.title}>Completo</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: "row",
    backgroundColor: '#e6bf40ff',
    borderTopLeftRadius: 8,
    borderTopRightRadius: 8,
    paddingVertical: 8,
    paddingHorizontal: 16,
    alignItems: "center", // 🔥 melhor que alignContent aqui
    gap: 2
  },
   colNome: {
    flex: 1.5, // 🔥 ocupa o dobro das pequenas
    alignItems: "flex-start"
  },

  colMedia: {
    flex: 1.5,
    alignItems: "center",
  },

  colPequena: {
    flex: 1,
    alignItems: "center",
  },

  title: {
    color: "#FFF",
    fontSize: 15,
    fontWeight: "600",
    textAlign: "center",
    
  },
});
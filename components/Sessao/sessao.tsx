import React, { useState } from "react";
import { StyleSheet, View } from "react-native";
import AccordionView from "../Bloco";
import SerieRow from "../Serie/serie-row";

export default function SessionView() {
  const [completed, setCompleted] = useState(false);

  return (
    <View style={styles.container}>

      <SerieRow/>
      <AccordionView/>
      
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    
    justifyContent: "center"
  },
  title: {
    fontSize: 24,
    fontWeight: "bold",
    marginBottom: 20
  },
  exercise: {
    fontSize: 18,
    marginBottom: 10
  },
  set: {
    padding: 15,
    backgroundColor: "#ddd",
    borderRadius: 8
  },
  completed: {
    backgroundColor: "#8BC34A"
  }
});
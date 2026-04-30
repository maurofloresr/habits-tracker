import { Text, View, StyleSheet } from "react-native";
import BaseGoalCard from "./BaseGoalCard";
import TYPOGRAPHY from "../../constants/typography";

export default function CumulativeGoalCard() {
  return (
    <BaseGoalCard>
      <View style={styles.container}>

        <View style={styles.valueLabels}>
          <Text style={styles.currentValue}>6 books</Text>
          <Text style={styles.targetValue}>25 books</Text>
        </View>

        <View style={styles.progressTrack}>
          <View style={styles.progressFill} />
        </View>

      </View>
    </BaseGoalCard>
  );
}

const styles = StyleSheet.create({

  container: {
    marginTop: 4
  },

  valueLabels:{
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 6
  },

  currentValue: {
    ...TYPOGRAPHY.body,
    fontWeight: "500",
    color: "#5A6B67"
  },

  targetValue: {
    ...TYPOGRAPHY.body,
    fontWeight: "500",
    color: "#5A6B67"
  },

  progressTrack: {
    width: "100%",
    height: 6,
    backgroundColor: "#E8E4DA",
    borderRadius: 999,
    overflow: "hidden"
  },

  progressFill: {
    height: "100%",
    width: "50%", // después será dinámico
    backgroundColor: "#125B49",
    borderRadius: 999
  }

});
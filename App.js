import { Pressable, Text, StyleSheet, View } from "react-native";
import CreateGoalFlow from "./src/screens/CreateGoalFlow";
import WeekGoalCard from "./src/components/goalCard/WeekGoalCard";
import BaseGoalCard from "./src/components/goalCard/BaseGoalCard";
import CumulativeGoalCard from "./src/components/goalCard/CumulativeGoalCard";


export default function App() {
  return (
    <View style={styles.body}>
      
    {/* <WeekGoalCard/> */}
    {/* <BaseGoalCard/> */}
    <CumulativeGoalCard/>
      

    </View>
  );
}

const styles = StyleSheet.create({
    body: {
      flex: 1,
      backgroundColor: "#FCF6EB",
      alignItems: "center",
      marginTop: 50, /* ! SE DEBE ARREGLAR!! */
    }
});
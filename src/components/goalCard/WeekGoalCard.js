import { View, Text, StyleSheet } from "react-native";
import BaseGoalCard from "./BaseGoalCard";
import { useState } from "react";
import COLORS from "../../constants/colors.js";


export default function WeekGoalCard(){

    const [days, setDays] = useState([false, false, false, false, false, false, false])

    return(

        <BaseGoalCard >
        

        <View  style={styles.weekContainer}  >
            {/* {days.map((i) => 
                <Text>chau</Text>
            )} */}

            <View style={[styles.weekDay, styles.completed]} />
            <View style={[styles.weekDay, styles.completed]} />
            <View style={[styles.weekDay, styles.missed]} />
            <View style={[styles.weekDay, styles.missed]} />
            <View style={[styles.weekDay, styles.completed]} />
            <View style={[styles.weekDay, styles.future]} />
            <View style={[styles.weekDay, styles.future]} />
        

        </View>
        
        </BaseGoalCard>

    );
}

const styles = StyleSheet.create({

    weekContainer: {
        flexDirection: "row", 
        width: "100 %",
        height: 30,
        justifyContent: "space-between",
        alignItems: "flex-end",
        gap: 3,
    },

    weekDay:{
        height:8,
        flex: 1,
        backgroundColor: "grey",
        margin:1,
        borderRadius: 3,
    },

    completed:{
        backgroundColor: COLORS.primary,
    },

    missed:{
        backgroundColor: COLORS.missed,
    },

    future:{
        backgroundColor: "transparent",
        borderWidth: 1,
        borderColor: COLORS.future,
    }
});
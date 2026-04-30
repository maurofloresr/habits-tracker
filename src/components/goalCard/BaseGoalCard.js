import { Pressable, StyleSheet, View, Text } from "react-native";
import AntDesign from "@expo/vector-icons/AntDesign";
import TYPOGRAPHY from "../../constants/typography";

export default function BaseGoalCard({ children }) {
  return (
    <Pressable
      style={({ pressed }) => [styles.card, pressed && styles.pressed]}
    >
      <View style={styles.header}>
        
        <View style={styles.icon}>
          <AntDesign name="check" size={20} color="#125B49" />
        </View>

        <View style={styles.titles}>
          <Text style={styles.title} numberOfLines={2} ellipsizeMode="tail">
            meditar
          </Text>

          <Text style={styles.subtitle} numberOfLines={1} ellipsizeMode="tail">
            meditar todas las mañanas por 20 minutos
          </Text>
        </View>

        <View style={styles.checkicon}>
          <AntDesign name="check" size={14} color="white" />
        </View>

      </View>

      <View style={styles.content}>{children}</View>
    </Pressable>
  );
}

const styles = StyleSheet.create({

  card: {
    width: "90%",
    backgroundColor: "#FFFFFF",
    borderRadius: 18,

    paddingHorizontal: 16,
    paddingVertical: 16,

    marginVertical: 6,

    shadowColor: "#000",
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.08,
    shadowRadius: 6,

    elevation: 3,
  },

  pressed:{
    opacity:0.92
  },

  header:{
    flexDirection:"row",
    alignItems:"flex-start",
    marginBottom:12
  },

  icon:{
    width:40,
    height:40,
    borderRadius:999,
    justifyContent:"center",
    alignItems:"center",

    backgroundColor:"rgba(18,91,73,0.15)",
    marginRight:12
  },

  titles:{
    flex:1
  },

  title:{
    ...TYPOGRAPHY.title,
    fontSize:16,
    textTransform:"uppercase",
    marginBottom:2
  },

  subtitle:{
    ...TYPOGRAPHY.subtitle,
    fontSize:13,
    color:"#5A6B67"
  },

  checkicon:{
    width:26,
    height:26,
    borderRadius:999,
    justifyContent:"center",
    alignItems:"center",

    backgroundColor:"#125B49"
  },

  content:{
    marginTop:4,
  }

});
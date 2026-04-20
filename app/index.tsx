import MaterialIcons from "@expo/vector-icons/MaterialIcons";
import { LinearGradient } from "expo-linear-gradient";
import { useRouter } from "expo-router";
import { Image, StyleSheet, Text, TouchableOpacity } from "react-native";

export default function Index() {
  const router = useRouter();

  return (
    <LinearGradient colors={["#00457D", "#05051F"]} style={style.container}>
      <Image source={require("../assets/images/logo.png")} style={style.logo} />
      <Image
        source={require("../assets/images/weather.png")}
        style={style.centerImage}
      />
      <Text style={style.title}>Boas-vindas!</Text>
      <TouchableOpacity
        style={style.button}
        onPress={() => {
          router.push("/cities");
        }}
      >
        <Text style={style.buttonTitle}>Entrar</Text>
        <MaterialIcons name="arrow-forward" size={24} color={"#01080E"} />
      </TouchableOpacity>
    </LinearGradient>
  );
}

const style = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    gap: 64,
    paddingVertical: 79,
    paddingHorizontal: 32,
  },
  logo: {
    height: 45,
    width: 147,
  },
  centerImage: {
    width: 191,
    height: 180,
  },
  title: {
    fontSize: 25,
    color: "#ffffff",
    fontFamily: "Montserrat_400Regular",
  },
  button: {
    width: "100%",
    height: 40,
    backgroundColor: "#7693FF",
    alignItems: "center",
    justifyContent: "center",
    borderRadius: 32,
    flexDirection: "row",
    gap: 8,
  },
  buttonTitle: {
    color: "#01080E",
    fontSize: 20,
    fontFamily: "Montserrat_600SemiBold",
  },
});

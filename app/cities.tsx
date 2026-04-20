import MaterialIcons from "@expo/vector-icons/MaterialIcons";
import { LinearGradient } from "expo-linear-gradient";
import { useRouter } from "expo-router";
import React, { useEffect, useState } from "react";
import {
  Image,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";
import citiesData from "../data/cities.json";

export default function Cities() {
  const router = useRouter();

  const [search, setSearch] = useState("");
  const [filteredCities, setFilteredCities] = useState(citiesData);

  useEffect(() => {
    const newFilteredCities = citiesData.filter((city) =>
      city.city.toLocaleLowerCase().includes(search.toLowerCase()),
    );

    setFilteredCities(newFilteredCities);
  }, [search]);

  return (
    <LinearGradient colors={["#00457D", "#05051F"]} style={style.container}>
      <ScrollView>
        <View style={style.searchBarContainer}>
          <View style={style.searchBar}>
            <TextInput
              placeholder="Digite a cidade"
              placeholderTextColor={"#fff"}
              style={style.searchText}
              value={search}
              onChangeText={(value) => {
                setSearch(value);
              }}
            />
            <MaterialIcons name="search" size={18} color={"#ffffff"} />
          </View>
        </View>
        <View style={style.scrollList}>
          {filteredCities.map((city) => (
            <TouchableOpacity
              key={city.city}
              style={style.listItem}
              onPress={() => {
                router.push({
                  pathname: "/[cityName]",
                  params: { cityName: city.city },
                });
              }}
            >
              <Image
                source={require("../assets/images/sun.png")}
                style={style.sunImage}
              />
              <Text style={style.cityName}>{city.city.replace(",", " -")}</Text>
              <Text style={style.cityTemp}>{city.temp}°</Text>
            </TouchableOpacity>
          ))}
        </View>
      </ScrollView>
    </LinearGradient>
  );
}

const style = StyleSheet.create({
  container: {
    paddingVertical: 40,
    minHeight: "100%",
  },
  scrollList: {
    gap: 16,
    paddingHorizontal: 16,
    paddingBottom: 40,
  },
  searchBarContainer: {
    paddingHorizontal: 16,
    paddingBottom: 40,
  },
  searchBar: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    height: 42,
    width: "100%",
    backgroundColor: "rgba(255, 255, 255, 0.15)",
    borderRadius: 24,
    paddingHorizontal: 16,
  },
  searchText: {
    flex: 1,
    color: "#ffffff",
    fontSize: 16,
    fontFamily: "Montserrat_500Medium",
  },
  listItem: {
    height: 63,
    width: "100%",
    backgroundColor: "rgba(255, 255, 255, 0.15)",
    alignItems: "center",
    justifyContent: "space-between",
    borderRadius: 16,
    flexDirection: "row",
    paddingHorizontal: 16,
  },
  cityName: {
    color: "#ffffff",
    fontSize: 16,
    fontFamily: "Montserrat_500Medium",
  },
  cityTemp: {
    color: "#ffffff",
    fontSize: 25,
    fontFamily: "Montserrat_700Bold",
  },
  sunImage: {
    width: 32,
    height: 32,
  },
});

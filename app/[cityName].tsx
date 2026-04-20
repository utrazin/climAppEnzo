import MaterialIcons from "@expo/vector-icons/MaterialIcons";
import { LinearGradient } from "expo-linear-gradient";
import { useLocalSearchParams, useRouter } from "expo-router";
import { useEffect, useState } from "react";
import {
  Image,
  ImageSourcePropType,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";

function StatRow({
  icon,
  label,
  value,
}: {
  icon: ImageSourcePropType;
  label: string;
  value: string;
}) {
  return (
    <View style={style.stats}>
      <View style={style.statsLeft}>
        <View style={style.statsImageContainer}>
          <Image source={icon} style={style.statsImage} />
        </View>
        <Text style={style.statsText}>{label}</Text>
      </View>
      <Text style={style.statsValue}>{value}</Text>
    </View>
  );
}

function ForecastCard({
  label,
  date,
  min,
  max,
}: {
  label: string;
  date: string;
  min: number;
  max: number;
}) {
  return (
    <View style={style.nextDayContainer}>
      <View style={style.nextDayText}>
        <Text style={style.nextDay}>{label}</Text>
        <Text style={style.nextDayDate}>({date})</Text>
      </View>
      <Image
        source={require("../assets/images/sun.png")}
        style={style.nextDayImage}
      />
      <Text style={style.nextDayTemp}>
        {min}/{max}°
      </Text>
    </View>
  );
}

function transformDay(day: string) {
  const map: Record<string, string> = {
    Seg: "Segunda",
    Ter: "Terça",
    Qua: "Quarta",
    Qui: "Quinta",
    Sex: "Sexta",
    Sáb: "Sábado",
    Dom: "Domingo",
  };
  return map[day] ?? day;
}

export default function CitiesDetails() {
  const { cityName } = useLocalSearchParams<{ cityName: string }>();
  const [cityDetails, setCityDetails] = useState<any>(null);

  const handleData = async () => {
    try {
      const response = await fetch("https://climapp-api.vercel.app/api");
      const responseJSON = await response.json();

      const city = responseJSON.find((c: any) => c.city === cityName);

      setCityDetails(city);
    } catch (e) {
      console.log(e);
    }
  };

  useEffect(() => {
    handleData();
  }, []);

  const router = useRouter();

  if (!cityDetails) return null;

  return (
    <LinearGradient colors={["#00457D", "#05051F"]} style={style.container}>
      <View style={style.cityHeader}>
        <TouchableOpacity onPress={() => router.push("/cities")}>
          <MaterialIcons name="chevron-left" size={24} color="#ffffff" />
        </TouchableOpacity>
        <Text style={style.nameCity}>{cityDetails.city}</Text>
        <MaterialIcons
          name="chevron-left"
          size={24}
          style={style.invisibleIcon}
        />
      </View>

      <View style={style.infosCity}>
        <Text style={style.dateToday}>
          Hoje ({cityDetails.forecast[0].date})
        </Text>
        <View style={style.mainTemp}>
          <Image
            source={require("../assets/images/sun.png")}
            style={style.centerImage}
          />
          <Text style={style.centerTemp}>{cityDetails.temp}°</Text>
          <Text style={style.centerDescription}>{cityDetails.description}</Text>
        </View>
        <View style={style.centerStats}>
          <StatRow
            icon={require("../assets/images/water_drop.png")}
            label="Humidity:"
            value={`${cityDetails.humidity}%`}
          />
          <StatRow
            icon={require("../assets/images/device_thermostat.png")}
            label="Min/Max:"
            value={`${cityDetails.forecast[0].min}/${cityDetails.forecast[0].max}°`}
          />
        </View>
      </View>

      <View style={style.nextDays}>
        <ForecastCard
          label="Amanhã"
          date={cityDetails.forecast[1].date ?? ""}
          min={cityDetails.forecast[1].min ?? 0}
          max={cityDetails.forecast[1].max ?? 0}
        />
        <ForecastCard
          label={transformDay(cityDetails.forecast[2].weekday ?? "")}
          date={cityDetails.forecast[2].date ?? ""}
          min={cityDetails.forecast[2].min ?? 0}
          max={cityDetails.forecast[2].max ?? 0}
        />
        <ForecastCard
          label={transformDay(cityDetails.forecast[3].weekday ?? "")}
          date={cityDetails.forecast[3].date ?? ""}
          min={cityDetails.forecast[3].min ?? 0}
          max={cityDetails.forecast[3].max ?? 0}
        />
      </View>
    </LinearGradient>
  );
}

const white = "#ffffff";

const style = StyleSheet.create({
  container: {
    paddingVertical: 40,
    minHeight: "100%",
    gap: 40,
  },
  cityHeader: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingHorizontal: 16,
  },
  nameCity: {
    fontSize: 20,
    color: white,
    fontFamily: "Montserrat_600SemiBold",
    textAlign: "center",
  },
  invisibleIcon: { opacity: 0 },
  infosCity: {
    padding: 16,
    backgroundColor: "#4463D5",
    marginHorizontal: 16,
    gap: 24,
    borderRadius: 24,
  },
  dateToday: {
    fontSize: 16,
    color: white,
    fontFamily: "Montserrat_600SemiBold",
    textAlign: "center",
  },
  mainTemp: { alignItems: "center", justifyContent: "center" },
  centerImage: { width: 72, height: 72 },
  centerTemp: {
    fontSize: 43,
    fontFamily: "Montserrat_700Bold",
    color: white,
    lineHeight: 43,
  },
  centerDescription: {
    fontSize: 13,
    fontFamily: "Montserrat_400Regular",
    color: white,
    marginTop: 4,
  },
  centerStats: { gap: 8 },
  stats: {
    alignItems: "center",
    justifyContent: "space-between",
    flexDirection: "row",
  },
  statsLeft: { alignItems: "center", flexDirection: "row", gap: 8 },
  statsText: {
    fontSize: 16,
    color: white,
    fontFamily: "Montserrat_600SemiBold",
  },
  statsImage: { width: 14, height: 16 },
  statsImageContainer: {
    width: 24,
    height: 24,
    backgroundColor: white,
    borderRadius: 8,
    alignItems: "center",
    justifyContent: "center",
  },
  statsValue: {
    fontSize: 16,
    color: white,
    fontFamily: "Montserrat_500Medium",
  },
  nextDays: { flexDirection: "row", gap: 8, justifyContent: "center" },
  nextDayContainer: {
    width: 104,
    height: 152,
    justifyContent: "space-between",
    alignItems: "center",
    backgroundColor: "rgba(255, 255, 255, 0.15)",
    borderRadius: 16,
    padding: 16,
  },
  nextDayText: { alignItems: "center", justifyContent: "center", gap: 4 },
  nextDay: { fontSize: 16, color: white, fontFamily: "Montserrat_500Medium" },
  nextDayDate: {
    fontSize: 13,
    fontFamily: "Montserrat_400Regular",
    color: white,
  },
  nextDayImage: { width: 27, height: 24 },
  nextDayTemp: {
    fontSize: 20,
    color: white,
    fontFamily: "Montserrat_600SemiBold",
  },
});

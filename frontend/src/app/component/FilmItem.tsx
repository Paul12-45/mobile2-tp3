import { couleurs } from "@/app/theme/couleurs"
import { View, Text, StyleSheet, TouchableOpacity } from "react-native";
import { Film } from "@/types/interface";
import dayjs from "dayjs";
import "dayjs/locale/fr";

interface FilmItemProps {
  item: Film
}

export default function FilmItem({ item }: FilmItemProps) {
  return (
    <View style={styles.FilmItem}>
      <Text style={styles.titre}>
        {item.titre}
      </Text>
      <Text style={styles.details}>
        Prix : {item.episode}
      </Text>
      <Text style={styles.details}>
        Date : {dayjs(item.sortie).locale("fr").format("D MMMM YYYY")}
      </Text>
    </View>
  )
}

const styles = StyleSheet.create({
  // Nous créons nos propres Card (comme DaisyUI)
  FilmItem: {
    backgroundColor: couleurs.background,
    padding: 16,
    marginVertical: 8,
    color: couleurs.fond,
    borderRadius: 8
  },
  titre: {
    fontSize: 18,
    fontWeight: "bold",
    color: couleurs.titre,
    marginBottom: 8
  },
  details: {
    fontSize: 14,
    color: couleurs.description
  },
})
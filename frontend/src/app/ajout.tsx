import { Text, View, StyleSheet, FlatList, ActivityIndicator, ScrollView, RefreshControl } from "react-native";
import { useLocalSearchParams, useRouter } from "expo-router"
import { couleurs } from "@/theme/couleurs"
import { useMutation, useQuery } from "@tanstack/react-query"
import FilmItem from "@/component/FilmItem"
import { Film } from "@/types/interface"
import apiClient from "@/lib/api-client"

export default function Ajout() {

  return (
    <Text>BONJOUR</Text>
  );
}
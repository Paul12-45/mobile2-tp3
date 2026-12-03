import { Text, View, StyleSheet, FlatList, ActivityIndicator, ScrollView, RefreshControl } from "react-native";
import { useLocalSearchParams, useRouter } from "expo-router"
import { couleurs } from "@/theme/couleurs"
import { useMutation, useQuery } from "@tanstack/react-query"
import FilmItem from "@/component/FilmItem"
import { Film } from "@/types/interface"
import apiClient from "@/lib/api-client"


export default function Index() {

  const { data: films, isLoading, isError, refetch } = useQuery<Film[]>({
    queryKey: ['films'],
    queryFn: () => { return apiClient.get(`/films`); },
  });

  if (isLoading) {
    return (
      <View style={{ flex: 1, justifyContent: "center", alignItems: 'center', backgroundColor: couleurs.background }}>
        <ActivityIndicator size="large" />
      </View>
    )
  }

  console.log(films)

  return (
    <View style={styles.container}>
      <FlatList
        data={films}
        renderItem={({ item }) => (
          <FilmItem
            key={item.id}
            item={item} />
        )}
        keyExtractor={(item) => item.id.toString()}
        refreshControl={
          <RefreshControl refreshing={isLoading} onRefresh={() => void refetch()} />
        }
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: couleurs.background
  },
});

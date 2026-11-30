import { Text, View, StyleSheet, FlatList } from "react-native";

export default function Index() {
  return (
    <View style={styles.container}>
      <FlatList
        data={voyages}
        renderItem={({ item }) => (
          <VoyageItem
            key={item.id}
            item={item}
            onAction={() => rejoindre(item.id)} />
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
  },
});

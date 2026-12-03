import { Stack } from "expo-router";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { Drawer } from 'expo-router/drawer';

function App() {
  return (
    <Drawer>
      <Drawer.Screen name="index" options={{ headerShown: true, title: "Tous les films", headerTintColor: '#582C96' }} />
      <Drawer.Screen name="ajout" options={{ headerShown: true, title: "Ajout de films", headerTintColor: '#582C96' }} />
    </Drawer>
  );
}

const queryClient = new QueryClient(); // Pour Tanstack-Query
export default function Main() {
  return (
    <QueryClientProvider client={queryClient}>
      <App />
    </QueryClientProvider>
  );
}

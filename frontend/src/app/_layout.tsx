import { Stack } from "expo-router";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";

function App() {
  return (
    <Stack>
      <Stack.Screen name="index" options={{ headerShown: true, title: "Tous les films", headerTintColor: '#582C96' }} />
    </Stack>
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

import { Stack } from "expo-router";

export default function RootLayout() {
  return (
    <Stack>
      <Stack.Screen
        name='index'
        options={{ headerShown: false }}
      />
      
      <Stack.Screen
        name='login'
        options={{ headerShown: false }}
      />

      <Stack.Screen
        name='Registrar'
        options={{ headerShown: false }}
      />

      <Stack.Screen
        name='Olvidar'
        options={{ headerShown: false }}
      />
      
      <Stack.Screen
        name='drawer'
        options={{ headerShown: false }}
      />
    </Stack>
  );
}

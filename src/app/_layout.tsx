import { Stack } from "expo-router";
import { Image, StyleSheet, Text, View } from "react-native";

export default function RootLayout() {
  return (
    <Stack
      screenOptions={{
        headerStyle: { backgroundColor: "#401F16"  },
        headerTintColor: "#FFF6E9",
        headerTitle: () => (
          <View style={styles.headerContainer}>
            <Image
              source={require("../../assets/images/logoPollo.png")}
              style={styles.logo}
              resizeMode="contain"
            />
            <Text style={styles.headerText}>RapiPollo</Text>
          </View>
        ),
      }}
    >
      <Stack.Screen
        name="index"
        options={{ headerShown: false }}
      />

      <Stack.Screen
        name="login"
        options={{ headerShown: true }}
      />

      <Stack.Screen
        name="Registrar"
        options={{ headerShown: true }}
      />

      <Stack.Screen
        name="Olvidar"
        options={{ headerShown: true }}
      />

      <Stack.Screen
        name="drawer"
        options={{ headerShown: false }}
      />
    </Stack>
  );
}

const styles = StyleSheet.create({
  headerContainer: {
    flexDirection: "row",
    alignItems: "center",
  },
  logo: {
    width: 50,
    height: 50,
    borderRadius: 15,
    marginRight: 8,
  },
  headerText: {
    color: "#FFF6E9",
    fontSize: 18,
    fontWeight: "bold",
  },
});

import { Drawer } from 'expo-router/drawer';
import { Image, StyleSheet, Text, View } from 'react-native';

export default function Layout() {
  return (
    <Drawer
      screenOptions={{
        headerStyle: { backgroundColor: '#401F16' },
        headerTintColor: '#FFF6E9',
        headerTitleStyle: { fontWeight: 'bold' },
        drawerActiveTintColor: '#A72D19',
        drawerActiveBackgroundColor: '#FBECDD',
        headerTitle: () => (
          <View style={styles.headerContainer}>
            <Image
              source={require('../../../assets/images/logoPollo.png')}
              style={styles.logo}
              resizeMode="contain"
            />
            <Text style={styles.headerText}>RapiPollo</Text>
          </View>
        ),
      }}
    >
      <Drawer.Screen
        name="splash"
        options={{
          headerShown: false,
          drawerItemStyle: { display: 'none' },
        }}
      />
      <Drawer.Screen
        name="inicio"
        options={{
          drawerLabel: 'Inicio',
        }}
      />
      <Drawer.Screen
        name="crud"
        options={{
          drawerLabel: 'Mis Pedidos',
        }}
      />
      <Drawer.Screen
        name="nosotros"
        options={{
          drawerLabel: 'Nosotros',
        }}
      />
      <Drawer.Screen
        name="contactos"
        options={{
          drawerLabel: 'Contactos',
        }}
      />
    </Drawer>
  );
}

const styles = StyleSheet.create({
  headerContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  logo: {
    width: 50,
    height: 50,
    borderRadius: 16,
    marginRight: 10,
  },
  headerText: {
    color: '#FFF6E9',
    fontSize: 18,
    fontWeight: 'bold',
  },
});

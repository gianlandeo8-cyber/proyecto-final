import { Redirect } from 'expo-router';
import { Drawer } from 'expo-router/drawer';
import { onAuthStateChanged } from 'firebase/auth';
import { useEffect, useState } from 'react';
import { ActivityIndicator, StyleSheet, View } from 'react-native';

import { auth } from '../../firebase/firebase';

export default function Layout() {
  const [signedIn, setSignedIn] = useState<boolean | null>(null);

  useEffect(() => onAuthStateChanged(auth, user => setSignedIn(!!user)), []);

  if (signedIn === null) {
    return <View style={styles.loading}><ActivityIndicator accessibilityLabel="Verificando sesión" color="#A72D19" /></View>;
  }

  if (!signedIn) return <Redirect href="/login" />;

  return (
    <Drawer
      screenOptions={{
        headerStyle: { backgroundColor: '#401F16' },
        headerTintColor: '#FFF6E9',
        headerTitleStyle: { fontWeight: 'bold' },
        drawerActiveTintColor: '#A72D19',
        drawerActiveBackgroundColor: '#FBECDD',
      }}
    >
      <Drawer.Screen name="splash" options={{ headerShown: false, drawerItemStyle: { display: 'none' } }} />
      <Drawer.Screen name="inicio" options={{ drawerLabel: 'Inicio', title: 'Inicio' }} />
      <Drawer.Screen name="crud" options={{ drawerLabel: 'Carta', title: 'Rapipollo' }} />
      <Drawer.Screen name="nosotros" options={{ drawerLabel: 'Nosotros', title: 'Nosotros' }} />
      <Drawer.Screen name="contactos" options={{ drawerLabel: 'Contactos', title: 'Contactos' }} />
    </Drawer>
  );
}

const styles = StyleSheet.create({
  loading: { flex: 1, alignItems: 'center', justifyContent: 'center', backgroundColor: '#FFF6E9' },
});

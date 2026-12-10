import { router } from 'expo-router';
import { Image, ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';

export default function Nosotros() {
  return (
    <ScrollView style={styles.scrollContainer} showsVerticalScrollIndicator={false}>
      <View style={styles.container}>
        <Text style={styles.titulo}>Nosotros</Text>

        <Text style={styles.parrafo}>
          RapiPollo nació con una idea sencilla: llevar el auténtico pollo a la brasa
          a la mesa de cada familia, con el sabor de siempre y la rapidez que hoy
          necesitas. Empezamos como un pequeño local familiar y hoy atendemos a
          cientos de clientes cada semana.
        </Text>

        <View style={styles.mediaContainer}>
          <Image
            source={require('../../../assets/images/pollo entero.png')}
            style={styles.imagen}
          />
          <Text style={styles.leyendaImagen}>Nuestro pollo entero a la brasa</Text>
          <TouchableOpacity
            style={styles.boton}
            onPress={() => router.push('/drawer/inicio')}
          >
            <Text style={styles.textoBoton}>Ver nuestra carta</Text>
          </TouchableOpacity>
        </View>

        <Text style={styles.parrafo}>
          Cada pollo se marina con nuestra receta secreta de especias, se cocina
          lentamente al carbón y se sirve con papas crocantes, ensalada fresca y
          nuestras cremas de la casa. Nada sale de nuestra cocina si no cumple el
          estándar RapiPollo.
        </Text>

        <Text style={styles.parrafo}>
          Creemos en el trabajo de nuestra gente, en el trato cercano con el
          cliente y en la puntualidad del delivery. Por eso cada pedido se prepara
          al momento y se entrega caliente, como si lo estuvieras comiendo en
          nuestro local.
        </Text>

        <View style={styles.valoresCard}>
          <Text style={styles.valoresTitulo}>Lo que nos define</Text>
          <Text style={styles.valor}>🔥 Brasa de verdad, cocción lenta</Text>
          <Text style={styles.valor}>🍗 Ingredientes frescos del día</Text>
          <Text style={styles.valor}>🛵 Delivery rápido en todo el distrito</Text>
          <Text style={styles.valor}>🤝 Atención cercana y familiar</Text>
        </View>

        <View style={styles.footerContainer}>
          <Text style={styles.pie}>
            © 2026 RapiPollo · Derechos reservados a Rojas Cordova Jefferson
          </Text>
        </View>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  scrollContainer: {
    flexGrow: 1,
    backgroundColor: '#FAF3E8',
  },
  container: {
    flex: 1,
    paddingHorizontal: 20,
    paddingTop: 24,
    paddingBottom: 30,
    backgroundColor: '#FAF3E8',
  },
  titulo: {
    textAlign: 'center',
    fontSize: 28,
    fontWeight: 'bold',
    color: '#3B2314',
    marginBottom: 18,
    letterSpacing: 0.5,
  },
  parrafo: {
    fontSize: 15,
    lineHeight: 24,
    color: '#5C4A38',
    marginBottom: 16,
    textAlign: 'justify',
  },
  mediaContainer: {
    alignItems: 'center',
    marginVertical: 20,
    backgroundColor: '#FFFDF9',
    padding: 18,
    borderRadius: 14,
    borderWidth: 1,
    borderColor: '#E6D8C3',
    elevation: 3,
  },
  imagen: {
    width: '100%',
    height: 200,
    resizeMode: 'cover',
    borderRadius: 12,
  },
  leyendaImagen: {
    fontSize: 13,
    color: '#7A6855',
    marginTop: 10,
    fontStyle: 'italic',
  },
  boton: {
    backgroundColor: '#B5381C',
    paddingVertical: 14,
    borderRadius: 10,
    marginTop: 16,
    width: '100%',
  },
  textoBoton: {
    textAlign: 'center',
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: 'bold',
  },
  valoresCard: {
    backgroundColor: '#FFFDF9',
    borderRadius: 14,
    borderWidth: 1,
    borderColor: '#E6D8C3',
    padding: 16,
    marginBottom: 10,
  },
  valoresTitulo: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#3B2314',
    marginBottom: 10,
  },
  valor: {
    fontSize: 14,
    color: '#5C4A38',
    marginBottom: 6,
  },
  footerContainer: {
    marginTop: 24,
    borderRadius: 12,
    overflow: 'hidden',
  },
  pie: {
    backgroundColor: '#3B2314',
    color: '#EADFCF',
    padding: 16,
    textAlign: 'center',
    fontSize: 12,
  },
});
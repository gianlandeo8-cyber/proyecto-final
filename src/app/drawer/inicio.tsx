
import { router } from 'expo-router';
import {
  Image,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';

export default function Inicio() {
  const platos = [
    {
      id: '1',
      nombre: '1/4 Pollo a la Brasa',
      descripcion:
        'Con papas fritas crocantes, ensalada fresca y cremas de la casa.',
      precio: 'S/ 19.90',
      imagen: require('../../../assets/images/4 de pollo.png'),
    },
    {
      id: '2',
      nombre: '1/2 Pollo a la Brasa',
      descripcion:
        'Ideal para compartir. Incluye papas familiares, ensalada y cremas.',
      precio: 'S/ 36.90',
      imagen: require('../../../assets/images/mitad de pollo.png'),
    },
    {
      id: '3',
      nombre: '1 Pollo Entero + Chaufa',
      descripcion:
        'Pollo entero a la brasa + porción grande de arroz chaufa + papas + gaseosa 1.5L.',
      precio: 'S/ 68.90',
      imagen: require('../../../assets/images/pollo entero.png'),
    },
    {
      id: '4',
      nombre: 'Mostrito RapiPollo',
      descripcion:
        '1/4 de pollo a la brasa acompañado de abundante arroz chaufa y papas.',
      precio: 'S/ 23.50',
      imagen: require('../../../assets/images/mostrito.png'),
    },
  ];

  return (
    <ScrollView contentContainerStyle={styles.scrollContainer}>
      <View style={styles.container}>

        {/* Nota numero 1 : Encabezado de bienvenida */}
        <View style={styles.header}>
          <Text style={styles.titulo}>Bienvenido</Text>
          <Text style={styles.subtitulo}>
            El auténtico sabor a la brasa directo a tu casa
          </Text>
        </View>

        {/* Banner de promoción */}
        <View style={styles.promoCard}>
          <Text style={styles.promoTag}>🔥 PROMO DEL DÍA</Text>

          <Text style={styles.promoTitle}>
            Combo Familiar RapiPollo
          </Text>

          <Text style={styles.promoDesc}>
            1 Pollo entero + papas familiares + ensalada + Inca Kola 1.5L a solo S/ 64.90
          </Text>

          <TouchableOpacity
            style={styles.promoButton}
            onPress={() =>
              router.push({
                pathname: '/drawer/crud',
                params: {
                  platoSeleccionado: 'Combo Familiar RapiPollo',
                },
              })
            }
          >
            <Text style={styles.promoButtonText}>Pedir Ahora</Text>
          </TouchableOpacity>
        </View>

        {/* Sección de la carta */}
        <Text style={styles.sectionTitle}>Nuestra Carta</Text>

        {platos.map((plato) => (
          <View key={plato.id} style={styles.card}>

            {/* Imagen del plato */}
            <Image
              source={plato.imagen}
              style={styles.cardImage}
              resizeMode="cover"
            />

            <View style={styles.cardContent}>
              <Text style={styles.cardTitle}>
                {plato.nombre}
              </Text>

              <Text style={styles.cardDesc}>
                {plato.descripcion}
              </Text>

              <View style={styles.cardFooter}>
                <Text style={styles.cardPrice}>
                  {plato.precio}
                </Text>

                <TouchableOpacity
                  style={styles.orderButton}
                  onPress={() =>
                    router.push({
                      pathname: '/drawer/crud',
                      params: {
                        platoSeleccionado: plato.nombre,
                      },
                    })
                  }
                >
                  <Text style={styles.orderButtonText}>
                    Ordenar
                  </Text>
                </TouchableOpacity>
              </View>
            </View>
          </View>
        ))}

        {/* Pie de página */}
        <View style={styles.footerCard}>
          <Text style={styles.footerTitle}>
            📍 Atención y Delivery
          </Text>

          <Text style={styles.footerText}>
            Todos los días de 12:00 p.m. a 11:00 p.m.
          </Text>

          <Text style={styles.footerText}>
            Pedidos rápidos y calientes en todo el distrito.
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
    backgroundColor: '#FAF3E8',
    padding: 16,
  },

  header: {
    marginBottom: 16,
  },

  titulo: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#3B2314',
  },

  subtitulo: {
    fontSize: 14,
    color: '#7A6855',
    marginTop: 4,
  },

  promoCard: {
    backgroundColor: '#B5381C',
    borderRadius: 16,
    padding: 18,
    marginBottom: 20,
  },

  promoTag: {
    color: '#FFE082',
    fontWeight: 'bold',
    fontSize: 12,
    marginBottom: 4,
  },

  promoTitle: {
    color: '#FFFFFF',
    fontSize: 20,
    fontWeight: 'bold',
    marginBottom: 6,
  },

  promoDesc: {
    color: '#FFF8E7',
    fontSize: 14,
    marginBottom: 14,
  },

  promoButton: {
    backgroundColor: '#FFFDF9',
    paddingVertical: 10,
    paddingHorizontal: 18,
    borderRadius: 8,
    alignSelf: 'flex-start',
  },

  promoButtonText: {
    color: '#B5381C',
    fontWeight: 'bold',
    fontSize: 14,
  },

  sectionTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#3B2314',
    marginBottom: 12,
  },

  card: {
    backgroundColor: '#FFFDF9',
    borderRadius: 14,
    marginBottom: 16,
    borderWidth: 1,
    borderColor: '#E6D8C3',
    overflow: 'hidden',
  },

  cardImage: {
    width: '100%',
    height: 180,
    backgroundColor: '#E6D8C3',
  },

  cardContent: {
    padding: 14,
  },

  cardTitle: {
    fontSize: 17,
    fontWeight: 'bold',
    color: '#3B2314',
    marginBottom: 4,
  },

  cardDesc: {
    fontSize: 13,
    color: '#7A6855',
    marginBottom: 12,
  },

  cardFooter: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },

  cardPrice: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#2E7D32',
  },

  orderButton: {
    backgroundColor: '#B5381C',
    paddingVertical: 8,
    paddingHorizontal: 16,
    borderRadius: 8,
  },

  orderButtonText: {
    color: '#FFFFFF',
    fontWeight: 'bold',
    fontSize: 14,
  },

  footerCard: {
    backgroundColor: '#FFFDF9',
    borderRadius: 14,
    padding: 16,
    marginTop: 6,
    marginBottom: 20,
    borderWidth: 1,
    borderColor: '#E6D8C3',
  },

  footerTitle: {
    fontSize: 15,
    fontWeight: 'bold',
    color: '#3B2314',
    marginBottom: 4,
  },

  footerText: {
    fontSize: 13,
    color: '#7A6855',
  },
});

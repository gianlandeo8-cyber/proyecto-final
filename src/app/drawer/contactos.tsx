import { FontAwesome } from '@expo/vector-icons';
import { useState } from 'react';
import {
    Image,
    Linking,
    ScrollView,
    StyleSheet,
    Text,
    TextInput,
    TouchableOpacity,
    View,
} from 'react-native';

export default function Contactos() {
  const [nombre, setNombre] = useState('');
  const [correo, setCorreo] = useState('');
  const [mensaje, setMensaje] = useState('');

  const enviarMensaje = () => {
    if (!nombre.trim() || !correo.trim() || !mensaje.trim()) {
      alert('Por favor, completa tu nombre, correo y mensaje.');
      return;
    }
    alert(`¡Gracias ${nombre.trim()}! Recibimos tu mensaje y te responderemos a ${correo.trim()}.`);
    setNombre('');
    setCorreo('');
    setMensaje('');
  };

  const abrirRed = (url: string) => {
    Linking.openURL(url).catch(() => alert('No se pudo abrir el enlace.'));
  };

  return (
    <ScrollView style={styles.scrollContainer} showsVerticalScrollIndicator={false}>
      <View style={styles.container}>
        <Text style={styles.titulo}>Contactos</Text>

        <Image
          source={require('../../../assets/images/mitad de pollo.png')}
          style={styles.imagen}
        />

        {/* Formulario de contacto */}
        <View style={styles.mediaContainer}>
          <Text style={styles.tituloRedes}>Déjanos un mensaje</Text>
          <TextInput
            placeholder="Escribe tu nombre"
            placeholderTextColor="#8D7B68"
            style={styles.input}
            value={nombre}
            onChangeText={setNombre}
          />
          <TextInput
            placeholder="Escribe tu correo"
            placeholderTextColor="#8D7B68"
            style={styles.input}
            keyboardType="email-address"
            autoCapitalize="none"
            value={correo}
            onChangeText={setCorreo}
          />
          <TextInput
            placeholder="Cuéntanos qué necesitas"
            placeholderTextColor="#8D7B68"
            style={[styles.input, styles.inputMensaje]}
            multiline
            value={mensaje}
            onChangeText={setMensaje}
          />
          <TouchableOpacity style={styles.boton} onPress={enviarMensaje}>
            <Text style={styles.textoBoton}>Enviar</Text>
          </TouchableOpacity>
        </View>

        {/* Redes sociales */}
        <View style={styles.redesContainer}>
          <Text style={styles.tituloRedes}>Síguenos en redes</Text>
          <View style={styles.redes}>
            <TouchableOpacity
              style={[styles.iconoWrapper, { backgroundColor: '#1877F2' }]}
              onPress={() => abrirRed('https://facebook.com/rapipollo')}
            >
              <FontAwesome name="facebook" size={24} color="white" />
            </TouchableOpacity>

            <TouchableOpacity
              style={[styles.iconoWrapper, { backgroundColor: '#FF0000' }]}
              onPress={() => abrirRed('https://youtube.com/@rapipollo')}
            >
              <FontAwesome name="youtube" size={24} color="white" />
            </TouchableOpacity>

            <TouchableOpacity
              style={[styles.iconoWrapper, { backgroundColor: '#E1306C' }]}
              onPress={() => abrirRed('https://instagram.com/rapipollo')}
            >
              <FontAwesome name="instagram" size={24} color="white" />
            </TouchableOpacity>

            <TouchableOpacity
              style={[styles.iconoWrapper, { backgroundColor: '#25D366' }]}
              onPress={() => abrirRed('https://wa.me/51987654321')}
            >
              <FontAwesome name="whatsapp" size={24} color="white" />
            </TouchableOpacity>
          </View>
        </View>

        {/* Información del negocio */}
        <View style={styles.infoCard}>
          <Text style={styles.infoTitulo}>Visítanos</Text>
          <Text style={styles.infoTexto}>📍 Av. Los Próceres 123, Lima</Text>
          <Text style={styles.infoTexto}>📞 (01) 456-7890 · WhatsApp +51 987 654 321</Text>
          <Text style={styles.infoTexto}>🕒 Todos los días de 12:00 p.m. a 11:00 p.m.</Text>
          <Text style={styles.infoTexto}>📧 pedidos@rapipollo.com</Text>
        </View>

        <View style={styles.pieContainer}>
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
  imagen: {
    width: '100%',
    height: 180,
    resizeMode: 'cover',
    borderRadius: 14,
    marginBottom: 20,
  },
  mediaContainer: {
    backgroundColor: '#FFFDF9',
    padding: 20,
    borderRadius: 14,
    borderWidth: 1,
    borderColor: '#E6D8C3',
    elevation: 3,
    marginBottom: 20,
  },
  input: {
    backgroundColor: '#FFFFFF',
    minHeight: 48,
    borderRadius: 10,
    paddingHorizontal: 14,
    fontSize: 15,
    color: '#3B2314',
    borderWidth: 1,
    borderColor: '#D8C7B0',
    marginBottom: 14,
  },
  inputMensaje: {
    minHeight: 90,
    textAlignVertical: 'top',
    paddingTop: 12,
  },
  boton: {
    backgroundColor: '#B5381C',
    paddingVertical: 14,
    borderRadius: 10,
    marginTop: 4,
    width: '100%',
  },
  textoBoton: {
    textAlign: 'center',
    color: 'white',
    fontSize: 16,
    fontWeight: 'bold',
  },
  redesContainer: {
    alignItems: 'center',
    marginVertical: 10,
  },
  tituloRedes: {
    fontSize: 17,
    fontWeight: 'bold',
    color: '#3B2314',
    marginBottom: 16,
  },
  redes: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    flexWrap: 'wrap',
    gap: 12,
  },
  iconoWrapper: {
    width: 48,
    height: 48,
    borderRadius: 24,
    justifyContent: 'center',
    alignItems: 'center',
    elevation: 2,
  },
  infoCard: {
    backgroundColor: '#FFFDF9',
    borderRadius: 14,
    borderWidth: 1,
    borderColor: '#E6D8C3',
    padding: 16,
    marginTop: 20,
  },
  infoTitulo: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#3B2314',
    marginBottom: 10,
  },
  infoTexto: {
    fontSize: 14,
    color: '#5C4A38',
    marginBottom: 6,
  },
  pieContainer: {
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
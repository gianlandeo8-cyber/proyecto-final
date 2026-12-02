import { useRouter } from 'expo-router';
import { createUserWithEmailAndPassword } from 'firebase/auth';
import { doc, setDoc } from 'firebase/firestore';
import { useState } from 'react';
import { ScrollView, StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native';
import { auth, db } from '../firebase/firebase';

export default function Registrar() {
    const router = useRouter();
    const [nombres, setNombres] = useState("");
    const [celular, setCelular] = useState("");
    const [email, setEmail] = useState<string>("");
    const [password, setPassword] = useState<string>("");
    const [loading, setLoading] = useState<boolean>(false);

     const handleSignup = async () => {
    if (!nombres.trim() || !celular.trim() || !email.trim() || !password) {
      alert("Por favor, complete todos los campos.");
      return;
    }

    setLoading(true);
    try {
      const { user } = await createUserWithEmailAndPassword(
        auth,
        email.trim(),
        password
      );

      try {
        await setDoc(doc(db, "usuarios", user.uid), {
          nombres: nombres.trim(),
          celular: celular.trim(),
          email: email.trim(),
        });
      } catch {
        alert("Tu cuenta se guardo, pero no se pudo guardar el perfil");
        return;
      }

      alert("Cuenta creada correctamente");
    } catch (error) {
      alert(error instanceof Error ? error.message : "No se pudo crear la cuenta");
    } finally {
      setLoading(false);
    }
  };


    return (
        <ScrollView contentContainerStyle={styles.scrollContainer}>
            <View style={styles.container}>
                <View style={styles.loginHeader}>
                    <Text style={styles.tituloPolleria}>🍗 RapiPollo</Text>
                    <Text style={styles.subtituloPolleria}>REGÍSTRATE AHORA</Text>
                </View>

                <View style={styles.loginContainer}>
                    <View style={styles.emailContainer}>
                        <Text style={styles.emailText}>Nombres:</Text>
                        <TextInput
                            placeholder='Coloca tus Nombres'
                            placeholderTextColor="#9CA3AF"
                            style={styles.emailInput}
                            keyboardType='default'
                            onChangeText={setNombres}
                            value={nombres}
                        />
                    </View>

                    <View style={styles.emailContainer}>
                        <Text style={styles.emailText}>Celular:</Text>
                        <TextInput
                            placeholder='Coloca tu Celular'
                            placeholderTextColor="#9CA3AF"
                            style={styles.emailInput}
                            keyboardType='phone-pad'
                            onChangeText={setCelular}
                            value={celular}
                        />
                    </View>

                    <View style={styles.emailContainer}>
                        <Text style={styles.emailText}>Email:</Text>
                        <TextInput
                            placeholder='Coloca tu Correo Electronico'
                            placeholderTextColor="#9CA3AF"
                            style={styles.emailInput}
                            keyboardType='email-address'
                            onChangeText={(text) => setEmail(text)}
                            value={email}
                        />
                    </View>

                    <View style={styles.passwordContainer}>
                        <Text style={styles.passwordText}>Contraseña:</Text>
                        <TextInput
                            placeholder='Coloca tu Contraseña'
                            placeholderTextColor="#9CA3AF"
                            style={styles.passwordInput}
                            secureTextEntry={true}
                            onChangeText={(text) => setPassword(text)}
                            value={password}
                        />
                    </View>

                    {/* Botón Crear Cuenta */}
                    <TouchableOpacity
                        style={styles.loginButton}
                        onPress={handleSignup}
                        disabled={loading}
                    >
                        <Text style={styles.loginButtonText}>
                            {loading ? "Creando Cuenta..." : "Crear Cuenta"}
                        </Text>
                    </TouchableOpacity>

                    {/* Volver a Login */}
                    <View style={styles.signupGroup}>
                        <Text style={{ color: "#6D4C41" }}>¿Ya tienes una Cuenta?</Text>
                        <TouchableOpacity onPress={() => router.replace("/login")}>
                            <Text style={styles.signup}>Iniciar Sesión</Text>
                        </TouchableOpacity>
                    </View>
                </View>
            </View>
        </ScrollView>
    )
}

const styles = StyleSheet.create({
    scrollContainer: {
        flexGrow: 1,
        backgroundColor: "#FFF8E7",
    },
    container: {
        flex: 1,
        justifyContent: "center",
        backgroundColor: "#FFF8E7", // Crema cálido
        alignItems: "center",
        paddingHorizontal: 25,
        paddingVertical: 30,
    },
    loginHeader: {
        marginBottom: 25,
        alignItems: "center",
    },
    tituloPolleria: {
        fontSize: 34,
        fontWeight: "bold",
        color: "#C62828", // Rojo brasa
    },
    subtituloPolleria: {
        fontSize: 18,
        color: "#6D4C41", // Marrón tostado
        marginTop: 6,
        fontWeight: "bold",
    },
    loginContainer: {
        width: "100%",
        maxWidth: 420,
        backgroundColor: "#FFFFFF",
        padding: 25,
        borderRadius: 20,
        borderWidth: 2,
        borderColor: "#FFB300", // Borde dorado
        elevation: 6,
    },
    emailContainer: {
        marginBottom: 16,
    },
    emailInput: {
        width: '100%',
        minHeight: 50,
        backgroundColor: '#FFFDF9',
        borderRadius: 12,
        paddingHorizontal: 15,
        borderWidth: 1,
        borderColor: '#E0C097',
    },
    passwordContainer: {
    },
    passwordInput: {
        marginTop: 8,
        width: '100%',
        minHeight: 50,
        backgroundColor: '#FFFDF9',
        borderRadius: 12,
        paddingHorizontal: 15,
        borderWidth: 1,
        borderColor: '#E0C097',
    },
    emailText: {
        fontSize: 16,
        fontWeight: "bold",
        color: '#4E342E',
        marginBottom: 6,
    },
    passwordText: {
        fontSize: 16,
        fontWeight: "bold",
        color: '#4E342E',
        marginBottom: 6,
    },
    loginButton: {
        marginTop: 22,
        width: "100%",
        height: 52,
        backgroundColor: "#E65100", // Naranja brasa
        borderRadius: 12,
        justifyContent: "center",
        alignItems: "center",
        elevation: 3,
    },
    loginButtonText: {
        color: "white",
        fontWeight: "bold",
        fontSize: 18,
    },
    signupGroup: {
        flexDirection: 'column',
        marginTop: 15,
        justifyContent: "center",
        alignItems: "center",
    },
    signup: {
        color: "#C62828", // Rojo brasa
        fontWeight: "bold",
        fontSize: 16,
        marginTop: 4,
    }
});

import { useRouter } from 'expo-router';
import { sendPasswordResetEmail } from "firebase/auth";
import { useState } from 'react';
import { ScrollView, StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native';
import { auth } from "../firebase/firebase";

export default function Olvidar() {
    const router = useRouter();
    const [email, setEmail] = useState<string>("");
    const [loading, setLoading] = useState<boolean>(false);

    const handleResetPassword = async () => {
        if (!email.trim()) {
            alert("Por favor, coloca tu Correo Electronico.");
            return;
        }

        setLoading(true);
        try {
            await sendPasswordResetEmail(auth, email.trim());
            alert("Te enviamos un correo para restablecer tu contraseña. Revisa tu bandeja de entrada y spam.");
            router.replace("/login");
        } catch (error) {
            alert(error instanceof Error ? error.message : "No se pudo enviar el correo");
        } finally {
            setLoading(false);
        }
    };

    return (
        <ScrollView contentContainerStyle={styles.scrollContainer}>
            <View style={styles.container}>
                <View style={styles.loginHeader}>
                    <Text style={styles.tituloPolleria}>🍗 RapiPollo</Text>
                    <Text style={styles.subtituloPolleria}>RECUPERA TU CONTRASEÑA</Text>
                </View>

                <View style={styles.loginContainer}>
                    <View style={styles.emailContainer}>
                        <Text style={styles.emailText}>Email:</Text>
                        <TextInput
                            placeholder='Coloca tu Correo Electronico'
                            placeholderTextColor="#9CA3AF"
                            style={styles.emailInput}
                            keyboardType='email-address'
                            autoCapitalize='none'
                            onChangeText={(text) => setEmail(text)}
                            value={email}
                        />
                    </View>

                    <Text style={styles.ayuda}>
                        Te enviaremos un enlace a tu correo para que crees una nueva contraseña.
                    </Text>

                    {/* Botón Enviar */}
                    <TouchableOpacity
                        style={styles.loginButton}
                        onPress={handleResetPassword}
                        disabled={loading}
                    >
                        <Text style={styles.loginButtonText}>
                            {loading ? "Enviando..." : "Enviar enlace"}
                        </Text>
                    </TouchableOpacity>

                    {/* Volver a Login */}
                    <View style={styles.signupGroup}>
                        <Text style={{ color: "#6D4C41" }}>¿Ya recordaste tu contraseña?</Text>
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
    emailText: {
        fontSize: 16,
        fontWeight: "bold",
        color: '#4E342E',
        marginBottom: 6,
    },
    ayuda: {
        fontSize: 14,
        color: '#6D4C41',
        marginBottom: 6,
        lineHeight: 20,
    },
    loginButton: {
        marginTop: 16,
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

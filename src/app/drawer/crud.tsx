import { useLocalSearchParams } from "expo-router";
import { useEffect, useState } from "react";
import { ScrollView, StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native';
import { auth, db } from "../../firebase/firebase";

import {
    deleteDoc,
    doc,
    getDoc,
    setDoc,
    updateDoc
} from "firebase/firestore";

export default function Crud() {
    // Recibe el plato enviado desde inicio.tsx
    const { platoSeleccionado } = useLocalSearchParams<{ platoSeleccionado?: string }>();

    const [plato, setPlato] = useState<string>("");
    const [cantidad, setCantidad] = useState<string>("");
    const [direccion, setDireccion] = useState<string>("");
    const [pedidoInfo, setPedidoInfo] = useState<any | undefined>(null);

    // Autocompleta el plato y la cantidad cuando llega desde la carta
    useEffect(() => {
        if (platoSeleccionado) {
            setPlato(platoSeleccionado);
            setCantidad("1");
        }
    }, [platoSeleccionado]);

    const limpiarFormulario = () => {
        setPlato("");
        setCantidad("");
        setDireccion("");
        setPedidoInfo(null);
    };

    const Create = async () => {
        // Obtiene el usuario que inici贸 sesi贸n
        const user = auth.currentUser;
        if (!user) {
            alert("Debes iniciar sesi贸n para hacer un pedido.");
            return;
        }
        if (!plato.trim() || !cantidad.trim() || !direccion.trim()) {
            alert("Por favor, completa todos los campos de tu pedido.");
            return;
        }
        try {
            const nuevoPedido = {
                Cliente: user.email,
                Plato: plato.trim(),
                Cantidad: cantidad.trim(),
                Direccion: direccion.trim()
            };
            // Guarda el pedido usando el ID 煤nico del usuario autenticado
            await setDoc(doc(db, "pedidos", user.uid), nuevoPedido);
            setPedidoInfo(nuevoPedido);
            setPlato("");
            setCantidad("");
            setDireccion("");
            alert("隆Pedido registrado con 茅xito!");
        } catch (error: any) {
            console.log("Error al registrar pedido", error);
        }
    };

    const Read = async () => {
        const user = auth.currentUser;
        if (!user) {
            alert("Debes iniciar sesi贸n para consultar tu pedido.");
            return;
        }
        try {
            // Busca el pedido vinculado al usuario actual
            const docRef = doc(db, "pedidos", user.uid);
            const docSnap = await getDoc(docRef);

            if (docSnap.exists()) {
                console.log("Pedido encontrado", docSnap.data());
                setPedidoInfo(docSnap.data());
                setPlato(docSnap.data().Plato ?? "");
                setCantidad(docSnap.data().Cantidad ?? "");
                setDireccion(docSnap.data().Direccion ?? "");
            } else {
                alert("A煤n no tienes ning煤n pedido registrado.");
                setPedidoInfo(null);
            }
        } catch (error: any) {
            console.log("Error al consultar pedido", error);
        }
    };

    const Update = async () => {
        const user = auth.currentUser;
        if (!user) {
            alert("Debes iniciar sesi贸n para modificar tu pedido.");
            return;
        }
        if (!plato.trim() || !cantidad.trim() || !direccion.trim()) {
            alert("Completa el plato, cantidad y direcci贸n.");
            return;
        }
        const datosActualizados = {
            Plato: plato.trim(),
            Cantidad: cantidad.trim(),
            Direccion: direccion.trim(),
        };

        try {
            // Actualiza el pedido del usuario actual
            await updateDoc(doc(db, "pedidos", user.uid), datosActualizados);
            setPedidoInfo({ Cliente: user.email, ...datosActualizados });
            alert("Tu pedido fue actualizado correctamente.");
        } catch (error) {
            console.log("Error al actualizar pedido", error);
            alert("No tienes un pedido activo para modificar.");
        }
    };

    const Delete = async () => {
        const user = auth.currentUser;
        if (!user) {
            alert("Debes iniciar sesi贸n para cancelar tu pedido.");
            return;
        }
        try {
            // Elimina el pedido del usuario actual
            await deleteDoc(doc(db, "pedidos", user.uid));
            setPedidoInfo(null);
            setPlato("");
            setCantidad("");
            setDireccion("");
            alert("Tu pedido ha sido cancelado.");
        } catch (error: any) {
            console.log("Error al cancelar pedido", error);
        }
    };

    return (
        <ScrollView contentContainerStyle={styles.scrollContainer}>
            <View style={styles.container}>
                {/* Tarjeta Superior: Resumen del pedido */}
                <View style={styles.card}>
                    <Text style={styles.cardTitle}> Mi Pedido RapiPollo</Text>
                    {!pedidoInfo ? (
                        <Text style={styles.emptyText}>No tienes ningún pedido en curso. Presiona "Consultar" si ya pediste antes.</Text>
                    ) : (
                        <View style={styles.pedidoCard}>
                            <Text style={styles.pedidoPlato}>{pedidoInfo?.Plato}</Text>
                            <Text style={styles.pedidoDetalle}>Cantidad: {pedidoInfo?.Cantidad} unid.</Text>
                            <Text style={styles.pedidoDireccion}> Entrega en: {pedidoInfo?.Direccion}</Text>
                        </View>
                    )}
                </View>

                {/* Tarjeta Principal: Hacer o gestionar pedido */}
                <View style={styles.card}>
                    <Text style={styles.cardTitle}>Haz tu Pedido Delivery</Text>
                    <Text style={styles.helperText}>
                        Tu pedido se vincula automáticamente con tu cuenta de RapiPollo.
                    </Text>

                    <View style={styles.inputContainer}>
                        <Text style={styles.label}>¿Que deseas pedir?</Text>
                        <TextInput
                            placeholder='Ej. 1/2 Pollo a la Brasa + Chaufa'
                            placeholderTextColor="#8D7B68"
                            style={styles.input}
                            onChangeText={(text) => setPlato(text)}
                            value={plato}
                        />
                    </View>

                    <View style={styles.inputContainer}>
                        <Text style={styles.label}>Cantidad</Text>
                        <TextInput
                            placeholder='Ej. 2'
                            placeholderTextColor="#8D7B68"
                            maxLength={3}
                            style={styles.input}
                            keyboardType='numeric'
                            onChangeText={(text) => setCantidad(text)}
                            value={cantidad}
                        />
                    </View>

                    <View style={styles.inputContainer}>
                        <Text style={styles.label}>Dirección de entrega</Text>
                        <TextInput
                            placeholder='Ej. Av. Próceres de la Independencia 123'
                            placeholderTextColor="#8D7B68"
                            style={styles.input}
                            onChangeText={(text) => setDireccion(text)}
                            value={direccion}
                        />
                    </View>

                    {/* Botones CRUD */}
                    <View style={styles.buttonContainer}>
                        <TouchableOpacity style={styles.button} onPress={Create}>
                            <Text style={styles.buttonText}>Pedir</Text>
                        </TouchableOpacity>
                        <TouchableOpacity style={styles.button} onPress={Read}>
                            <Text style={styles.buttonText}>Consultar</Text>
                        </TouchableOpacity>
                        <TouchableOpacity style={styles.button} onPress={Update}>
                            <Text style={styles.buttonText}>Modificar</Text>
                        </TouchableOpacity>
                        <TouchableOpacity style={styles.button} onPress={Delete}>
                            <Text style={styles.buttonText}>Cancelar</Text>
                        </TouchableOpacity>
                    </View>

                    {/* Limpiar formulario */}
                    <TouchableOpacity style={styles.limpiarBtn} onPress={limpiarFormulario}>
                        <Text style={styles.limpiarText}>Limpiar campos</Text>
                    </TouchableOpacity>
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
    card: {
        backgroundColor: '#FFFDF9',
        borderRadius: 14,
        padding: 18,
        marginBottom: 16,
        borderWidth: 1,
        borderColor: '#E6D8C3',
    },
    cardTitle: {
        fontSize: 20,
        fontWeight: 'bold',
        color: '#3B2314',
        marginBottom: 8,
    },
    emptyText: {
        fontSize: 14,
        color: '#7A6855',
    },
    helperText: {
        fontSize: 13,
        color: '#7A6855',
        marginBottom: 14,
    },
    inputContainer: {
        marginBottom: 14,
    },
    label: {
        fontSize: 14,
        fontWeight: 'bold',
        color: '#3B2314',
        marginBottom: 6,
    },
    input: {
        backgroundColor: '#FFFFFF',
        borderRadius: 8,
        paddingHorizontal: 14,
        paddingVertical: 12,
        borderWidth: 1,
borderColor: '#D8C7B0',
fontSize: 15,
color: '#3B2314',
},
buttonContainer: {
flexDirection: 'row',
justifyContent: 'space-between',
marginTop: 10,
gap: 6,
},
button: {
flex: 1,
backgroundColor: '#B5381C',
paddingVertical: 12,
borderRadius: 8,
alignItems: 'center',
},
buttonText: {
color: '#FFFFFF',
fontWeight: 'bold',
fontSize: 13,
},
limpiarBtn: {
marginTop: 18,
alignSelf: 'flex-start',
},
limpiarText: {
fontSize: 14,
fontWeight: 'bold',
color: '#3B2314',
},
pedidoCard: {
backgroundColor: '#FAF3E8',
padding: 12,
borderRadius: 10,
borderWidth: 1,
borderColor: '#E6D8C3',
},
pedidoPlato: {
fontSize: 16,
fontWeight: 'bold',
color: '#3B2314',
marginBottom: 4,
},
pedidoDetalle: {
fontSize: 14,
color: '#5C4A38',
marginBottom: 4,
},
pedidoDireccion: {
fontSize: 14,
fontWeight: 'bold',
color: '#2E7D32',
},
});
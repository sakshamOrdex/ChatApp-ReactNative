import { useRef, useState } from 'react';
import { useRouter } from 'expo-router';
import { Alert, Image, StatusBar, StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native'
import { widthPercentageToDP as wp, heightPercentageToDP as hp } from 'react-native-responsive-screen';
import { Octicons } from "@expo/vector-icons"
import LoadingState from '../components/LoadingState';
import CustomKeyboardView from '../components/CustomKeyboardView';
import { useAuth } from '../context/authContext';

export default function SignIn() {
    const router = useRouter();
    const {login} = useAuth();

    const emailRef = useRef('');
    const passRef = useRef();

    const [loading, setLoading] = useState(false)

    const handleLogin = async () => {
        if (!emailRef.current || !passRef.current) {
            Alert.alert("Sign In", "Please fill all the fields!")
            return;
        }

        setLoading(true);
        const response=await login(emailRef.current,passRef.current);
        setLoading(false);
        if(!response.success){
            Alert.alert("Sign In",response.msg);
        }
    }

    return (
        <CustomKeyboardView>
            <View style={styles.container}>
                <StatusBar style="dark" />

                <View style={styles.main}>
                    <Image
                        style={styles.image}
                        source={require("../assets/images/login.jpg")}
                        resizeMode="contain"
                    />

                    <Text style={styles.header}>Welcome Back 👋</Text>
                    <Text style={styles.subHeader}>Sign in to continue</Text>

                    <View style={styles.inputBox}>
                        <View style={styles.input}>
                            <Octicons name="mail" size={hp(3)} color="#6C63FF" />
                            <TextInput
                                placeholder="Enter email"
                                onChangeText={value => emailRef.current = value}
                                placeholderTextColor="#999"
                                style={styles.textInput}
                            />
                        </View>

                        <View style={styles.input}>
                            <Octicons name="lock" size={hp(3)} color="#6C63FF" />
                            <TextInput
                                placeholder="Enter password"
                                onChangeText={value => passRef.current = value}
                                placeholderTextColor="#999"
                                secureTextEntry
                                style={styles.textInput}
                            />
                        </View>

                        <Text style={styles.forgot}>Forgot Password?</Text>

                        <View>
                            {
                                loading ? (
                                    <View style={{ display: "flex", justifyContent: "center", alignItems: "center" }}>
                                        <LoadingState size={hp(8)} />
                                    </View>
                                ) : (
                                    <TouchableOpacity style={styles.button}
                                        onPress={handleLogin}
                                    >
                                        <Text style={styles.buttonText}>SIGN IN</Text>
                                    </TouchableOpacity>
                                )
                            }
                        </View>

                    </View>

                    <View style={{ flexDirection: "row", gap: 5, justifyContent: "flex-end", marginTop: 5 }}>
                        <Text style={styles.subHeader}>Don't have an account?</Text>
                        <TouchableOpacity onPress={() => router.push('/signUp')}>
                            <Text style={[styles.subHeader, { color: "#6C63FF" }]}>Sign Up</Text>
                        </TouchableOpacity>
                    </View>
                </View>
            </View >
        </CustomKeyboardView>
    )
}


const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: "#F4F6FF",
    },

    main: {
        backgroundColor: "#FFFFFF",
        marginHorizontal: 20,
        borderRadius: 25,
        padding: 20, 
        shadowColor: "#000",
        shadowOffset: { width: 2, height: 10 },
        shadowOpacity: 0.15,
        shadowRadius: 20,
        elevation: 15,
        marginTop:hp(10)
    },

    image: {
        width: "100%",
        height: hp(25),
        alignSelf: "center",
        marginBottom: 10,
    },

    header: {
        fontSize: hp(3.2),
        fontWeight: "bold",
        color: "#2D2A6E",
        textAlign: "center",
        marginTop: 10,
    },

    subHeader: {
        fontSize: hp(1.8),
        color: "#7B7B7B",
        textAlign: "center",
        marginBottom: 25,
    },

    inputBox: {
        gap: 15,
    },

    input: {
        flexDirection: "row",
        alignItems: "center",
        backgroundColor: "#F0F1FF",
        paddingHorizontal: 15,
        borderRadius: 15,
        height: hp(6.5),
    },

    textInput: {
        flex: 1,
        paddingLeft: 10,
        fontSize: hp(1.9),
        color: "#000",
    },

    forgot: {
        alignSelf: "flex-end",
        color: "#6C63FF",
        fontSize: hp(1.7),
        marginTop: 5,
    },

    button: {
        backgroundColor: "#6C63FF",
        height: hp(6.8),
        borderRadius: 18,
        justifyContent: "center",
        alignItems: "center",
        marginTop: 8,
        shadowColor: "#6C63FF",
        shadowOffset: { width: 0, height: 8 },
        shadowOpacity: 0.3,
        shadowRadius: 10,
        elevation: 6,
        marginBottom: 5
    },

    buttonText: {
        color: "#FFFFFF",
        fontSize: hp(2.2),
        fontWeight: "bold",
        letterSpacing: 1,
    },
});

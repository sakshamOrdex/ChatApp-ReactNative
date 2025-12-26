import { useState, useRef, useContext } from 'react';
import { useRouter } from 'expo-router';
import { Image, StatusBar, StyleSheet, Text, TextInput, TouchableOpacity, View, Alert } from 'react-native'
import { widthPercentageToDP as wp, heightPercentageToDP as hp } from 'react-native-responsive-screen';
import { Octicons, Entypo } from "@expo/vector-icons";
import LoadingState from '../components/LoadingState';
import CustomKeyboardView from '../components/CustomKeyboardView';
import { useAuth } from '../context/authContext';

export default function SignUp() {

  const router = useRouter();
  const { register } = useAuth();

  const emailRef = useRef('');
  const passRef = useRef();
  const userRef = useRef();
  const profileRef = useRef();

  const [loading, setLoading] = useState(false)

  const handleSignUp = async () => {
    if (!emailRef.current || !passRef.current || !userRef || !profileRef) {
      Alert.alert("Sign Up", "Please fill all the fields!")
      return;
    }
    setLoading(true);

    let response=await register(emailRef.current,passRef.current,userRef.current,profileRef.current)
    setLoading(false);

    if(!response.success){
      Alert.alert('Sign Up',response.msg);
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

          <Text style={styles.header}>Hey! Welcome 👋</Text>
          <Text style={styles.subHeader}>Sign up to begin</Text>

          <View style={styles.inputBox}>
            <View style={styles.input}>
              <Entypo name="user" size={hp(3)} color="#6C63FF" />
              <TextInput
                placeholder="Enter name"
                onChangeText={value => emailRef.current = value}
                placeholderTextColor="#999"
                style={styles.textInput}
              />
            </View>
            <View style={styles.input}>
              <Octicons name="mail" size={hp(3)} color="#6C63FF" />
              <TextInput
                placeholder="Enter email"
                onChangeText={value => passRef.current = value}
                placeholderTextColor="#999"
                style={styles.textInput}
              />
            </View>

            <View style={styles.input}>
              <Octicons name="lock" size={hp(3)} color="#6C63FF" />
              <TextInput
                placeholder="Enter password"
                onChangeText={value => userRef.current = value}
                placeholderTextColor="#999"
                secureTextEntry
                style={styles.textInput}
              />
            </View>

            <View style={styles.input}>
              <Entypo name="image" size={hp(3)} color="#6C63FF" />
              <TextInput
                placeholder="Enter profile url"
                onChangeText={value => profileRef.current = value}
                placeholderTextColor="#999"
                style={styles.textInput}
              />
            </View>
            <View>
              {
                loading ? (
                  <View style={{ display: "flex", justifyContent: "center", alignItems: "center" }}>
                    <LoadingState size={hp(8)} />
                  </View>
                ) : (
                  <TouchableOpacity style={styles.button}
                    onPress={handleSignUp}
                  >
                    <Text style={styles.buttonText}>SIGN UP</Text>
                  </TouchableOpacity>
                )
              }
            </View>
            <View style={{ flexDirection: "row", gap: 5, justifyContent: "flex-end", marginTop: 5 }}>
              <Text style={styles.subHeader}>Already have an account?</Text>
              <TouchableOpacity onPress={() => router.push('/signIn')}>
                <Text style={[styles.subHeader, { color: "#6C63FF" }]}>Sign In</Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </View>
    </CustomKeyboardView>
  )
}


const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F4F6FF",
    // justifyContent: "center",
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
    marginBottom: 20,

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

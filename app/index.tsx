import { useRouter } from 'expo-router';
import { useFonts } from 'expo-font';
import { useState } from 'react';
import { Image, Pressable, StyleSheet, Text, TextInput, View } from 'react-native';
import {auth} from '../Firebase';
import { signInWithEmailAndPassword} from 'firebase/auth';
import { Ionicons } from '@expo/vector-icons';


export default function Index() {
  const [loaded] = useFonts({
    'bumble': require('../assets/images/fonts/JellyBoogie.otf'),
  });

  const router = useRouter();
    const [email, setEmail] = useState('');
    const [Passwoard, setPassword] = useState('');
    const [Message, setMessage] = useState('');
    const [showPassword, setShowPassword] = useState(false);

    const handleLogin = () => {
      signInWithEmailAndPassword(auth, email, Passwoard)
       .then(() => { 
          setMessage('Login berhasil');
          setTimeout(() => {
            router.push('/home');
          }, 2000);
       })
       
      .catch((error) => {
        setMessage('Login Gagal, Masukkan Username dan Password yang benar');
        setTimeout(() => {
          setMessage('');
        }, 3000);
        console.log(error.message);
      })
    }
  
  if (!loaded) {
    return null;
  }

  return (
    <View style={styles.container}>
      <View style={styles.loginContainer}>
      <Image source={require ('../assets/images/image/logo.png')} style={{width: 100, height: 100, marginBottom: 20,}}/>
       <Text style={{
         fontSize: 40, 
         fontFamily: 'bumble',
         color: '#0055FF',
         textShadowColor: '#FFFFFF',
         textShadowOffset: { width: 2, height: 2 },
         textShadowRadius: 3,
         marginBottom: 10,
       }}>
         Klinik Gigi
       </Text>
       
        <TextInput 
         placeholder="Email"
         placeholderTextColor={'#aaa'}
         value={email}
         onChangeText={setEmail}
         underlineColorAndroid="transparent"
         style={[styles.inputUsername, { outlineStyle: 'none' } as any]}
        />
        <View style={styles.passwordContainer}>
          <TextInput 
          placeholder="password" 
          secureTextEntry={!showPassword}
          placeholderTextColor={'#aaa'}
          value={Passwoard}
          onChangeText={setPassword}
          underlineColorAndroid="transparent"
          style={[styles.inputPassword2, { outlineStyle: 'none' } as any]}
          />
          <Pressable onPress={() => setShowPassword(!showPassword)}>
            <Ionicons name={showPassword ? 'eye-off' : 'eye'} size={18} color="gray" />
          </Pressable>
        </View>
      <Pressable style={styles.button} onPress={handleLogin}>
        <Text style={styles.buttontext}>Login</Text>
      </Pressable>

        {Message ? <Text style={{ color: 'black', textAlign:'center', marginTop:10, fontSize:12,}}>{Message}</Text> : null}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#76AEC6',
    alignItems: 'center',
    justifyContent: 'center',
  },
  loginContainer: {
    backgroundColor: '#0EC682',
    height: 450,
    width: 300,
    borderColor: '#FFFFFF',
    borderWidth: 1,
    borderRadius: 10,
    fontSize: 14,
    alignItems: 'center',
    justifyContent: 'center',
  },
  inputUsername: {
    height: 40,
    width: 250,
    margin: 13,
    padding: 10,
    borderRadius: 20,
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    marginBottom: 5,
  },

  passwordContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    height: 40,
    width: 250,
    margin: 13,
    marginBottom: 15,
    paddingHorizontal: 15,
    borderRadius: 20,
    borderWidth: 1,
    backgroundColor: '#FFFFFF',
  },
  inputPassword2: {
    flex: 1,
    height: '100%',
    paddingRight: 10,
  },

  buttontext: {
    fontSize: 20,
    textAlign:'center',
    alignItems: 'center',
  },

  button:{
    backgroundColor: '#1CC62D',
    alignItems: 'center',
    width: 100,
    height: 40,
    borderRadius: 121, 
    color: '#332E00',
    justifyContent : 'center',
    marginBottom:10,
  }
});

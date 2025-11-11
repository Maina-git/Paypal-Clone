import { View, Text, TextInput, TouchableOpacity, StyleSheet } from "react-native";
import Icon from 'react-native-vector-icons/FontAwesome';

export const SignIn = () =>{
    return (
        <View style={styles.container}>
        
        <View style={styles.logoContainer}>
            <Icon name="paypal" size={70} color="#003087"/>
        </View>

        <View style={styles.form}>
            <TextInput
             placeholder="Email"
             placeholderTextColor="#6c6c6c"
             style={styles.input}/>
            
            <TextInput
             placeholder="Password"
             placeholderTextColor="#6c6c6c"
             secureTextEntry
             style={styles.input}/>

            <Text style={styles.forgot}>Forgot?</Text>

            <TouchableOpacity style={styles.signInBtn}>
                <Text style={styles.signInText}>Log In</Text>
            </TouchableOpacity>

            <Text style={styles.orText}>or</Text>

            <TouchableOpacity style={styles.signUpBtn}>
                <Text style={styles.signUpText}>Sign Up</Text>
            </TouchableOpacity>

        </View>
        </View>
    )
}

const styles = StyleSheet.create({
container:{
    flex:1,
    justifyContent:"center",
    backgroundColor:"#fff",
    paddingHorizontal:30
},
logoContainer:{
    alignItems:"center",
    marginBottom:40
},
form:{
width:"100%",
},   
input:{
    width:"100%",
    padding:14,
    borderColor:"#d0d0d0",
    borderWidth:1,
    borderRadius:10,
    color:"#111",
    marginBottom:18,
    fontSize:15
},
forgot:{
    textAlign:"right",
    color:"#0070ba",
    marginBottom:25,
    fontSize:14,
    fontWeight:"500",
},
signInBtn:{
width:"100%",
backgroundColor:"#0070ba",
paddingVertical:16,
borderRadius:25,
alignItems:"center",
marginBottom:20
},
signInText:{
    color:"#fff",
    fontSize:17,
    fontWeight:"bold"
},
orText:{
 textAlign:"center",
 color:"#777",
 marginBottom:20
},
signUpBtn:{
 width:"100%",
 borderRadius:25,
 paddingVertical:13,
 alignItems:"center",
 borderColor:"#0070ba",
 borderWidth:1,
},
signUpText:{
    color:"#0070ba",
    fontSize:16,
    fontWeight:"600"
}
});

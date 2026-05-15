import { View, Text, TextInput, StyleSheet, TouchableOpacity } from "react-native";
import { useState } from "react";
  
interface InputProps {
  label:           string;
  value:           string;
  onChangeText:    (t: string) => void;
  placeholder?:    string;
  secureTextEntry?: boolean;
  keyboardType?:   "default" | "email-address" | "numeric";
  error?:          string;
  autoCapitalize?: "none" | "sentences" | "words";
  showValidation?: boolean;
  isValid?:        boolean;
}
 
export const Input = ({
  label, value, onChangeText, placeholder,
  secureTextEntry, keyboardType = "default", error,
  autoCapitalize = "none", showValidation, isValid,
}: InputProps) => {
  const [isPasswordVisible, setIsPasswordVisible] = useState(false);
  const showToggle = secureTextEntry;

  return (
    <View style={styles.wrapper}>
      <Text style={styles.label}>{label}</Text>
      <View style={styles.inputContainer}>
        <TextInput
          value={value}
          onChangeText={onChangeText}
          placeholder={placeholder}
          placeholderTextColor="#94A3B8"
          secureTextEntry={showToggle ? !isPasswordVisible : false}
          keyboardType={keyboardType}
          autoCapitalize={autoCapitalize}
          autoCorrect={false}
          style={[styles.input, error ? styles.inputError : null]}
        />
        <View style={styles.rightIcons}>
          {showValidation && value.length > 0 && (
            <Text style={[styles.validationIcon, isValid ? styles.validIcon : styles.invalidIcon]}>
              {isValid ? "✓" : "✕"}
            </Text>
          )}
          {showToggle && (
            <TouchableOpacity
              onPress={() => setIsPasswordVisible(!isPasswordVisible)}
              style={styles.eyeButton}
            >
              <Text style={styles.eyeIcon}>
                {isPasswordVisible ? "🙈" : "👁️"}
              </Text>
            </TouchableOpacity>
          )}
        </View>
      </View>
      {error && <Text style={styles.error}>{error}</Text>}
    </View>
  );
};
 
const styles = StyleSheet.create({
  wrapper:        { gap:6 },
  label:          { fontSize:14, fontWeight:"500", color:"#334155" },
  inputContainer: { position:"relative" },
  input:          { borderWidth:1.5, borderColor:"#CBD5E1", borderRadius:10,
                    paddingHorizontal:16, paddingVertical:13, fontSize:15,
                    color:"#0F172A", backgroundColor:"#F8FAFC", paddingRight:80 },
  inputError:     { borderColor:"#DC2626" },
  error:          { fontSize:12, color:"#DC2626" },
  rightIcons:     { position:"absolute", right:12, top:14, flexDirection:"row",
                    alignItems:"center", gap:8 },
  validationIcon: { fontSize:16 },
  validIcon:      { color:"#16A34A" },
  invalidIcon:    { color:"#DC2626" },
  eyeButton:      { padding:2 },
  eyeIcon:        { fontSize:18 },
});

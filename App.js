import React, { useState, useRef, useEffect } from "react";
import {
  View,
  Text,
  TextInput,
  Switch,
  Pressable,
  Alert,
  StyleSheet,
  ScrollView,
  KeyboardAvoidingView,
  Platform,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

export default function App() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirm, setConfirm] = useState("");
  const [subscribe, setSubscribe] = useState(false);
  const [comment, setComment] = useState("");

  const [errors, setErrors] = useState({});

  const emailRef = useRef();
  const passwordRef = useRef();
  const confirmRef = useRef();
  const commentRef = useRef();

  const validate = () => {
    const newErrors = {};

    if (!name.trim()) {
      newErrors.name = "Имя обязательно";
    } else if (name.trim().length < 2) {
      newErrors.name = "Имя должно содержать минимум 2 символа";
    }

    const emailRe =
      /^(([^<>()\[\]\\.,;:\s@"]+(\.[^<>()\[\]\\.,;:\s@"]+)*)|(".+"))@(([^<>()[\]\.,;:\s@"]+\.)+[^<>()[\]\.,;:\s@"]{2,})$/i;
    if (!email.trim()) {
      newErrors.email = "Email обязателен";
    } else if (!emailRe.test(email.trim())) {
      newErrors.email = "Неверный формат email";
    }

    if (!password) {
      newErrors.password = "Пароль обязателен";
    } else if (password.length < 6) {
      newErrors.password = "Пароль должен быть минимум 6 символов";
    }

    if (!confirm) {
      newErrors.confirm = "Подтвердите пароль";
    } else if (confirm !== password) {
      newErrors.confirm = "Пароли не совпадают";
    }

    if (comment.length > 200) {
      newErrors.comment = "Комментарий не должен превышать 200 символов";
    }

    setErrors(newErrors);
    return newErrors;
  };

  useEffect(() => {
    validate();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [name, email, password, confirm, comment]);

  const handleRegister = () => {
    const newErrors = validate();

    if (Object.keys(newErrors).length === 0) {
      Alert.alert(
        "Успех",
        `Пользователь ${name.trim()} успешно зарегистрирован.\nEmail: ${email.trim()}\nПодписка: ${
          subscribe ? "Да" : "Нет"
        }`,
        [{ text: "ОК" }]
      );

      setName("");
      setEmail("");
      setPassword("");
      setConfirm("");
      setSubscribe(false);
      setComment("");
      setErrors({});
    } else {
      const firstKey = Object.keys(newErrors)[0];
      Alert.alert("Ошибка", newErrors[firstKey]);
    }
  };

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: "#f8f9fa" }}>
      <KeyboardAvoidingView
        style={{ flex: 1 }}
        behavior={Platform.OS === "ios" ? "padding" : undefined}
        keyboardVerticalOffset={Platform.OS === "ios" ? 20 : 0}
      >
        <ScrollView
          contentContainerStyle={styles.container}
          keyboardShouldPersistTaps="handled"
        >
          <View style={styles.formWrapper}>
            <Text style={styles.heading}>Регистрация</Text>

            <View style={styles.field}>
              <Text style={styles.label}>Имя</Text>
              <TextInput
                placeholder="Введите имя"
                value={name}
                onChangeText={setName}
                returnKeyType="next"
                onSubmitEditing={() =>
                  emailRef.current && emailRef.current.focus()
                }
                style={[styles.input, errors.name && styles.inputError]}
              />
              {errors.name && <Text style={styles.error}>{errors.name}</Text>}
            </View>

            <View style={styles.field}>
              <Text style={styles.label}>Email</Text>
              <TextInput
                ref={emailRef}
                placeholder="example@mail.com"
                value={email}
                onChangeText={setEmail}
                keyboardType="email-address"
                autoCapitalize="none"
                returnKeyType="next"
                onSubmitEditing={() =>
                  passwordRef.current && passwordRef.current.focus()
                }
                style={[styles.input, errors.email && styles.inputError]}
              />
              {errors.email && <Text style={styles.error}>{errors.email}</Text>}
            </View>

            <View style={styles.field}>
              <Text style={styles.label}>Пароль</Text>
              <TextInput
                ref={passwordRef}
                placeholder="Пароль"
                value={password}
                onChangeText={setPassword}
                secureTextEntry
                returnKeyType="next"
                onSubmitEditing={() =>
                  confirmRef.current && confirmRef.current.focus()
                }
                style={[styles.input, errors.password && styles.inputError]}
              />
              {errors.password && (
                <Text style={styles.error}>{errors.password}</Text>
              )}
            </View>

            <View style={styles.field}>
              <Text style={styles.label}>Подтвердите пароль</Text>
              <TextInput
                ref={confirmRef}
                placeholder="Повторите пароль"
                value={confirm}
                onChangeText={setConfirm}
                secureTextEntry
                returnKeyType="next"
                onSubmitEditing={() =>
                  commentRef.current && commentRef.current.focus()
                }
                style={[styles.input, errors.confirm && styles.inputError]}
              />
              {errors.confirm && (
                <Text style={styles.error}>{errors.confirm}</Text>
              )}
            </View>

            <View style={styles.fieldRow}>
              <Text style={styles.label}>Подписаться на рассылку</Text>
              <Switch
                value={subscribe}
                onValueChange={setSubscribe}
                trackColor={{ false: "#ccc", true: "#ababe8ff" }}
                thumbColor={subscribe ? "#fff" : "#fff"}
              />
            </View>

            <View style={styles.field}>
              <Text style={styles.label}>Комментарий</Text>
              <TextInput
                ref={commentRef}
                placeholder="Расскажите о себе (до 200 символов)"
                value={comment}
                onChangeText={setComment}
                multiline
                numberOfLines={4}
                maxLength={200}
                style={[
                  styles.input,
                  styles.textarea,
                  errors.comment && styles.inputError,
                ]}
              />
              <View style={styles.commentRow}>
                {errors.comment ? (
                  <Text style={styles.error}>{errors.comment}</Text>
                ) : (
                  <Text style={styles.hint}>{comment.length}/200</Text>
                )}
              </View>
            </View>

            <Pressable
              onPress={handleRegister}
              style={({ pressed }) => [
                styles.button,
                pressed ? styles.buttonPressed : null,
              ]}
            >
              <Text style={styles.buttonText}>Зарегистрироваться</Text>
            </Pressable>

            <Text style={styles.note}>
              Поля валидируются в реальном времени. Нажмите
              &quot;Зарегистрироваться&quot;, чтобы увидеть ошибки или
              подтверждение.
            </Text>
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  formWrapper: {
    width: "100%",
    maxWidth: 380,
    backgroundColor: "#fff",
    padding: 20,
    borderRadius: 16,
    shadowColor: "#000",
    shadowOpacity: 0.05,
    shadowRadius: 6,
    elevation: 3,
  },

  heading: {
    fontSize: 24,
    fontWeight: "700",
    marginBottom: 20,
    color: "#1a1a1a",
    textAlign: "center",
  },

  field: {
    marginBottom: 12,
  },

  label: {
    fontSize: 14,
    color: "#333",
    marginBottom: 6,
  },

  input: {
    backgroundColor: "#fff",
    paddingHorizontal: 12,
    paddingVertical: Platform.OS === "ios" ? 12 : 8,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: "#e6e6e6",
  },

  textarea: {
    minHeight: 90,
    textAlignVertical: "top",
  },

  button: {
    marginTop: 10,
    backgroundColor: "#ababe8ff",
    paddingVertical: 14,
    borderRadius: 10,
    alignItems: "center",
    elevation: 3,
  },

  buttonPressed: {
    opacity: 0.8,
  },

  buttonText: {
    color: "#fff",
    fontWeight: "700",
    fontSize: 16,
  },

  note: {
    marginTop: 12,
    fontSize: 12,
    color: "#666",
    textAlign: "center",
  },

  error: {
    color: "#ff3b30",
    marginTop: 6,
    fontSize: 12,
  },

  inputError: {
    borderColor: "#ffccd0",
  },
  container: {
    padding: 16,
    paddingBottom: 40,
    backgroundColor: "#f8f9fa",
    flexGrow: 1,
  },
  fieldRow: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingVertical: 8,
    marginBottom: 12,
  },

  hint: {
    fontSize: 12,
    color: "#666",
    marginTop: 6,
  },
  commentRow: {
    flexDirection: "row",
    justifyContent: "space-between",
  },
});

import { useLocalSearchParams, useRouter } from "expo-router";
import { Controller, useForm } from "react-hook-form";
import * as ImagePicker from "expo-image-picker";
import {
  View,
  Text,
  TextInput,
  Pressable,
  StyleSheet,
  Image,
  Alert,
} from "react-native";
import { useState } from "react";

type SetupFormData = {
  firstName: string;
  lastName: string;
  profilePhoto: string;
};

export default function SetupScreen() {
  const router = useRouter();
  const params = useLocalSearchParams();
  const [selectedImage, setSelectedImage] = useState("");

  const {
    control,
    handleSubmit,
    setValue,
    formState: { errors },
  } = useForm<SetupFormData>({
    defaultValues: {
      firstName: "",
      lastName: "",
      profilePhoto: "",
    },
  });

  const pickImage = async () => {
    const permission = await ImagePicker.requestMediaLibraryPermissionsAsync();

    if (!permission.granted) {
      Alert.alert("Permission needed", "Please allow gallery access.");
      return;
    }

    const result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ["images"],
      allowsEditing: true,
      aspect: [1, 1],
      quality: 1,
    });

    if (!result.canceled) {
      const uri = result.assets[0].uri;
      setSelectedImage(uri);
      setValue("profilePhoto", uri, { shouldValidate: true });
    }
  };

  const onSubmit = (data: SetupFormData) => {
    router.replace("/home");
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Setup Account</Text>
      <Text style={styles.subtitle}>
        Complete your profile for {params.email ?? "your account"}
      </Text>

      <Text style={styles.label}>Profile Photo</Text>
      <Controller
        control={control}
        name="profilePhoto"
        rules={{
          required: "Profile photo is required",
        }}
        render={() => (
          <>
            <Pressable style={styles.photoButton} onPress={pickImage}>
              <Text style={styles.photoButtonText}>Choose Profile Photo</Text>
            </Pressable>

            {selectedImage ? (
              <Image source={{ uri: selectedImage }} style={styles.image} />
            ) : null}
          </>
        )}
      />
      {errors.profilePhoto && (
        <Text style={styles.error}>{errors.profilePhoto.message}</Text>
      )}

      <Text style={styles.label}>First Name</Text>
      <Controller
        control={control}
        name="firstName"
        rules={{
          required: "First Name is required",
        }}
        render={({ field: { onChange, value } }) => (
          <TextInput
            style={styles.input}
            placeholder="Enter first name"
            placeholderTextColor="#64748b"
            value={value}
            onChangeText={onChange}
          />
        )}
      />
      {errors.firstName && (
        <Text style={styles.error}>{errors.firstName.message}</Text>
      )}

      <Text style={styles.label}>Last Name</Text>
      <Controller
        control={control}
        name="lastName"
        rules={{
          required: "Last Name is required",
        }}
        render={({ field: { onChange, value } }) => (
          <TextInput
            style={styles.input}
            placeholder="Enter last name"
            placeholderTextColor="#64748b"
            value={value}
            onChangeText={onChange}
          />
        )}
      />
      {errors.lastName && (
        <Text style={styles.error}>{errors.lastName.message}</Text>
      )}

      <Pressable style={styles.button} onPress={handleSubmit(onSubmit)}>
        <Text style={styles.buttonText}>Finish Setup</Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#020617",
    justifyContent: "center",
    padding: 24,
  },
  title: {
    color: "#fff",
    fontSize: 32,
    fontWeight: "700",
    marginBottom: 8,
  },
  subtitle: {
    color: "#94a3b8",
    fontSize: 16,
    marginBottom: 24,
  },
  label: {
    color: "#e2e8f0",
    marginBottom: 8,
    fontSize: 14,
    fontWeight: "600",
  },
  input: {
    backgroundColor: "#111827",
    borderWidth: 1,
    borderColor: "#334155",
    color: "#fff",
    padding: 14,
    borderRadius: 12,
    marginBottom: 8,
  },
  error: {
    color: "#f87171",
    marginBottom: 12,
  },
  photoButton: {
    backgroundColor: "#1e293b",
    padding: 14,
    borderRadius: 12,
    alignItems: "center",
    marginBottom: 12,
  },
  photoButtonText: {
    color: "#fff",
    fontWeight: "600",
  },
  image: {
    width: 110,
    height: 110,
    borderRadius: 55,
    alignSelf: "center",
    marginBottom: 12,
    borderWidth: 2,
    borderColor: "#22c55e",
  },
  button: {
    backgroundColor: "#22c55e",
    padding: 16,
    borderRadius: 12,
    alignItems: "center",
    marginTop: 8,
  },
  buttonText: {
    color: "#03120a",
    fontWeight: "700",
    fontSize: 16,
  },
});
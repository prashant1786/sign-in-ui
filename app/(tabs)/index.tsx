import React, { useState } from "react";
import {
  SafeAreaView,
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  StatusBar,
  ScrollView,
} from "react-native";

export default function Index() {
  const [email, setEmail] = useState<string>("");
  const [password, setPassword] = useState<string>("");

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="dark-content" />

      <ScrollView
        contentContainerStyle={styles.scrollContainer}
        showsVerticalScrollIndicator={false}
      >
        {/* Logo */}
        <View style={styles.logoContainer}>
          <View style={styles.logo}>
            <View style={styles.logoDot} />
          </View>
        </View>

        {/* Heading */}
        <Text style={styles.title}>Sign In</Text>
        <Text style={styles.subtitle}>
          Let's experience the joy of telecare AI.
        </Text>

        {/* Email */}
        <Text style={styles.label}>Email Address</Text>
        <TextInput
          style={styles.input}
          placeholder="Enter your email..."
          value={email}
          onChangeText={setEmail}
          keyboardType="email-address"
          autoCapitalize="none"
        />

        {/* Password */}
        <Text style={styles.label}>Password</Text>
        <TextInput
          style={styles.input}
          placeholder="Enter your password..."
          value={password}
          onChangeText={setPassword}
          secureTextEntry
        />

        {/* Sign In Button */}
        <TouchableOpacity style={styles.signInButton}>
          <Text style={styles.signInText}>Sign In →</Text>
        </TouchableOpacity>

        {/* Social Buttons */}
        <View style={styles.socialContainer}>
          <TouchableOpacity style={styles.socialButton}>
            <Text style={styles.socialText}>f</Text>
          </TouchableOpacity>

          <TouchableOpacity style={styles.socialButton}>
            <Text style={styles.socialText}>G</Text>
          </TouchableOpacity>

          <TouchableOpacity style={styles.socialButton}>
            <Text style={styles.socialText}>◎</Text>
          </TouchableOpacity>
        </View>

        {/* Footer */}
        <Text style={styles.footerText}>
          Don’t have an account? <Text style={styles.linkText}>Sign Up.</Text>
        </Text>

        <TouchableOpacity>
          <Text style={styles.forgotText}>Forgot your password?</Text>
        </TouchableOpacity>
      </ScrollView>
    </SafeAreaView>
  );
}

const GREEN = "#8BD319";

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F7F7F7",
  },

  scrollContainer: {
    paddingHorizontal: 24,
    paddingTop: 20,
    paddingBottom: 30,
  },

  logoContainer: {
    alignItems: "center",
    marginTop: 20,
    marginBottom: 20,
  },

  logo: {
    width: 60,
    height: 60,
    alignItems: "center",
    justifyContent: "center",
  },

  logoDot: {
    width: 18,
    height: 18,
    backgroundColor: GREEN,
    borderRadius: 9,
    shadowColor: GREEN,
    shadowOpacity: 0.3,
    shadowRadius: 4,
    elevation: 4,
  },

  title: {
    fontSize: 42,
    fontWeight: "700",
    textAlign: "center",
    color: "#222",
    marginBottom: 12,
  },

  subtitle: {
    textAlign: "center",
    fontSize: 16,
    color: "#777",
    marginBottom: 36,
    lineHeight: 22,
  },

  label: {
    fontSize: 15,
    fontWeight: "600",
    color: "#333",
    marginBottom: 8,
    marginTop: 10,
  },

  input: {
    backgroundColor: "#FFFFFF",
    borderRadius: 18,
    paddingHorizontal: 20,
    paddingVertical: 16,
    fontSize: 16,
    borderWidth: 1,
    borderColor: "#E5E5E5",
    marginBottom: 14,
  },

  signInButton: {
    backgroundColor: GREEN,
    borderRadius: 18,
    paddingVertical: 18,
    alignItems: "center",
    marginTop: 16,
    shadowColor: GREEN,
    shadowOpacity: 0.25,
    shadowRadius: 8,
    elevation: 4,
  },

  signInText: {
    color: "#FFFFFF",
    fontSize: 18,
    fontWeight: "700",
  },

  socialContainer: {
    flexDirection: "row",
    justifyContent: "center",
    marginTop: 36,
    marginBottom: 28,
    gap: 16,
  },

  socialButton: {
    width: 56,
    height: 56,
    borderRadius: 18,
    backgroundColor: "#FFFFFF",
    borderWidth: 1,
    borderColor: "#E6E6E6",
    alignItems: "center",
    justifyContent: "center",
  },

  socialText: {
    fontSize: 24,
    fontWeight: "600",
    color: "#333",
  },

  footerText: {
    textAlign: "center",
    fontSize: 15,
    color: "#555",
    marginBottom: 10,
  },

  linkText: {
    color: GREEN,
    fontWeight: "600",
  },

  forgotText: {
    textAlign: "center",
    color: GREEN,
    fontSize: 15,
    fontWeight: "500",
    marginBottom: 20,
  },
});

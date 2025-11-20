import { StyleSheet, Text, View } from "react-native";

export default function Home() {
  return (
    <View style={styles.container}>
      <View style={styles.card}>
        <Text style={styles.text}>Bem-vindo</Text>
        <Text style={styles.subtitle}>Sistema em desenvolvimento</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#f5f5f7",
    alignItems: "center",
    justifyContent: "center",
    padding: 20,
  },
  card: {
    backgroundColor: "#ffffff",
    borderRadius: 16,
    padding: 32,
    alignItems: "center",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.08,
    shadowRadius: 12,
    elevation: 3,
  },
  text: {
    fontSize: 24,
    fontWeight: "700",
    color: "#1d1d1f",
    marginBottom: 8,
  },
  subtitle: {
    fontSize: 15,
    color: "#86868b",
    fontWeight: "500",
  },
});
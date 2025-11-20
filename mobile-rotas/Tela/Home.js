import { View, Text, TouchableOpacity, StyleSheet } from "react-native";
import { useNavigation } from "@react-navigation/native";

export default function HomeScreen() {
  const navigation = useNavigation();

  function onpre() {
    navigation.navigate("Descricao");
  }

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Loja de compra</Text>

      <View style={styles.card}>
        <View style={styles.cardContent}>
          <View>
            <Text style={styles.itemTitle}>Comprar pão</Text>
            <Text style={styles.itemSubtitle}>Padaria Central</Text>
          </View>
          
          <TouchableOpacity onPress={onpre} style={styles.button}>
            <Text style={styles.buttonText}>Detalhes</Text>
          </TouchableOpacity>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "#f5f5f7",
    padding: 20,
  },
  title: {
    fontSize: 32,
    fontWeight: "700",
    color: "#1d1d1f",
    marginBottom: 32,
    letterSpacing: -0.5,
  },
  card: {
    width: "100%",
    maxWidth: 380,
    backgroundColor: "#ffffff",
    borderRadius: 16,
    padding: 20,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.08,
    shadowRadius: 12,
    elevation: 3,
  },
  cardContent: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  itemTitle: {
    fontSize: 17,
    fontWeight: "600",
    color: "#1d1d1f",
    marginBottom: 4,
  },
  itemSubtitle: {
    fontSize: 14,
    color: "#86868b",
  },
  button: {
    backgroundColor: "#007aff",
    paddingHorizontal: 20,
    paddingVertical: 10,
    borderRadius: 10,
  },
  buttonText: {
    color: "#ffffff",
    fontSize: 15,
    fontWeight: "600",
  },
});
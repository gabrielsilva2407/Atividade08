import { Text, View, StyleSheet, TouchableOpacity } from "react-native";

export default function Descricao() {
  return (
    <View style={styles.container}>
      <View style={styles.card}>
        <View style={styles.header}>
          <Text style={styles.title}>Comprar pão</Text>
          <Text style={styles.category}>Alimentos</Text>
        </View>

        <View style={styles.divider} />

        <View style={styles.infoRow}>
          <Text style={styles.label}>Valor</Text>
          <Text style={styles.value}>R$ 200,00</Text>
        </View>

        <View style={styles.infoRow}>
          <Text style={styles.label}>Quantidade</Text>
          <Text style={styles.value}>10 unidades</Text>
        </View>

        <View style={styles.infoRow}>
          <Text style={styles.label}>Local</Text>
          <Text style={styles.value}>Padaria Central</Text>
        </View>

        <TouchableOpacity style={styles.buyButton}>
          <Text style={styles.buyButtonText}>Comprar agora</Text>
        </TouchableOpacity>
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
  card: {
    width: "100%",
    maxWidth: 380,
    backgroundColor: "#ffffff",
    borderRadius: 16,
    padding: 24,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.08,
    shadowRadius: 12,
    elevation: 3,
  },
  header: {
    marginBottom: 20,
  },
  title: {
    fontSize: 26,
    fontWeight: "700",
    color: "#1d1d1f",
    marginBottom: 6,
  },
  category: {
    fontSize: 15,
    color: "#86868b",
    fontWeight: "500",
  },
  divider: {
    height: 1,
    backgroundColor: "#e5e5ea",
    marginBottom: 20,
  },
  infoRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingVertical: 12,
  },
  label: {
    fontSize: 16,
    color: "#86868b",
    fontWeight: "500",
  },
  value: {
    fontSize: 16,
    color: "#1d1d1f",
    fontWeight: "600",
  },
  buyButton: {
    backgroundColor: "#34c759",
    paddingVertical: 16,
    borderRadius: 12,
    alignItems: "center",
    marginTop: 24,
  },
  buyButtonText: {
    color: "#ffffff",
    fontSize: 17,
    fontWeight: "600",
  },
});
import { StyleSheet } from "react-native";
import { COLORS } from "./theme";

export const commonStyles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    padding: 20,
    backgroundColor: COLORS.background,
  },

  title: {
    fontSize: 28,
    marginBottom: 30,
    textAlign: "center",
    fontWeight: "bold",
    color: COLORS.textPrimary,
  },

  input: {
    backgroundColor: "#fff",
    padding: 14,
    marginBottom: 15,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: COLORS.border,
  },

  primaryButton: {
    backgroundColor: COLORS.primary,
    padding: 15,
    borderRadius: 12,
    alignItems: "center",
    marginTop: 10,
  },

  primaryButtonText: {
    color: "#fff",
    fontWeight: "bold",
    fontSize: 16,
  },

  link: {
    marginTop: 20,
    textAlign: "center",
    color: COLORS.primary,
    fontWeight: "500",
  },
});

export const HomeScreenStyle = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.background,
    padding: 20,
  },

  heading: {
    fontSize: 26,
    fontWeight: "bold",
    marginBottom: 20,
    color: COLORS.textPrimary,
    textAlign: "center",
  },

  input: {
    backgroundColor: "#fff",
    padding: 14,
    marginBottom: 15,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: COLORS.border,
  },

  taskCard: {
  backgroundColor: "#fff",
  padding: 20,
  borderRadius: 20,
  marginBottom: 20,
  shadowColor: "#000",
  shadowOpacity: 0.06,
  shadowRadius: 10,
  elevation: 5,
},


  taskTitle: {
    fontSize: 18,
    fontWeight: "bold",
    color: COLORS.textPrimary,
    marginBottom: 5,
  },

  completed: {
    textDecorationLine: "line-through",
    color: COLORS.textSecondary,
  },

  priorityBadge: {
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 20,
    alignSelf: "flex-start",
    marginTop: 8,
  },

  badgeText: {
    color: "#fff",
    fontSize: 12,
    fontWeight: "500",
  },

  deleteButton: {
    backgroundColor: COLORS.danger,
    padding: 10,
    borderRadius: 10,
    marginTop: 12,
  },

  deleteButtonText: {
    color: "#fff",
    textAlign: "center",
    fontWeight: "bold",
  },

  primaryButton: {
    backgroundColor: COLORS.primary,
    padding: 15,
    borderRadius: 12,
    alignItems: "center",
  },

  primaryButtonText: {
    color: "#fff",
    fontWeight: "bold",
    fontSize: 16,
  },
  section: {
  marginTop: 20,
},

chipContainer: {
  flexDirection: "row",
  flexWrap: "wrap",
  gap: 10,
  marginTop: 10,
},

chip: {
  paddingHorizontal: 14,
  paddingVertical: 8,
  borderRadius: 20,
  backgroundColor: "#E5E7EB",
},

chipActive: {
  backgroundColor: "#4F46E5",
},

chipText: {
  fontSize: 13,
  fontWeight: "500",
},

chipTextActive: {
  color: "#fff",
},

taskMeta: {
  marginTop: 6,
  color: "#6B7280",
},

});

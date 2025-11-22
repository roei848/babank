import { View, Text, StyleSheet } from "react-native";
import { Colors } from "../../constants/style";
import MaterialIcons from '@expo/vector-icons/MaterialIcons';

const SectionTitle = ({ title, icon }) => {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>{title}</Text>
      <MaterialIcons
        name={icon}
        size={20}
        color={Colors.primary800}
        style={styles.icon}
      />
    </View>
  );
};

export default SectionTitle;

const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    backgroundColor: Colors.primary100,
    paddingVertical: 10,
    paddingHorizontal: 14,
    borderRadius: 12,
    marginBottom: 12,
    borderWidth: 1,
    borderColor: Colors.primary300,
  },

  icon: {
    marginHorizontal: 6,
  },

  title: {
    fontSize: 18,
    fontWeight: "700",
    color: Colors.primary800,
  },
});

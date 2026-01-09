import React, { useEffect, useState } from "react";
import {
  Alert,
  FlatList,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import ScreenBackground from "../components/ui/ScreenBackground";
import { Colors } from "../constants/style";
import {
  addChecklistItem,
  deleteChecklistItem,
  subscribeChecklist,
  toggleChecklistItem,
  updateChecklistItemText,
} from "../api/checklistService";

const CheckListScreen = () => {
  const [items, setItems] = useState([]);
  const [newItemText, setNewItemText] = useState("");
  const [editingId, setEditingId] = useState(null);
  const [editingText, setEditingText] = useState("");

  useEffect(() => {
    const unsubscribe = subscribeChecklist(setItems);
    return unsubscribe;
  }, []);

  const handleAddItem = async () => {
    try {
      await addChecklistItem(newItemText);
      setNewItemText("");
    } catch (error) {
      console.warn("Failed to add checklist item:", error);
      Alert.alert("שגיאה", "לא ניתן היה להוסיף את הפריט לרשימה.");
    }
  };

  const handleToggleItem = async (item) => {
    try {
      await toggleChecklistItem(item.id, !item.done);
    } catch (error) {
      console.warn("Failed to toggle checklist item:", error);
      Alert.alert("שגיאה", "לא ניתן היה לעדכן את הפריט.");
    }
  };

  const handleDeleteItem = async (id) => {
    try {
      await deleteChecklistItem(id);
    } catch (error) {
      console.warn("Failed to delete checklist item:", error);
      Alert.alert("שגיאה", "לא ניתן היה למחוק את הפריט.");
    }
  };

  const startEditing = (item) => {
    setEditingId(item.id);
    setEditingText(item.label);
  };

  const cancelEditing = () => {
    setEditingId(null);
    setEditingText("");
  };

  const saveEditing = async () => {
    try {
      await updateChecklistItemText(editingId, editingText);
      cancelEditing();
    } catch (error) {
      console.warn("Failed to update checklist item:", error);
      Alert.alert("שגיאה", "לא ניתן היה לערוך את הפריט.");
    }
  };

  const renderItem = ({ item }) => {
    const isEditing = editingId === item.id;

    if (isEditing) {
      return (
        <View style={styles.itemContainer}>
          <View style={styles.itemContent}>
            <TextInput
              style={styles.editInput}
              value={editingText}
              onChangeText={setEditingText}
              textAlign="right"
              multiline
            />
            <View style={styles.actions}>
              <TouchableOpacity
                onPress={saveEditing}
                style={styles.actionIconWrapper}
              >
                <Ionicons
                  name="checkmark-circle-outline"
                  size={24}
                  color={Colors.accent800}
                />
              </TouchableOpacity>
              <TouchableOpacity
                onPress={cancelEditing}
                style={styles.actionIconWrapper}
              >
                <Ionicons
                  name="close-circle-outline"
                  size={24}
                  color={Colors.error500}
                />
              </TouchableOpacity>
            </View>
          </View>
        </View>
      );
    }

    return (
      <TouchableOpacity
        style={styles.itemContainer}
        onPress={() => handleToggleItem(item)}
        activeOpacity={0.7}
      >
        <View style={styles.itemContent}>
          <Ionicons
            name={item.done ? "checkmark-done-outline" : "square-outline"}
            size={24}
            color={item.done ? Colors.accent800 : Colors.primary800}
            style={styles.icon}
          />
          <Text
            style={[styles.itemText, item.done && styles.itemTextDone]}
            numberOfLines={3}
          >
            {item.label}
          </Text>
          <View style={styles.actions}>
            <TouchableOpacity
              onPress={() => startEditing(item)}
              style={styles.actionIconWrapper}
            >
              <Ionicons name="create-outline" size={22} color={Colors.gray} />
            </TouchableOpacity>
            <TouchableOpacity
              onPress={() => handleDeleteItem(item.id)}
              style={styles.actionIconWrapper}
            >
              <Ionicons
                name="trash-outline"
                size={22}
                color={Colors.error500}
              />
            </TouchableOpacity>
          </View>
        </View>
      </TouchableOpacity>
    );
  };

  return (
    <ScreenBackground>
      <View style={styles.container}>
        <View style={styles.header}>
          <View style={styles.newItemRow}>
            <TextInput
              style={styles.newItemInput}
              value={newItemText}
              onChangeText={setNewItemText}
              placeholder="הוסף פריט חדש לרשימת הבדיקה"
              placeholderTextColor={Colors.gray}
              textAlign="right"
            />
            <TouchableOpacity
              onPress={handleAddItem}
              style={styles.addButtonWrapper}
              activeOpacity={0.7}
            >
              <Ionicons
                name="add-circle-outline"
                size={30}
                color={Colors.accent800}
              />
            </TouchableOpacity>
          </View>
        </View>
        <FlatList
          data={items}
          keyExtractor={(item) => item.id}
          renderItem={renderItem}
          contentContainerStyle={styles.listContent}
        />
      </View>
    </ScreenBackground>
  );
};

export default CheckListScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingHorizontal: 16,
    paddingTop: 24,
  },
  header: {
    marginBottom: 8,
  },
  title: {
    fontSize: 20,
    fontWeight: "700",
    color: Colors.primary800,
    marginBottom: 8,
    textAlign: "right",
    writingDirection: "rtl",
  },
  subtitle: {
    fontSize: 14,
    color: Colors.gray,
    marginBottom: 16,
    textAlign: "right",
    writingDirection: "rtl",
  },
  newItemRow: {
    flexDirection: "row-reverse",
    alignItems: "center",
    marginBottom: 12,
  },
  newItemInput: {
    flex: 1,
    backgroundColor: Colors.primary100,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: Colors.border,
    paddingHorizontal: 12,
    paddingVertical: 8,
    fontSize: 15,
    color: Colors.primary800,
    marginLeft: 8,
    textAlign: "right",
    writingDirection: "rtl",
  },
  addButtonWrapper: {
    justifyContent: "center",
    alignItems: "center",
  },
  listContent: {
    paddingBottom: 24,
  },
  itemContainer: {
    backgroundColor: Colors.surface,
    borderRadius: 12,
    paddingVertical: 12,
    paddingHorizontal: 12,
    marginBottom: 10,
    borderWidth: 1,
    borderColor: Colors.border,
  },
  itemContent: {
    flexDirection: "row",
    alignItems: "center",
  },
  icon: {
    marginLeft: 10,
  },
  itemText: {
    flex: 1,
    fontSize: 15,
    color: Colors.primary800,
    paddingHorizontal: 8,
  },
  itemTextDone: {
    textDecorationLine: "line-through",
    color: Colors.gray,
  },
  actions: {
    flexDirection: "row-reverse",
    alignItems: "center",
    marginLeft: 4,
  },
  actionIconWrapper: {
    marginHorizontal: 2,
  },
  editInput: {
    flex: 1,
    fontSize: 15,
    color: Colors.primary800,
    textAlign: "right",
    writingDirection: "rtl",
    paddingVertical: 4,
    paddingHorizontal: 4,
  },
});

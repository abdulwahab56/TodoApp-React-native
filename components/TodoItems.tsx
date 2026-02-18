import { MaterialIcons } from '@expo/vector-icons';
import React, { useState } from 'react';
import {
    StyleSheet,
    Text,
    TextInput,
    TouchableOpacity,
    View,
} from 'react-native';

interface Todo {
  id: string;
  title: string;
  completed: boolean;
}

interface TodoItemProps {
  item: Todo;
  onToggle: (id: string) => void;
  onDeleted: (id: string) => void;
  onUpdate: (id: string, newTitle: string) => void;
}

function TodoItems({ item, onDeleted, onToggle, onUpdate }: TodoItemProps) {
  const [isEditing, setIsEditing] = useState(false);
  const [editText, setEditText] = useState(item.title);

  const handleSave = () => {
    if (editText.trim() !== '') {
      onUpdate(item.id, editText.trim());
    }
    setIsEditing(false);
  };

  const handleCancel = () => {
    setEditText(item.title);
    setIsEditing(false);
  };

  return (
    <View style={styles.container}>
      {/* Toggle Checkbox */}
      <TouchableOpacity onPress={() => onToggle(item.id)}>
        <MaterialIcons
          name={item.completed ? 'check-box' : 'check-box-outline-blank'}
          size={24}
          color={item.completed ? '#4CAF50' : '#ccc'}
        />
      </TouchableOpacity>

      {/* Title / Input */}
      {isEditing ? (
        <TextInput
          style={[
            styles.input,
            item.completed && styles.completedInput,
          ]}
          value={editText}
          onChangeText={setEditText}
          onSubmitEditing={handleSave}
          autoFocus
        />
      ) : (
        <TouchableOpacity
          style={styles.titleContainer}
          onPress={() => !item.completed && setIsEditing(true)}
        >
          <Text
            style={[
              styles.title,
              item.completed && styles.completedText,
            ]}
          >
            {item.title}
          </Text>
        </TouchableOpacity>
      )}

      {/* Actions */}
      {isEditing ? (
        <View style={styles.actions}>
          <TouchableOpacity onPress={handleSave}>
            <MaterialIcons name="check" size={24} color="#4CAF50" />
          </TouchableOpacity>
          <TouchableOpacity onPress={handleCancel}>
            <MaterialIcons name="close" size={24} color="#F44336" />
          </TouchableOpacity>
        </View>
      ) : (
        <TouchableOpacity onPress={() => onDeleted(item.id)}>
          <MaterialIcons name="delete" size={24} color="#F44336" />
        </TouchableOpacity>
      )}
    </View>
  );
}

export default TodoItems;

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 10,
    paddingHorizontal: 12,
    backgroundColor: '#fff',
    borderRadius: 8,
    marginVertical: 4,
    elevation: 2,
  },
  titleContainer: {
    flex: 1,
    marginHorizontal: 10,
  },
  title: {
    fontSize: 16,
    color: '#333',
  },
  completedText: {
    textDecorationLine: 'line-through',
    color: '#999',
  },
  input: {
    flex: 1,
    marginHorizontal: 10,
    borderBottomWidth: 1,
    borderBottomColor: '#4CAF50',
    fontSize: 16,
    paddingVertical: 2,
  },
  completedInput: {
    color: '#999',
  },
  actions: {
    flexDirection: 'row',
    gap: 10,
  },
});

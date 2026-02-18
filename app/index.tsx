import TodoItems from "@/components/TodoItems";
import { useState } from "react";
import {
  Alert,
  FlatList,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View
} from "react-native";

interface Todo {
  id: string,
  title: string,
  completed: boolean,
};

export default function Index() {
  const [todoList, setTodoList] = useState<Todo[]>([]);
  const [task, setTask] = useState("");

  const addTodo = () => {
    if (task.trim() === "") return;

    const newTodo: Todo = {
      id: Date.now().toString(),
      title: task.trim(),
      completed: false
    }

    setTodoList([...todoList, newTodo])
    setTask("")
  }

  const deleteTodo = (id: string) => {
    Alert.alert(
      'Delete Todo',
      'Are you sure you want to delete this todo?',
      [
        { text: 'Cancel', style: 'cancel' },
        { text: 'Delete', style: 'destructive', onPress: () => setTodoList(todoList.filter((item) => item.id !== id)) }
      ]
    )
  }

  const toggleTodo = (id: string) => {
    setTodoList(
      todoList.map((item) => item.id === id ? { ...item, completed: !item.completed } : item)
    )
  }
  const updateTodo = (id: string, newTodo: string) => {
    setTodoList(
      todoList.map((item) => item.id === id ? { ...item, title: newTodo } : item)
    )
  }

  return (
    <View style={styles.container}>
      <Text style={styles.title}>
        My first React Native app Todo List
      </Text>

      <View style={styles.inputContainer}>
        <TextInput
          style={styles.input}
          placeholder="Enter Todo Here"
          value={task}
          onChangeText={setTask}
        // onSubmitEditing={addTodo}
        />

        <TouchableOpacity style={styles.button} onPress={addTodo}>
          <Text style={styles.buttonText}>Add</Text>
        </TouchableOpacity>
      </View>
      <FlatList
        data={todoList}
        keyExtractor={(item) => item.id}
        ListEmptyComponent={
          <Text>No Todo show add one!</Text>
        }
        renderItem={({ item }) => (
          <TodoItems
            item={item}
            onToggle={toggleTodo}
            onDeleted={deleteTodo}
            onUpdate={updateTodo}
          />
        )} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    backgroundColor: "#f5f5f5",
    justifyContent: "center",
  },

  title: {
    fontSize: 22,
    fontWeight: "bold",
    marginBottom: 20,
    textAlign: "center",
  },

  inputContainer: {
    flexDirection: "row",
    alignItems: "center",
  },

  input: {
    flex: 1,
    borderWidth: 1,
    borderColor: "#ccc",
    borderRadius: 8,
    paddingHorizontal: 12,
    paddingVertical: 10,
    backgroundColor: "#fff",
    marginRight: 10,
  },

  button: {
    backgroundColor: "#007bff",
    paddingVertical: 12,
    paddingHorizontal: 18,
    borderRadius: 8,
  },

  buttonText: {
    color: "#fff",
    fontWeight: "bold",
  },
  emptyText: {
    color: "#444"
  }
});

import { Text, View, TextInput } from "react-native";
import { useState } from "react";
import ToDoForm from "@/component/ToDoForm";
import ToDoList from "@/component/ToDoList";

export default function Index() {
  const [tasks, setTasks] = useState(["Do laundry", "Go to gym", "Walk dog"]);

  const addTask = (taskText) => {
    setTasks([...tasks, taskText]);
  };
  return (
    <View>
      <ToDoList tasks={tasks}/>
      <ToDoForm addTask={addTask}/>
    </View>
  );
}

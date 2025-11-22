import { StyleSheet, Text, View, TextInput, Button} from 'react-native'
import React from 'react';
import { useState } from "react";

const ToDoForm = ({ addTask}) => {
    const newTask = addTask
    const [taskText, setTaskText] = React.useState('');
  return (
    <View>
      <TextInput
            style={styles.input}
            placeholder="Add a new task..."
            onChangeText={(text) => setTaskText(text)}
            value={taskText}
        />    
        <Button title="Add Task" onPress={() => addTask(taskText)} />  
    </View>
  )
}

export default ToDoForm

const styles = StyleSheet.create({
    input:{
        borderWidth: 1,
        borderColor: "#d1d5db",
        borderRadius: 8,
        padding: 10,
        marginBottom: 10,
    }
})
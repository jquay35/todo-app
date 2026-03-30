import React, { useState } from 'react';
import { SafeAreaView, View, FlatList, StyleSheet, Keyboard } from 'react-native';
import { ThemeProvider, Input, Button, Text, CheckBox } from '@rneui/themed';

export default function App() {
  const [tasks, setTasks] = useState([
    { key: '1', description: 'Finish homework', completed: false },
    { key: '2', description: 'Study React Native', completed: true },
    { key: '3', description: 'Clean room', completed: false },
  ]);

  const [newTask, setNewTask] = useState('');

  const addTask = () => {
    if (newTask.trim() === '') return;

    const task = {
      key: Date.now().toString(),
      description: newTask.trim(),
      completed: false,
    };

    setTasks((prevTasks) => [...prevTasks, task]);
    setNewTask('');
    Keyboard.dismiss();
  };

  const toggleTaskCompletion = (key) => {
    setTasks((prevTasks) =>
      prevTasks.map((task) =>
        task.key === key ? { ...task, completed: !task.completed } : task
      )
    );
  };

  const renderItem = ({ item }) => (
    <View style={styles.taskItem}>
      <CheckBox
        checked={item.completed}
        onPress={() => toggleTaskCompletion(item.key)}
        containerStyle={styles.checkbox}
      />
      <Text style={[styles.taskText, item.completed && styles.completedTaskText]}>
        {item.description}
      </Text>
    </View>
  );

  return (
    <ThemeProvider>
      <SafeAreaView style={styles.container}>
        <Text h3 style={styles.title}>
          TODO App
        </Text>

        <Input
          placeholder="Enter a new task"
          value={newTask}
          onChangeText={setNewTask}
          onSubmitEditing={addTask}
        />

        <Button title="Add" onPress={addTask} />

        <FlatList
          data={tasks}
          renderItem={renderItem}
          keyExtractor={(item) => item.key}
        />
      </SafeAreaView>
    </ThemeProvider>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingTop: 40,
    paddingHorizontal: 20,
    backgroundColor: '#fff',
  },
  title: {
    textAlign: 'center',
    marginBottom: 20,
    color: '#000',
  },
  taskItem: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 10,
  },
  checkbox: {
    padding: 0,
    margin: 0,
    marginRight: 10,
  },
  taskText: {
    fontSize: 18,
    color: '#000',
    flex: 1,
  },
  completedTaskText: {
    textDecorationLine: 'line-through',
    textDecorationStyle: 'solid',
    color: 'gray',
  },
});
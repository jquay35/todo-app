import { Button, Text } from '@rneui/themed';
import { useRouter } from 'expo-router';
import React from 'react';
import { FlatList, StyleSheet } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

const exercises = [
  {
    id: '1',
    name: 'Push Ups',
    type: 'repetition',
    suggestedExerciseId: '2',
  },
  {
    id: '2',
    name: 'Squats',
    type: 'repetition',
    suggestedExerciseId: '3',
  },
  {
    id: '3',
    name: 'Jumping Jacks',
    type: 'repetition',
    suggestedExerciseId: '4',
  },
  {
    id: '4',
    name: 'Plank',
    type: 'duration',
    suggestedExerciseId: '1',
  },
];

export default function HomeScreen() {
  const router = useRouter();

  return (
    <SafeAreaView style={styles.container}>
      <Text h3 style={styles.title}>Exercise App</Text>
      <Text style={styles.subtitle}>Choose an exercise</Text>

      <FlatList
        data={exercises}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <Button
            title={item.name}
            containerStyle={styles.buttonContainer}
            onPress={() =>
              router.push({
                pathname: '/exercise',
                params: {
                  name: item.name,
                  type: item.type,
                  suggestedExerciseId: item.suggestedExerciseId,
                  exercises: JSON.stringify(exercises),
                },
              })
            }
          />
        )}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 16,
  },
  title: {
    textAlign: 'center',
    marginBottom: 8,
  },
  subtitle: {
    textAlign: 'center',
    marginBottom: 16,
    fontSize: 16,
  },
  buttonContainer: {
    marginVertical: 8,
  },
});
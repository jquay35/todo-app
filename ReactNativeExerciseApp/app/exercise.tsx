import { Button, Card, Text } from '@rneui/themed';
import { useLocalSearchParams, useRouter } from 'expo-router';
import React, { useEffect, useMemo, useState } from 'react';
import { StyleSheet } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

export default function ExerciseScreen() {
  const router = useRouter();
  const params = useLocalSearchParams();

  const name = String(params.name || '');
  const type = String(params.type || '');
  const suggestedExerciseId = String(params.suggestedExerciseId || '');
  const exercises = JSON.parse(String(params.exercises || '[]'));

  const [count, setCount] = useState(0);
  const [seconds, setSeconds] = useState(0);
  const [running, setRunning] = useState(false);

  const suggestedExercise = useMemo(
    () => exercises.find((item: any) => item.id === suggestedExerciseId),
    [exercises, suggestedExerciseId]
  );

  useEffect(() => {
    let timer: ReturnType<typeof setInterval>;

    if (running) {
      timer = setInterval(() => {
        setSeconds((prev) => prev + 1);
      }, 1000);
    }

    return () => {
      if (timer) clearInterval(timer);
    };
  }, [running]);

  return (
    <SafeAreaView style={styles.container}>
      <Card>
        <Card.Title>{name}</Card.Title>
        <Card.Divider />

        {type === 'repetition' ? (
          <>
            <Text style={styles.bigText}>Count: {count}</Text>

            <Button
              title="Increase Count"
              containerStyle={styles.buttonContainer}
              onPress={() => setCount(count + 1)}
            />

            <Button
              title="Reset"
              containerStyle={styles.buttonContainer}
              onPress={() => setCount(0)}
            />
          </>
        ) : (
          <>
            <Text style={styles.bigText}>Time: {seconds} sec</Text>

            <Button
              title={running ? 'Running...' : 'Start Timer'}
              containerStyle={styles.buttonContainer}
              onPress={() => setRunning(true)}
            />

            <Button
              title="Reset"
              containerStyle={styles.buttonContainer}
              onPress={() => {
                setRunning(false);
                setSeconds(0);
              }}
            />
          </>
        )}

        <Button
          title={`Suggested: ${suggestedExercise?.name || 'None'}`}
          containerStyle={styles.buttonContainer}
          onPress={() => {
            if (!suggestedExercise) return;

            router.push({
              pathname: '/exercise',
              params: {
                name: suggestedExercise.name,
                type: suggestedExercise.type,
                suggestedExerciseId: suggestedExercise.suggestedExerciseId,
                exercises: JSON.stringify(exercises),
              },
            });
          }}
        />

        <Button
          title="Home"
          type="outline"
          containerStyle={styles.buttonContainer}
          onPress={() => router.push('/')}
        />
      </Card>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 16,
  },
  bigText: {
    fontSize: 24,
    textAlign: 'center',
    marginBottom: 16,
  },
  buttonContainer: {
    marginVertical: 8,
  },
});
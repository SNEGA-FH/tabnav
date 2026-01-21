import * as React from 'react';
import { Text, View, Button, StyleSheet } from 'react-native';

export default function NotFoundScreen({ navigation, route }: any) {
  const path = route.params?.path;

  return (
    <View style={styles.notFoundContainer}>
      <Text style={styles.errorCode}>404</Text>
      <Text style={styles.errorTitle}>Page Not Found</Text>
      <Text style={styles.errorMessage}>
        {path 
          ? `The page "${path}" doesn't exist.`
          : "The page you're looking for doesn't exist."}
      </Text>
      <View style={styles.buttonContainer}>
        <Button 
          title="Go to Home" 
          onPress={() => navigation.navigate('Tabs', { screen: 'Home' })}
        />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  notFoundContainer: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    padding: 20,
    backgroundColor: '#fff',
  },
  errorCode: {
    fontSize: 72,
    fontWeight: '700',
    color: '#333',
    marginBottom: 8,
  },
  errorTitle: {
    fontSize: 24,
    fontWeight: '600',
    color: '#333',
    marginBottom: 12,
  },
  errorMessage: {
    fontSize: 16,
    color: '#666',
    textAlign: 'center',
    marginBottom: 32,
    maxWidth: 400,
  },
  buttonContainer: {
    minWidth: 150,
  },
});
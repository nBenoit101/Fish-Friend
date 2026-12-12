import { View, Text, FlatList, StyleSheet } from 'react-native';

type Catch = {
  id: string;
  friend: string;
  species: string;
  size: string;
  date: string;
};

// Mock data
const MOCK_CATCHES: Catch[] = [
  { id: '1', friend: 'Jake', species: 'Largemouth Bass', size: '18 in', date: 'Nov 2' },
  { id: '2', friend: 'Emma', species: 'Rainbow Trout', size: '14 in', date: 'Nov 1' },
  { id: '3', friend: 'Chris', species: 'Striped Bass', size: '27 in', date: 'Oct 29' },
  { id: '4', friend: 'Sam', species: 'Bluegill', size: '7 in', date: 'Oct 27' },
];

export default function FeedScreen({ email }: { email: string }) {
  return (
    <View style={styles.container}>
      <Text style={styles.welcome}>Logged in as {email}</Text>
      <FlatList
        data={MOCK_CATCHES}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <View style={styles.card}>
            <View style={styles.photo}>
              <Text style={styles.photoText}>Photo</Text>
            </View>
            <Text style={styles.species}>{item.species}</Text>
            <Text style={styles.details}>
              Caught by {item.friend} · {item.size} · {item.date}
            </Text>
          </View>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 16, backgroundColor: '#f2f6f9' },
  welcome: { color: '#666', marginBottom: 16 },
  card: { backgroundColor: '#fff', borderRadius: 10, padding: 12, marginBottom: 12 },
  photo: {
    height: 160,
    backgroundColor: '#d6eaf2',
    borderRadius: 8,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 10,
  },
  photoText: { fontSize: 16, color: '#1a5f7a' },
  species: { fontSize: 18, fontWeight: 'bold' },
  details: { color: '#666', marginTop: 4 },
});
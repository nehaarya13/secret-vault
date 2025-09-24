// app/(tabs)/vault.tsx

import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  FlatList,
  TouchableOpacity,
  SafeAreaView,
  StatusBar,
  Image,
  Dimensions,
  Platform,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';

// Import your actual photo assets
import Photo1 from '../../assets/images/photo1.jpg';
import Photo2 from '../../assets/images/photo2.jpg';
import Photo3 from '../../assets/images/photo3.jpg';

interface FileItem {
  id: string;
  name: string;
  type: 'image';
  thumbnail: any;
}

const { width } = Dimensions.get('window');
const ITEM_SIZE = (width - 60) / 2;

const DUMMY_FILES: FileItem[] = [
  // 3 Photos
  { id: '1', name: 'Vacation Photo', type: 'image', thumbnail: Photo1 },
  { id: '2', name: 'Birthday Party', type: 'image', thumbnail: Photo2 },
  { id: '3', name: 'Pet Photo', type: 'image', thumbnail: Photo3 },
];

const VaultScreen = () => {
  const renderItem = ({ item }: { item: FileItem }) => (
    <TouchableOpacity style={styles.fileCard}>
      <Image source={item.thumbnail} style={styles.thumbnail} />
      <Text numberOfLines={1} style={styles.fileName}>{item.name}</Text>
    </TouchableOpacity>
  );

  return (
    <LinearGradient
      colors={['#1a1a2e', '#16213e', '#0f3460']}
      style={styles.container}
    >
      <SafeAreaView style={styles.safeArea}>
        <StatusBar barStyle="light-content" />
        <Text style={styles.header}>My Secure Vault</Text>
        <FlatList
          data={DUMMY_FILES}
          renderItem={renderItem}
          keyExtractor={(item) => item.id}
          numColumns={2}
          columnWrapperStyle={styles.row}
          contentContainerStyle={styles.listContainer}
        />
        
        <TouchableOpacity style={styles.fab}>
          <Text style={styles.fabText}>+</Text>
        </TouchableOpacity>
      </SafeAreaView>
    </LinearGradient>
  );
};

const styles = StyleSheet.create({
  safeArea: { flex: 1 },
  container: { flex: 1 },
  header: {
    fontSize: 28,
    fontWeight: '700',
    color: '#E0E0E0',
    textAlign: 'center',
    paddingVertical: 25,
    marginTop: Platform.OS === 'android' ? 20 : 0,
    textShadowColor: 'rgba(0, 0, 0, 0.75)',
    textShadowOffset: { width: -1, height: 1 },
    textShadowRadius: 10,
  },
  listContainer: { paddingHorizontal: 10, paddingBottom: 80 },
  row: { justifyContent: 'space-between', marginBottom: 10 },
  fileCard: {
    backgroundColor: 'rgba(255, 255, 255, 0.1)',
    borderRadius: 15,
    padding: 10,
    width: ITEM_SIZE,
    aspectRatio: 1,
    alignItems: 'center',
    justifyContent: 'center',
    margin: 5,
    elevation: 5,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 5,
    overflow: 'hidden',
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.2)',
  },
  thumbnail: {
    width: '100%',
    height: '100%',
    borderRadius: 10,
    resizeMode: 'cover',
  },
  iconPlaceholder: {
    width: '100%',
    height: '100%',
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: 'rgba(0, 0, 0, 0.3)',
    borderRadius: 10,
  },
  fileCardIcon: { fontSize: 48 },
  fileName: {
    color: '#E0E0E0',
    fontSize: 14,
    fontWeight: '600',
    marginTop: 5,
    textAlign: 'center',
    width: '100%',
  },
  fab: {
    position: 'absolute',
    bottom: 30,
    right: 30,
    backgroundColor: '#007aff',
    width: 65,
    height: 65,
    borderRadius: 32.5,
    justifyContent: 'center',
    alignItems: 'center',
    elevation: 8,
    shadowColor: '#007aff',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.5,
    shadowRadius: 8,
  },
  fabText: {
    fontSize: 35,
    color: '#fff',
    fontWeight: '300',
    lineHeight: 35,
  },
});

export default VaultScreen;
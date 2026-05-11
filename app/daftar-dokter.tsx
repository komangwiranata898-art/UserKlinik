import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import React, { useState } from 'react';
import {
  FlatList,
  Pressable,
  SafeAreaView,
  StatusBar,
  StyleSheet,
  Text,
  TextInput,
  View,
} from 'react-native';

const DOCTORS = [
  {
    id: '1',
    name: 'Dr. Mutiara Ayu',
    phone: '087999876',
    specialty: 'spesialis cabut gigi',
  },
  {
    id: '2',
    name: 'Dr. Bagus Sudana',
    phone: '078987654',
    specialty: 'spesialis cabut gigi',
  },
  {
    id: '3',
    name: 'Dr. Sumianingsih',
    phone: '097654321',
    specialty: 'spesialis scaling',
  },
  {
    id: '4',
    name: 'Dr. Budi santoso',
    phone: '06457893',
    specialty: 'spesialis scaling',
  },
];

export default function DaftarDokter() {
  const router = useRouter();
  const [searchQuery, setSearchQuery] = useState('');
  const [isFocused, setIsFocused] = useState(false);

  const filteredDoctors = DOCTORS.filter(
    (doc) =>
      doc.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      doc.specialty.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const groupedDoctors = filteredDoctors.reduce((acc, curr) => {
    if (!acc[curr.specialty]) {
      acc[curr.specialty] = [];
    }
    acc[curr.specialty].push(curr);
    return acc;
  }, {} as Record<string, typeof DOCTORS>);

  const sections = Object.keys(groupedDoctors).map((specialty) => ({
    specialty,
    data: groupedDoctors[specialty],
  }));

  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar backgroundColor="#11BCC7" barStyle="dark-content" />

      <View style={styles.container}>
        <View style={styles.headerRow}>
          <Pressable onPress={() => router.back()} style={styles.backButton}>
            <Ionicons name="arrow-back" size={24} color="#4A4A4A" />
          </Pressable>
          <Text style={styles.headerTitle}>Daftar Dokter</Text>
        </View>

        <View style={styles.searchContainer}>
          <Ionicons name="search" size={20} style={styles.searchIcon} color="#A0A0A0"/>
          <TextInput
            style={[
              styles.searchInput,
              isFocused && styles.searchContainerFocused
            ]}
            placeholder="cari nama dokter atau spesialis"
            placeholderTextColor="#A0A0A0"
            value={searchQuery}
            onChangeText={setSearchQuery}
            onFocus={() => setIsFocused(true)}
            onBlur={() => setIsFocused(false)}
          />
        </View>

        <FlatList
          data={sections}
          keyExtractor={(item) => item.specialty}
          showsVerticalScrollIndicator={false}
          contentContainerStyle={styles.listContent}
          renderItem={({ item }) => (
            <View style={styles.sectionContainer}>
              <Text style={styles.sectionTitle}>{item.specialty}</Text>
              {item.data.map((doctor) => (
                <View key={doctor.id} style={styles.card}>
                  <View style={styles.avatarPlaceholder} />
                  <View style={styles.cardInfo}>
                    <Text style={styles.doctorName}>{doctor.name}</Text>
                    <Text style={styles.doctorPhone}>{doctor.phone}</Text>
                  </View>
                  <Pressable 
                    style={styles.button}
                    onPress={() => router.push({ pathname: '/booking-janji', params: { doctor: doctor.name } })}
                  >
                    <Text style={styles.buttonText}>Buat janji</Text>
                  </Pressable>
                </View>
              ))}
            </View>
          )}
        />
      </View>

      {/* Bottom Nav Removed */}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: '#11BCC7',
  },
  container: {
    flex: 1,
    paddingHorizontal: 20,
    paddingTop: 20,
  },
  headerRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 15,
  },
  backButton: {
    marginRight: 10,
    padding: 5,
  },
  headerTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#4A4A4A',
  },
 searchContainer: {
  position: 'relative',
  backgroundColor: '#F3F3F3',
  borderRadius: 25,
  height: 50,
  marginBottom: 20,
  justifyContent: 'center',
},
searchContainerFocused: {
  shadowOpacity: 0.12,
  shadowRadius: 4,
  elevation: 3,
},
searchIcon: {
  position: 'absolute',
  left: 18,
  zIndex: 1,
},

searchInput: {
  width: '100%',
  height: '100%',
  fontSize: 15,
  paddingLeft: 50,
  paddingRight: 15,
  borderRadius: 25,
},
  listContent: {
    paddingBottom: 20,
  },
  sectionContainer: {
    marginBottom: 20,
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#4A3D3D',
    marginBottom: 10,
  },
  card: {
    backgroundColor: '#fff',
    borderRadius: 8,
    flexDirection: 'row',
    padding: 15,
    marginBottom: 12,
    alignItems: 'center',
    position: 'relative',
    elevation: 2,
    shadowColor: '#000',
    shadowOpacity: 0.1,
    shadowRadius: 3,
    shadowOffset: { width: 0, height: 1 },
  },
  avatarPlaceholder: {
    width: 60,
    height: 60,
    borderRadius: 30,
    borderWidth: 1,
    borderColor: '#CCC',
    backgroundColor: '#FAFAFA',
  },
  cardInfo: {
    flex: 1,
    marginLeft: 15,
    justifyContent: 'center',
  },
  doctorName: {
    fontSize: 15,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 4,
  },
  doctorPhone: {
    fontSize: 13,
    color: '#666',
  },
  button: {
    backgroundColor: '#2CB6F2',
    paddingVertical: 6,
    paddingHorizontal: 16,
    borderRadius: 4,
    overflow: 'hidden',
    justifyContent: 'center',
    alignItems: 'center',
  },
  buttonText: {
    color: '#fff',
    fontSize: 12,
    fontWeight: '500',
  },
  buttonRedDot: {
    position: 'absolute',
    top: 0,
    right: 0,
    width: 0,
    height: 0,
    backgroundColor: 'transparent',
    borderStyle: 'solid',
    borderRightWidth: 10,
    borderTopWidth: 10,
    borderRightColor: '#FA5252',
    borderTopColor: 'transparent',
  },

});

import { Ionicons } from '@expo/vector-icons';
import React from 'react';
import {
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
  Modal,
} from 'react-native';
import { useJadwalData, removeJadwal } from './store';
import { useRouter } from 'expo-router';

export default function Jadwal() {
  const router = useRouter();
  const jadwalData = useJadwalData();
  const [cancelModalVisible, setCancelModalVisible] = React.useState(false);
  const [itemToCancel, setItemToCancel] = React.useState<string | null>(null);

  const confirmCancel = (id: string) => {
    setItemToCancel(id);
    setCancelModalVisible(true);
  };

  const handleCancel = () => {
    if (itemToCancel) {
      removeJadwal(itemToCancel);
    }
    setCancelModalVisible(false);
    setItemToCancel(null);
  };
  
  const groupedJadwal = jadwalData.reduce((acc, curr) => {
    if (!acc[curr.date]) {
      acc[curr.date] = [];
    }
    acc[curr.date].push(curr);
    return acc;
  }, {} as Record<string, typeof jadwalData>);

  const sortedDates = Object.keys(groupedJadwal).sort();

  const formatDate = (dateStr: string) => {
    const d = new Date(dateStr);
    const months = ["Januari", "Februari", "Maret", "April", "Mei", "Juni", "Juli", "Agustus", "September", "Oktober", "November", "Desember"];
    const days = ["Minggu", "Senin", "Selasa", "Rabu", "Kamis", "Jumat", "Sabtu"];
    return `${days[d.getDay()]}, ${d.getDate()} ${months[d.getMonth()]} ${d.getFullYear()}`;
  };
  return (
    <View style={styles.container}>
      <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
        <Text style={styles.pageTitle}>Jadwal</Text>

        {/* Dynamic Schedule List */}
        {sortedDates.length === 0 ? (
          <View style={[styles.card, { alignItems: 'center', paddingVertical: 40 }]}>
            <Text style={{ color: '#888', fontSize: 16 }}>Belum ada jadwal janji temu</Text>
            <Pressable 
              style={[styles.addButton, { marginTop: 20, width: '80%' }]}
              onPress={() => router.push('/booking-janji')}
            >
              <Ionicons name="add" size={24} color="#fff" style={styles.addIcon} />
              <Text style={styles.addButtonText}>Buat Janji Baru</Text>
            </Pressable>
          </View>
        ) : (
          <>
            {sortedDates.map(date => (
              <View key={date} style={styles.card}>
                <Text style={styles.scheduleTitle}>{formatDate(date)}</Text>
                
                {groupedJadwal[date].map(item => (
                  <View key={item.id} style={styles.doctorItem}>
                    <View style={styles.avatarPlaceholder} />
                    <View style={styles.doctorInfo}>
                      <Text style={styles.doctorName}>{item.doctorName}</Text>
                      <Text style={styles.doctorSpecialty}>Spesialis : {item.specialty.replace(/spesialis /i, '')}</Text>
                      <Text style={styles.doctorPhone}>{item.phone}</Text>
                      {item.note && (
                        <Text style={styles.doctorNote}>Catatan: {item.note}</Text>
                      )}
                    </View>
                    <Pressable 
                      onPress={() => confirmCancel(item.id)}
                      style={{ padding: 10 }}
                      hitSlop={{ top: 10, bottom: 10, left: 10, right: 10 }}
                    >
                      <Ionicons name="close-circle" size={24} color="#FA5252" />
                    </Pressable>
                  </View>
                ))}

                <Pressable 
                  style={styles.addButton}
                  onPress={() => router.push('/booking-janji')}
                >
                  <Ionicons name="add" size={24} color="#fff" style={styles.addIcon} />
                  <Text style={styles.addButtonText}>Tambahkan janji</Text>
                </Pressable>
              </View>
            ))}
          </>
        )}
      </ScrollView>

      {/* Custom Confirmation Modal */}
      <Modal
        visible={cancelModalVisible}
        transparent={true}
        animationType="fade"
        onRequestClose={() => setCancelModalVisible(false)}
      >
        <View style={styles.modalOverlay}>
          <View style={styles.modalContainer}>
            <Ionicons name="warning-outline" size={50} color="#FA5252" style={{ marginBottom: 15 }} />
            <Text style={styles.modalTitle}>hapus Janji</Text>
            <Text style={styles.modalMessage}>Apakah Anda yakin ingin menghapus jadwal ini?</Text>
            <View style={styles.modalButtonRow}>
              <Pressable 
                style={[styles.modalButton, styles.modalButtonCancel]} 
                onPress={() => setCancelModalVisible(false)}
              >
                <Text style={styles.modalButtonCancelText}>Tidak</Text>
              </Pressable>
              <Pressable 
                style={[styles.modalButton, styles.modalButtonConfirm]} 
                onPress={handleCancel}
              >
                <Text style={styles.modalButtonConfirmText}>Ya, hapus</Text>
              </Pressable>
            </View>
          </View>
        </View>
      </Modal>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#11BCC7',
  },
  scrollContent: {
    padding: 20,
    paddingBottom: 40,
  },
  pageTitle: {
    fontSize: 22,
    fontWeight: 'bold',
    color: '#222',
    marginBottom: 15,
  },
  card: {
    backgroundColor: '#fff',
    borderRadius: 8,
    padding: 20,
    marginBottom: 20,
    elevation: 3,
    shadowColor: '#000',
    shadowOpacity: 0.1,
    shadowRadius: 4,
    shadowOffset: { width: 0, height: 2 },
  },
  dotIndicatorContainer: {
    alignItems: 'center',
    marginTop: -5,
  },
  dotIndicator: {
    width: 5,
    height: 5,
    borderRadius: 2.5,
    backgroundColor: '#A0B4CB',
  },
  scheduleTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 15,
  },
  doctorItem: {
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#CCC',
    borderRadius: 8,
    padding: 15,
    marginBottom: 12,
  },
  avatarPlaceholder: {
    width: 60,
    height: 60,
    borderRadius: 30,
    borderWidth: 1,
    borderColor: '#555',
    marginRight: 15,
  },
  doctorInfo: {
    flex: 1,
  },
  doctorName: {
    fontSize: 15,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 2,
  },
  doctorSpecialty: {
    fontSize: 13,
    color: '#444',
    marginBottom: 2,
  },
  doctorPhone: {
    fontSize: 13,
    color: '#444',
  },
  doctorNote: {
    fontSize: 13,
    color: '#888',
    fontStyle: 'italic',
    marginTop: 4,
  },
  addButton: {
    flexDirection: 'row',
    backgroundColor: '#1C8AF0',
    borderRadius: 25,
    paddingVertical: 10,
    paddingHorizontal: 10,
    width: 210,
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 10,
    alignSelf: 'center',
  },
  addIcon: {
    marginRight: 5,
  },
  addButtonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: 'bold',
  },
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.5)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  modalContainer: {
    width: '80%',
    maxWidth: 350,
    backgroundColor: '#fff',
    borderRadius: 12,
    padding: 20,
    alignItems: 'center',
    elevation: 5,
    shadowColor: '#000',
    shadowOpacity: 0.2,
    shadowRadius: 5,
    shadowOffset: { width: 0, height: 2 },
  },
  modalTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 10,
  },
  modalMessage: {
    fontSize: 14,
    color: '#666',
    textAlign: 'center',
    marginBottom: 20,
  },
  modalButtonRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    width: '100%',
  },
  modalButton: {
    flex: 1,
    paddingVertical: 12,
    borderRadius: 8,
    alignItems: 'center',
    marginHorizontal: 5,
  },
  modalButtonCancel: {
    backgroundColor: '#E0E0E0',
  },
  modalButtonConfirm: {
    backgroundColor: '#FA5252',
  },
  modalButtonCancelText: {
    color: '#333',
    fontWeight: 'bold',
  },
  modalButtonConfirmText: {
    color: '#fff',
    fontWeight: 'bold',
  },
});

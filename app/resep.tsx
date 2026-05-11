import { Ionicons } from '@expo/vector-icons';
import React, { useState } from 'react';
import { ScrollView, StyleSheet, Text, View, Pressable, Modal } from 'react-native';

export default function Resep() {
  const [prescriptions, setPrescriptions] = useState([
    { id: '1', name: 'Amoxicilin', dose: '500 mg' },
    { id: '2', name: 'Paracetamol', dose: '500 mg' },
  ]);

  const [showCard, setShowCard] = useState(true);
  const [deleteModalVisible, setDeleteModalVisible] = useState(false);

  const handleDelete = (id: string) => {
    setPrescriptions(prev => prev.filter(p => p.id !== id));
  };
  return (
    <View style={styles.container}>
      <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
        <Text style={styles.pageTitle}>Resep</Text>

        {showCard ? (
          <View style={styles.card}>
            {/* Header Info */}
            <View style={styles.cardHeader}>
              <View style={styles.headerTextContainer}>
                <Text style={styles.dateText}>25 April 2024</Text>
                <Text style={styles.doctorName}>Dr.Adi Suartama</Text>
                <Text style={styles.doctorSpecialty}>spesialis : Cabut Gigi</Text>
              </View>
              <View style={styles.headerRightActions}>
                <View style={styles.logoContainer}>
                  <Ionicons name="medical" size={50} color="#11BCC7" />
                </View>
              </View>
            </View>

            {/* Prescription List */}
            <View style={styles.prescriptionBox}>
              {prescriptions.length === 0 ? (
                 <Text style={{color: '#999', fontStyle: 'italic', fontSize: 13}}>Tidak ada resep obat.</Text>
              ) : (
                prescriptions.map(item => (
                  <View key={item.id} style={styles.prescriptionRow}>
                    <View style={{flex: 1, flexDirection: 'row'}}>
                      <Text style={styles.drugName}>{item.name}</Text>
                      <Text style={styles.drugDose}> {item.dose}</Text>
                    </View>
                  </View>
                ))
              )}
            </View>

            {/* Doctor Notes */}
            <View style={styles.notesBox}>
              <Text style={styles.notesTitle}>Catatan Dokter</Text>
              <View style={styles.notesDivider} />
              <Text style={styles.notesText}>
                Minum obat secara teratur setelah makan, dan kembali kontrol seminggu lagi.
              </Text>
            </View>

            {/* Decorative Elements for the bottom right medicines */}
            <View style={styles.decorativeContainer}>
              <Ionicons name="flask" size={40} color="#E2E8F0" />
              <Ionicons name="medkit" size={60} color="#BFDBFE" style={{ marginLeft: -20, marginTop: 10 }} />
            </View>

            <Pressable 
              onPress={() => setDeleteModalVisible(true)} 
              style={styles.deleteCardButton}
            >
              <Ionicons name="trash" size={22} color="#FA5252" />
            </Pressable>
          </View>
        ) : (
          <View style={[styles.card, { alignItems: 'center', justifyContent: 'center', paddingVertical: 40, minHeight: 100 }]}>
            <Text style={{color: '#888', fontSize: 16}}>Belum ada resep obat.</Text>
          </View>
        )}
      </ScrollView>

      {/* Custom Confirmation Modal */}
      <Modal
        visible={deleteModalVisible}
        transparent={true}
        animationType="fade"
        onRequestClose={() => setDeleteModalVisible(false)}
      >
        <View style={styles.modalOverlay}>
          <View style={styles.modalContainer}>
            <Ionicons name="warning-outline" size={50} color="#FA5252" style={{ marginBottom: 15 }} />
            <Text style={styles.modalTitle}>Hapus Resep</Text>
            <Text style={styles.modalMessage}>Apakah Anda yakin ingin menghapus seluruh resep ini?</Text>
            <View style={styles.modalButtonRow}>
              <Pressable 
                style={[styles.modalButton, styles.modalButtonCancel]} 
                onPress={() => setDeleteModalVisible(false)}
              >
                <Text style={styles.modalButtonCancelText}>Tidak</Text>
              </Pressable>
              <Pressable 
                style={[styles.modalButton, styles.modalButtonConfirm]} 
                onPress={() => {
                  setShowCard(false);
                  setDeleteModalVisible(false);
                }}
              >
                <Text style={styles.modalButtonConfirmText}>Ya, Hapus</Text>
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
    minHeight: 400, // To give room for absolute decorative items
    position: 'relative',
    elevation: 3,
    shadowColor: '#000',
    shadowOpacity: 0.1,
    shadowRadius: 4,
    shadowOffset: { width: 0, height: 2 },
    overflow: 'hidden', // to keep decorative icons inside
  },
  cardHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 20,
  },
  headerTextContainer: {
    flex: 1,
  },
  dateText: {
    fontSize: 12,
    color: '#666',
    marginBottom: 4,
  },
  doctorName: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 2,
  },
  doctorSpecialty: {
    fontSize: 12,
    color: '#555',
  },
  logoContainer: {
    marginLeft: 10,
    justifyContent: 'center',
    alignItems: 'center',
  },
  prescriptionBox: {
    borderWidth: 1,
    borderColor: '#CCC',
    borderRadius: 6,
    padding: 12,
    marginBottom: 20,
    width: '70%',
    backgroundColor: '#fff',
    zIndex: 2, // Above decorative items
  },
  prescriptionRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 8,
  },
  drugName: {
    fontSize: 13,
    color: '#0EA5E9',
    fontWeight: '500',
  },
  drugDose: {
    fontSize: 13,
    color: '#333',
  },
  notesBox: {
    borderWidth: 1,
    borderColor: '#CCC',
    borderRadius: 6,
    padding: 15,
    width: '85%',
    backgroundColor: '#fff',
    zIndex: 2, // Above decorative items
  },
  notesTitle: {
    fontSize: 14,
    fontWeight: 'bold',
    color: '#0EA5E9',
  },
  notesDivider: {
    height: 1,
    backgroundColor: '#CCC',
    marginVertical: 8,
  },
  notesText: {
    fontSize: 13,
    color: '#333',
    lineHeight: 20,
  },
  decorativeContainer: {
    position: 'absolute',
    bottom: -10,
    right: -10,
    flexDirection: 'row',
    opacity: 0.8,
    zIndex: 1,
  },
  headerRightActions: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  deleteCardButton: {
  position: 'absolute',
  bottom: 20,
  left: 30,
  padding: 8,
  backgroundColor: '#fff',
  borderRadius: 20,
  elevation: 3,
  shadowColor: '#000',
  shadowOpacity: 0.15,
  shadowRadius: 3,
  shadowOffset: { width: 0, height: 2 },
  zIndex: 3,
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

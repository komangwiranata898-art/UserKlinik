import { Ionicons } from '@expo/vector-icons';
import React, { useState, createElement } from 'react';
import {
  Modal,
  Platform,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
} from 'react-native';
import DateTimePicker from '@react-native-community/datetimepicker';

export default function Account() {
  // State for user profile data
  const [profile, setProfile] = useState({
    name: 'Korana',
    email: 'korana@gmail.com',
    dob: '29 April 2009',
    phone: '098765436',
    address: 'Jl. Mawar No. 89 Mekar',
  });

  // State for Modal visibility
  const [isModalVisible, setModalVisible] = useState(false);

  // Temporary state for editing in Modal
  const [editData, setEditData] = useState(profile);

  // DatePicker state
  const [showDatePicker, setShowDatePicker] = useState(false);
  const [date, setDate] = useState(new Date());

  const onChangeDate = (event: any, selectedDate?: Date) => {
    if (Platform.OS === 'android') {
      setShowDatePicker(false);
    }
    
    if (event.type === 'set' || Platform.OS === 'ios') {
      if (selectedDate) {
        setDate(selectedDate);
        const months = ["Januari", "Februari", "Maret", "April", "Mei", "Juni", "Juli", "Agustus", "September", "Oktober", "November", "Desember"];
        const formattedDate = `${selectedDate.getDate()} ${months[selectedDate.getMonth()]} ${selectedDate.getFullYear()}`;
        setEditData({ ...editData, dob: formattedDate });
      }
    }
  };

  const onChangeWebDate = (text: string) => {
    // text is YYYY-MM-DD
    if (!text) return;
    const parts = text.split('-');
    if (parts.length === 3) {
      const year = parts[0];
      const monthIndex = parseInt(parts[1], 10) - 1;
      const day = parseInt(parts[2], 10);
      const months = ["Januari", "Februari", "Maret", "April", "Mei", "Juni", "Juli", "Agustus", "September", "Oktober", "November", "Desember"];
      if (monthIndex >= 0 && monthIndex < 12) {
        const formattedDate = `${day} ${months[monthIndex]} ${year}`;
        setEditData({ ...editData, dob: formattedDate });
      }
    }
  };

  const getWebDateValue = (dateStr: string) => {
    if (!dateStr) return '';
    const parts = dateStr.split(' ');
    if (parts.length === 3) {
      const day = parts[0].padStart(2, '0');
      const monthStr = parts[1];
      const year = parts[2];
      const months = ["Januari", "Februari", "Maret", "April", "Mei", "Juni", "Juli", "Agustus", "September", "Oktober", "November", "Desember"];
      let monthIndex = months.indexOf(monthStr) + 1;
      if (monthIndex > 0) {
        const month = monthIndex.toString().padStart(2, '0');
        return `${year}-${month}-${day}`;
      }
    }
    return '';
  };

  const openEditModal = () => {
    setEditData(profile);
    setModalVisible(true);
  };

  const saveProfile = () => {
    setProfile(editData);
    setModalVisible(false);
  };

  return (
    <View style={styles.container}>
      <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
        
        {/* Main Card */}
        <View style={styles.card}>
          
          {/* Header Profile Info */}
          <View style={styles.headerProfile}>
            <View style={styles.avatarPlaceholder}>
              <Ionicons name="person" size={50} color="#888" />
            </View>
            <Text style={styles.profileName}>{profile.name}</Text>
            <Text style={styles.profileEmail}>{profile.email}</Text>
          </View>
          
          <View style={styles.divider} />

          {/* User Details */}
          <View style={styles.infoBox}>
            <Ionicons name="calendar" size={24} color="#666" style={styles.infoIcon} />
            <View style={styles.infoTextContainer}>
              <Text style={styles.infoValue}>{profile.dob}</Text>
              <Text style={styles.infoLabel}>Tanggal Lahir</Text>
            </View>
          </View>

          <View style={styles.infoBox}>
            <Ionicons name="call-outline" size={24} color="#666" style={styles.infoIcon} />
            <View style={styles.infoTextContainer}>
              <Text style={styles.infoValue}>{profile.phone}</Text>
              <Text style={styles.infoLabel}>No Telepon</Text>
            </View>
          </View>

          <View style={styles.infoBox}>
            <Ionicons name="location-outline" size={24} color="#666" style={styles.infoIcon} />
            <View style={styles.infoTextContainer}>
              <Text style={styles.infoValue}>{profile.address}</Text>
              <Text style={styles.infoLabel}>Alamat</Text>
            </View>
          </View>

          {/* History Box */}
          <View style={styles.historyBox}>
            
            <View style={styles.historyItem}>
              <Ionicons name="calendar-outline" size={24} color="#666" style={styles.historyIcon} />
              <View style={styles.historyTextContainer}>
                <Text style={styles.historyTitle}>Jadwal Terakhir</Text>
                <Text style={styles.historySubText}>25 April 2024</Text>
                <Text style={styles.historySubText}>Dr.Adi Suteja</Text>
              </View>
            </View>
            
            <View style={styles.historyDivider} />
            
            <View style={styles.historyItem}>
              <Ionicons name="medical-outline" size={24} color="#666" style={styles.historyIcon} />
              <View style={styles.historyTextContainer}>
                <Text style={styles.historyTitle}>Resep Terakhir</Text>
                <Text style={styles.historySubText}>Amoxicilin 500 g</Text>
              </View>
            </View>

          </View>

          {/* Edit Button */}
          <View style={styles.buttonContainer}>
            <Pressable style={styles.editButton} onPress={openEditModal}>
              <Text style={styles.editButtonText}>Edit Profil</Text>
            </Pressable>
          </View>

        </View>

      </ScrollView>

      {/* Edit Profile Modal */}
      <Modal
        visible={isModalVisible}
        transparent={true}
        animationType="slide"
        onRequestClose={() => setModalVisible(false)}
      >
        <View style={styles.modalOverlay}>
          <View style={styles.modalContainer}>
            <Text style={styles.modalTitle}>Edit Profil</Text>

            <ScrollView showsVerticalScrollIndicator={false}>
              <View style={styles.inputGroup}>
                <Text style={styles.inputLabel}>Nama</Text>
                <TextInput
                  style={styles.input}
                  value={editData.name}
                  onChangeText={(text) => setEditData({ ...editData, name: text })}
                />
              </View>

              <View style={styles.inputGroup}>
                <Text style={styles.inputLabel}>Email</Text>
                <TextInput
                  style={styles.input}
                  value={editData.email}
                  onChangeText={(text) => setEditData({ ...editData, email: text })}
                  keyboardType="email-address"
                />
              </View>

              <View style={styles.inputGroup}>
                <Text style={styles.inputLabel}>Tanggal Lahir</Text>
                {Platform.OS === 'web' ? (
                  createElement('input', {
                    type: 'date',
                    value: getWebDateValue(editData.dob),
                    onChange: (e: any) => onChangeWebDate(e.target.value),
                    style: {
                      border: '1px solid #CCC',
                      borderRadius: '6px',
                      padding: '10px 12px',
                      fontSize: '15px',
                      color: '#333',
                      width: '100%',
                      fontFamily: 'inherit',
                      boxSizing: 'border-box'
                    }
                  })
                ) : (
                  <>
                    <Pressable
                      style={[styles.input, { justifyContent: 'center' }]}
                      onPress={() => setShowDatePicker(!showDatePicker)}
                    >
                      <Text style={{ color: editData.dob ? '#333' : '#999', fontSize: 15 }}>
                        {editData.dob || 'Pilih Tanggal'}
                      </Text>
                    </Pressable>
                    {showDatePicker && (
                      <DateTimePicker
                        value={date}
                        mode="date"
                        display="default"
                        onChange={onChangeDate}
                      />
                    )}
                  </>
                )}
              </View>

              <View style={styles.inputGroup}>
                <Text style={styles.inputLabel}>No Telepon</Text>
                <TextInput
                  style={styles.input}
                  value={editData.phone}
                  onChangeText={(text) => setEditData({ ...editData, phone: text })}
                  keyboardType="phone-pad"
                />
              </View>

              <View style={styles.inputGroup}>
                <Text style={styles.inputLabel}>Alamat</Text>
                <TextInput
                  style={[styles.input, { height: 80, textAlignVertical: 'top' }]}
                  value={editData.address}
                  onChangeText={(text) => setEditData({ ...editData, address: text })}
                  multiline
                />
              </View>
            </ScrollView>

            <View style={styles.modalActions}>
              <Pressable style={styles.cancelButton} onPress={() => setModalVisible(false)}>
                <Text style={styles.cancelButtonText}>Batal</Text>
              </Pressable>
              <Pressable style={styles.saveButton} onPress={saveProfile}>
                <Text style={styles.saveButtonText}>Simpan</Text>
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
    paddingTop: 40,
  },
  card: {
    backgroundColor: '#fff',
    borderRadius: 8,
    padding: 20,
    elevation: 3,
    shadowColor: '#000',
    shadowOpacity: 0.1,
    shadowRadius: 5,
    shadowOffset: { width: 0, height: 2 },
  },
  headerProfile: {
    alignItems: 'center',
    marginBottom: 15,
  },
  avatarPlaceholder: {
    width: 80,
    height: 80,
    borderRadius: 40,
    borderWidth: 3,
    borderColor: '#777',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 10,
  },
  profileName: {
    fontSize: 18,
    color: '#333',
  },
  profileEmail: {
    fontSize: 14,
    color: '#555',
  },
  divider: {
    height: 1,
    backgroundColor: '#CCC',
    marginBottom: 20,
  },
  infoBox: {
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#CCC',
    borderRadius: 6,
    padding: 12,
    marginBottom: 15,
  },
  infoIcon: {
    marginRight: 15,
  },
  infoTextContainer: {
    flex: 1,
  },
  infoValue: {
    fontSize: 14,
    color: '#333',
    marginBottom: 2,
  },
  infoLabel: {
    fontSize: 12,
    color: '#666',
  },
  historyBox: {
    borderWidth: 1,
    borderColor: '#CCC',
    borderRadius: 6,
    padding: 15,
    marginBottom: 20,
  },
  historyItem: {
    flexDirection: 'row',
    alignItems: 'flex-start',
  },
  historyIcon: {
    marginRight: 15,
    marginTop: 2,
  },
  historyTextContainer: {
    flex: 1,
  },
  historyTitle: {
    fontSize: 14,
    color: '#333',
    marginBottom: 4,
  },
  historySubText: {
    fontSize: 13,
    color: '#555',
  },
  historyDivider: {
    height: 1,
    backgroundColor: '#CCC',
    marginVertical: 12,
  },
  buttonContainer: {
    alignItems: 'center',
  },
  editButton: {
    backgroundColor: '#3B82F6',
    paddingVertical: 10,
    paddingHorizontal: 30,
    borderRadius: 6,
    position: 'relative',
    overflow: 'hidden',
  },
  editButtonText: {
    color: '#fff',
    fontSize: 14,
    fontWeight: '500',
  },
  // Modal Styles
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.5)',
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
  },
  modalContainer: {
    backgroundColor: '#fff',
    width: '50%',
    borderRadius: 10,
    padding: 20,
    maxHeight: '80%',
  },
  modalTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 20,
    textAlign: 'center',
  },
  inputGroup: {
    marginBottom: 15,
  },
  inputLabel: {
    fontSize: 14,
    color: '#555',
    marginBottom: 5,
  },
  input: {
    borderWidth: 1,
    borderColor: '#CCC',
    borderRadius: 6,
    paddingHorizontal: 12,
    paddingVertical: 10,
    fontSize: 15,
    color: '#333',
  },
  modalActions: {
    flexDirection: 'row',
    justifyContent: 'flex-end',
    marginTop: 20,
  },
  cancelButton: {
    paddingVertical: 10,
    paddingHorizontal: 20,
    marginRight: 10,
  },
  cancelButtonText: {
    color: '#888',
    fontSize: 16,
    fontWeight: '500',
  },
  saveButton: {
    backgroundColor: '#11BCC7',
    paddingVertical: 10,
    paddingHorizontal: 20,
    borderRadius: 6,
  },
  saveButtonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: 'bold',
  },
});

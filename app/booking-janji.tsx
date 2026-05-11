import { Ionicons } from '@expo/vector-icons';
import { useRouter, useLocalSearchParams } from 'expo-router';
import React, { useState, useRef } from 'react';
import { addJadwal } from './store';
import {
  Alert,
  Pressable,
  SafeAreaView,
  ScrollView,
  StatusBar,
  StyleSheet,
  Text,
  TextInput,
  View,
  Platform,
  Animated,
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

export default function BookingJanji() {
  const router = useRouter();
  const params = useLocalSearchParams();
  const [selectedDoctor, setSelectedDoctor] = useState((params.doctor as string) || '');
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const [note, setNote] = useState('');
  const [currentMonth, setCurrentMonth] = useState(new Date());
  const [selectedDate, setSelectedDate] = useState<Date | null>(new Date());

  const blinkAnim = useRef(new Animated.Value(0)).current;

  const triggerBlink = () => {
    blinkAnim.setValue(0);
    Animated.sequence([
      Animated.timing(blinkAnim, { toValue: 1, duration: 150, useNativeDriver: false }),
      Animated.timing(blinkAnim, { toValue: 0, duration: 150, useNativeDriver: false }),
      Animated.timing(blinkAnim, { toValue: 1, duration: 150, useNativeDriver: false }),
      Animated.timing(blinkAnim, { toValue: 0, duration: 150, useNativeDriver: false }),
      Animated.timing(blinkAnim, { toValue: 1, duration: 150, useNativeDriver: false }),
      Animated.timing(blinkAnim, { toValue: 0, duration: 150, useNativeDriver: false }),
    ]).start();
  };

  const interpolatedBorderColor = blinkAnim.interpolate({
    inputRange: [0, 1],
    outputRange: ['#CCC', '#FA5252']
  });

  const interpolatedBgColor = blinkAnim.interpolate({
    inputRange: [0, 1],
    outputRange: ['#fff', '#FEE2E2']
  });

  const interpolatedBorderWidth = blinkAnim.interpolate({
    inputRange: [0, 1],
    outputRange: [1, 1.5]
  });

  const monthsIndo = ["Januari", "Februari", "Maret", "April", "Mei", "Juni", "Juli", "Agustus", "September", "Oktober", "November", "Desember"];
  
  const handlePrevMonth = () => {
    setCurrentMonth(new Date(currentMonth.getFullYear(), currentMonth.getMonth() - 1, 1));
  };

  const handleNextMonth = () => {
    setCurrentMonth(new Date(currentMonth.getFullYear(), currentMonth.getMonth() + 1, 1));
  };

  const handlePrevYear = () => {
    setCurrentMonth(new Date(currentMonth.getFullYear() - 1, currentMonth.getMonth(), 1));
  };

  const handleNextYear = () => {
    setCurrentMonth(new Date(currentMonth.getFullYear() + 1, currentMonth.getMonth(), 1));
  };

  const generateCalendar = (date: Date) => {
    const year = date.getFullYear();
    const month = date.getMonth();
    const firstDay = new Date(year, month, 1).getDay();
    const daysInMonth = new Date(year, month + 1, 0).getDate();
    const prevMonthDays = new Date(year, month, 0).getDate();
    
    const calendarRows = [];
    let dayCount = 1;
    let nextMonthDayCount = 1;
    
    for (let i = 0; i < 6; i++) {
      const row = [];
      for (let j = 0; j < 7; j++) {
        if (i === 0 && j < firstDay) {
          row.push({ day: prevMonthDays - firstDay + j + 1, isCurrentMonth: false, date: new Date(year, month - 1, prevMonthDays - firstDay + j + 1) });
        } else if (dayCount > daysInMonth) {
          row.push({ day: nextMonthDayCount, isCurrentMonth: false, date: new Date(year, month + 1, nextMonthDayCount) });
          nextMonthDayCount++;
        } else {
          row.push({ day: dayCount, isCurrentMonth: true, date: new Date(year, month, dayCount) });
          dayCount++;
        }
      }
      calendarRows.push(row);
      if (dayCount > daysInMonth) break;
    }
    return calendarRows;
  };

  const groupedDoctors = DOCTORS.reduce((acc, curr) => {
    if (!acc[curr.specialty]) {
      acc[curr.specialty] = [];
    }
    acc[curr.specialty].push(curr);
    return acc;
  }, {} as Record<string, typeof DOCTORS>);

  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar backgroundColor="#11BCC7" barStyle="dark-content" />

      <ScrollView contentContainerStyle={styles.scrollContainer} showsVerticalScrollIndicator={false}>
        <View style={styles.card}>
          <View style={styles.headerContainer}>
            <Pressable onPress={() => router.back()} style={styles.backButton}>
              <Ionicons name="arrow-back" size={24} color="#4A4A4A" />
            </Pressable>
            <Text style={styles.headerTitle}>Form buat janji</Text>
          </View>

          {/* Pilih Dokter Section */}
          <View style={styles.section}>
            <Text style={styles.label}>Pilih Dokter</Text>
            <View>
              <Pressable onPress={() => setIsDropdownOpen(!isDropdownOpen)}>
                <Animated.View
                  style={[
                    styles.dropdown,
                    isDropdownOpen && { borderBottomLeftRadius: 0, borderBottomRightRadius: 0 },
                    { 
                      borderColor: interpolatedBorderColor, 
                      backgroundColor: interpolatedBgColor,
                      borderWidth: interpolatedBorderWidth
                    }
                  ]}
                >
                  <Text
                    style={selectedDoctor ? styles.dropdownText : styles.dropdownPlaceholder}
                  >
                    {selectedDoctor || 'Cari Dokter'}
                  </Text>
                  <Ionicons
                    name={isDropdownOpen ? 'caret-up' : 'caret-down'}
                    size={18}
                    color="#D34C68" /* Colorful triangle from image */
                  />
                </Animated.View>
              </Pressable>

              {isDropdownOpen && (
                <View style={styles.dropdownListContainer}>
                  <ScrollView nestedScrollEnabled style={{ maxHeight: 250 }}>
                    {Object.entries(groupedDoctors).map(([specialty, docs]) => (
                      <View key={specialty}>
                        <Text style={styles.dropdownSpecialtyHeader}>{specialty}</Text>
                        {docs.map((doc) => (
                          <Pressable
                            key={doc.id}
                            style={styles.dropdownItem}
                            onPress={() => {
                              setSelectedDoctor(doc.name);
                              setIsDropdownOpen(false);
                            }}
                          >
                            <Text style={styles.dropdownItemText}>{doc.name}</Text>
                          </Pressable>
                        ))}
                      </View>
                    ))}
                  </ScrollView>
                </View>
              )}
            </View>
          </View>

          {/* Pilih Tanggal Section */}
          <View style={styles.section}>
            <Text style={styles.label}>Pilih Tangal</Text>
            <View style={styles.calendarContainer}>
              <View style={styles.calendarHeader}>
                <View style={{ flexDirection: 'row', alignItems: 'center' }}>
                  <Pressable onPress={handlePrevYear} style={{ padding: 5 }}>
                    <Ionicons name="play-back" size={16} color="#4A90E2" />
                  </Pressable>
                  <Pressable onPress={handlePrevMonth} style={{ padding: 5 }}>
                    <Ionicons name="chevron-back" size={20} color="#4A90E2" />
                  </Pressable>
                </View>
                <Text style={styles.calendarMonth}>{`${monthsIndo[currentMonth.getMonth()]} ${currentMonth.getFullYear()}`}</Text>
                <View style={{ flexDirection: 'row', alignItems: 'center' }}>
                  <Pressable onPress={handleNextMonth} style={{ padding: 5 }}>
                    <Ionicons name="chevron-forward" size={20} color="#4A90E2" />
                  </Pressable>
                  <Pressable onPress={handleNextYear} style={{ padding: 5 }}>
                    <Ionicons name="play-forward" size={16} color="#4A90E2" />
                  </Pressable>
                </View>
              </View>

              <View style={styles.calendarDaysRow}>
                {['Min', 'Sen', 'Sel', 'Rab', 'Kam', 'Jum', 'Sab'].map((day, index) => (
                  <Text key={day} style={[styles.calendarDayText, (index === 0 || index === 6) ? { color: '#4A90E2' } : { color: '#333' }]}>
                    {day}
                  </Text>
                ))}
              </View>

              <View style={styles.calendarDatesGrid}>
                {generateCalendar(currentMonth).map((row, rowIndex) => (
                  <View key={rowIndex} style={styles.calendarDateRow}>
                    {row.map((cell, cellIndex) => {
                      const isSelected = selectedDate && 
                        cell.date.getDate() === selectedDate?.getDate() && 
                        cell.date.getMonth() === selectedDate?.getMonth() &&
                        cell.date.getFullYear() === selectedDate?.getFullYear();
                      
                      return (
                        <Pressable 
                          key={cellIndex}
                          style={isSelected ? styles.calendarDateSelected : { width: 30, height: 30, justifyContent: 'center', alignItems: 'center' }}
                          onPress={() => setSelectedDate(cell.date)}
                        >
                          <Text style={[
                            isSelected ? styles.calendarDateSelectedText :
                            (cellIndex === 0 || cellIndex === 6) ? styles.calendarDateTextBlue : styles.calendarDateText,
                            !cell.isCurrentMonth && !isSelected ? { opacity: 0.3 } : {}
                          ]}>
                            {cell.day}
                          </Text>
                          {isSelected && (
                            <View style={[styles.dotIndicator, { position: 'absolute', bottom: -6 }]} />
                          )}
                        </Pressable>
                      );
                    })}
                  </View>
                ))}
              </View>
            </View>
          </View>

          {/* Catatan Section */}
          <View style={styles.section}>
            <Text style={styles.label}>Catatan</Text>
            <TextInput
              style={styles.textArea}
              placeholder="Tambahkan Catatan (opsional)"
              placeholderTextColor="#999"
              multiline
              textAlignVertical="top"
              value={note}
              onChangeText={setNote}
            />
          </View>

          {/* Submit Button */}
          <View style={styles.submitContainer}>
            <Pressable 
              style={styles.submitButton}
              onPress={async () => {
                if (!selectedDoctor || selectedDoctor.trim() === '') {
                  triggerBlink();
                  return;
                }
                if (!selectedDate) {
                  if (Platform.OS === 'web') {
                    window.alert('Harap pilih tanggal terlebih dahulu.');
                  } else {
                    Alert.alert('Perhatian', 'Harap pilih tanggal terlebih dahulu.');
                  }
                  return;
                }
                
                // Find doctor info
                const docInfo = DOCTORS.find(d => d.name === selectedDoctor);
                
                // Format date to ISO string for sorting
                const dateISO = new Date(selectedDate.getTime() - (selectedDate.getTimezoneOffset() * 60000)).toISOString().split('T')[0];

                await addJadwal({
                  date: dateISO,
                  doctorName: selectedDoctor,
                  specialty: docInfo?.specialty || '',
                  phone: docInfo?.phone || '',
                  note: note.trim() !== '' ? note.trim() : undefined,
                });

                router.replace('/home?tab=Jadwal');
              }}
            >
              <Text style={styles.submitButtonText}>Buat janji</Text>
            </Pressable>
          </View>
        </View>
      </ScrollView>

      {/* Bottom Nav Removed */}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: '#11BCC7',
  },
  scrollContainer: {
    flexGrow: 1,
    padding: 20,
    paddingBottom: 40,
  },
  card: {
    backgroundColor: '#fff',
    borderRadius: 8,
    padding: 20,
    elevation: 4,
    shadowColor: '#000',
    shadowOpacity: 0.1,
    shadowRadius: 5,
    shadowOffset: { width: 0, height: 2 },
  },
  headerContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    borderBottomWidth: 1,
    borderBottomColor: '#CCC',
    paddingBottom: 10,
    marginBottom: 20,
  },
  backButton: {
    marginRight: 10,
    padding: 5,
  },
  headerTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#4A4A4A',
  },
  section: {
    marginBottom: 20,
  },
  label: {
    fontSize: 14,
    fontWeight: 'bold',
    color: '#4A4A4A',
    marginBottom: 8,
  },
  dropdown: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#CCC',
    borderRadius: 6,
    paddingHorizontal: 12,
    paddingVertical: 10,
    backgroundColor: '#fff',
  },
  dropdownPlaceholder: {
    color: '#888',
    fontSize: 14,
  },
  dropdownText: {
    color: '#333',
    fontSize: 14,
  },
  dropdownListContainer: {
    backgroundColor: '#fff',
    borderWidth: 1,
    borderColor: '#CCC',
    borderTopWidth: 0,
    borderBottomLeftRadius: 6,
    borderBottomRightRadius: 6,
  },
  dropdownSpecialtyHeader: {
    backgroundColor: '#F3F3F3',
    paddingVertical: 8,
    paddingHorizontal: 12,
    fontWeight: 'bold',
    color: '#666',
    fontSize: 13,
    textTransform: 'capitalize',
  },
  dropdownItem: {
    paddingVertical: 12,
    paddingHorizontal: 16,
    borderBottomWidth: 1,
    borderBottomColor: '#F0F0F0',
  },
  dropdownItemText: {
    fontSize: 14,
    color: '#333',
  },
  calendarContainer: {
    backgroundColor: '#F8FAFC',
    borderRadius: 8,
    padding: 15,
    borderWidth: 1,
    borderColor: '#EFEFEF',
  },
  calendarHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 15,
  },
  calendarMonth: {
    fontSize: 15,
    fontWeight: 'bold',
    color: '#333',
  },
  calendarDaysRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 10,
  },
  calendarDayText: {
    fontSize: 12,
    color: '#4A90E2',
    width: 30,
    textAlign: 'center',
  },
  calendarDatesGrid: {
    flexDirection: 'column',
  },
  calendarDateRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 10,
    alignItems: 'center',
  },
  calendarDateText: {
    fontSize: 13,
    color: '#333',
    width: 30,
    textAlign: 'center',
  },
  calendarDateTextBlue: {
    fontSize: 13,
    color: '#4A90E2',
    width: 30,
    textAlign: 'center',
  },
  calendarDateSelected: {
    width: 30,
    height: 30,
    borderRadius: 15,
    backgroundColor: '#3B82F6',
    justifyContent: 'center',
    alignItems: 'center',
  },
  calendarDateSelectedText: {
    fontSize: 13,
    color: '#fff',
    fontWeight: 'bold',
  },
  dotIndicatorContainer: {
    alignItems: 'center',
    marginTop: -5,
  },
  dotIndicator: {
    width: 4,
    height: 4,
    borderRadius: 2,
    backgroundColor: '#A0B4CB',
  },
  textArea: {
    borderWidth: 1,
    borderColor: '#CCC',
    borderRadius: 6,
    padding: 12,
    fontSize: 14,
    color: '#090909ff',
    minHeight: 80,
    backgroundColor: '#fff',
  },
  submitContainer: {
    alignItems: 'center',
    marginTop: 10,
    marginBottom: 10,
  },
  submitButton: {
    backgroundColor: '#3B82F6', // Blue color similar to gradient
    paddingVertical: 12,
    borderRadius: 25,
    width: 150,
    alignItems: 'center',
    elevation: 3,
    shadowColor: '#3B82F6',
    shadowOpacity: 0.4,
    shadowRadius: 5,
    shadowOffset: { width: 0, height: 2 },
  },
  submitButtonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: 'bold',
  },

});

import { useState, useEffect } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';

export type JadwalItem = {
  id: string;
  date: string;
  doctorName: string;
  specialty: string;
  phone: string;
  note?: string;
};

const STORAGE_KEY = '@jadwal_klinik_data';

// In-memory cache
let jadwalCache: JadwalItem[] = [];
let isLoaded = false;
const listeners: Set<() => void> = new Set();

const notifyListeners = () => {
  listeners.forEach((l) => l());
};

const loadData = async () => {
  try {
    const jsonValue = await AsyncStorage.getItem(STORAGE_KEY);
    if (jsonValue != null) {
      jadwalCache = JSON.parse(jsonValue);
    }
  } catch (e) {
    console.error('Error loading jadwal', e);
  } finally {
    isLoaded = true;
    notifyListeners();
  }
};

// Initialize load
loadData();

export const addJadwal = async (item: Omit<JadwalItem, 'id'>) => {
  const newItem = { ...item, id: Date.now().toString() };
  jadwalCache = [...jadwalCache, newItem];
  notifyListeners();
  try {
    await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(jadwalCache));
  } catch (e) {
    console.error('Error saving jadwal', e);
  }
};

export const removeJadwal = async (id: string) => {
  jadwalCache = jadwalCache.filter(item => item.id !== id);
  notifyListeners();
  try {
    await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(jadwalCache));
  } catch (e) {
    console.error('Error saving jadwal', e);
  }
};

export const useJadwalData = () => {
  const [data, setData] = useState<JadwalItem[]>(jadwalCache);

  useEffect(() => {
    const listener = () => setData([...jadwalCache]);
    listeners.add(listener);
    // In case data loaded before effect mounted
    if (isLoaded) {
      listener();
    }
    return () => {
      listeners.delete(listener);
    };
  }, []);

  return data;
};

import { Ionicons } from '@expo/vector-icons';
import { Image } from 'expo-image';
import { useRouter, useLocalSearchParams } from 'expo-router';
import React, { useEffect, useRef, useState } from 'react';
import { Animated, Modal, Pressable, ScrollView, StatusBar, StyleSheet, Text, useWindowDimensions, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import Account from './account';
import Jadwal from './jadwal';
import Resep from './resep';

export default function Home() {
  const router = useRouter();
  const { width } = useWindowDimensions();
  const slideWidth = width - 60; // marginHorizontal 30 on both sides
  const scrollViewRef = useRef<ScrollView>(null);
  const [activeTab, setActiveTab] = useState('Home');
  const [isProfileModalVisible, setProfileModalVisible] = useState(false);
  
  const params = useLocalSearchParams();
  
  useEffect(() => {
    if (params.tab && typeof params.tab === 'string') {
      setActiveTab(params.tab);
    }
  }, [params.tab]);

  // Calculate initial position dynamically for responsiveness
  const initialTabWidth = (width - 30) / 4;
  const initialPos = (0 * initialTabWidth) + (initialTabWidth / 2) - 34;
  const translateX = useRef(new Animated.Value(initialPos)).current;

  useEffect(() => {
    const tabWidth = (width - 30) / 4;
    const tabIndex = ['Home', 'Jadwal', 'Resep', 'Account'].indexOf(activeTab);
    const toValue = (tabIndex * tabWidth) + (tabWidth / 2) - 34;

    Animated.spring(translateX, {
      toValue,
      useNativeDriver: true,
      friction: 6,
      tension: 50,
    }).start();
  }, [activeTab, width, translateX]);

  const handleNavPress = (
    tab: 'Home' | 'Jadwal' | 'Resep' | 'Account'
  ) => {
    setActiveTab(tab);
  };

  useEffect(() => {
    let currentIndex = 0;
    const interval = setInterval(() => {
      currentIndex = (currentIndex + 1) % 3;
      scrollViewRef.current?.scrollTo({
        x: currentIndex * slideWidth,
        animated: true,
      });
    }, 3000);

    return () => clearInterval(interval);
  }, [slideWidth]);

  return (
    <SafeAreaView style={styles.safeArea} edges={['top']}>
      <StatusBar backgroundColor="#030a0aff" barStyle="light-content" />
      
      {activeTab === 'Home' && (
      <ScrollView contentContainerStyle={styles.scrollContent} bounces={false} showsVerticalScrollIndicator={false}>
        
        {/* Top Banner section */}
            <View style={styles.headerRow}>
                <View>
                    <Text style={styles.greetingText}>Selamat Datang,</Text>
                    <Text style={styles.nameText}>Korana</Text>
                </View>
                <Pressable style={styles.notificationContainer} onPress={() => setProfileModalVisible(true)}>
                    <Ionicons name="person-circle" size={50} color="#101010ff" />
                </Pressable>
            </View>

            <View style={styles.bannerImageContainer}>
                <Image 
                    source={require('../assets/images/image/bannerTop.png')} 
                    style={styles.bannerImage} 
                    contentFit="fill" 
                />
            </View>

        {/* Testimonial Section */}
        <View style={styles.testimonialContainer}>
          <ScrollView 
            ref={scrollViewRef}
            horizontal 
            showsHorizontalScrollIndicator={false} 
            pagingEnabled 
            style={styles.testimonialScroll}
          >
            <View style={[styles.testimonialSlide, { width: slideWidth }]}>
              <Image source={require('../assets/images/image/test1.png')} style={styles.testimonialImage} contentFit="fill" />
            </View>
            <View style={[styles.testimonialSlide, { width: slideWidth }]}>
              <Image source={require('../assets/images/image/test2.png')} style={styles.testimonialImage} contentFit="fill" />
            </View>
          </ScrollView>
        </View>

        {/* 3 Action Cards */}
        <View style={styles.actionRow}>
            <Pressable style={styles.actionCard} onPress={() => router.push('/daftar-dokter')}>
                <Image source={require('../assets/images/image/Dokter.png')} style={styles.actionIcon} contentFit="fill" />
            </Pressable>
          
            <Pressable style={styles.actionCard} onPress={() => router.push('/booking-janji')}>
                <Image source={require('../assets/images/image/booking.png')} style={styles.actionIcon} contentFit="fill" />
            </Pressable>
            
            <Pressable style={styles.actionCard} onPress={() => router.push('/konsultasi-online')}>
                <Image source={require('../assets/images/image/konsul.png')} style={styles.actionIcon} contentFit="fill" />
            </Pressable>
        </View>
        
      </ScrollView>
      )}

      {activeTab === 'Jadwal' && <View style={styles.screenContainer}><Jadwal /></View>}
      {activeTab === 'Resep' && <View style={styles.screenContainer}><Resep /></View>}
      {activeTab === 'Account' && <View style={styles.screenContainer}><Account /></View>}

      {/* Bottom Navigation Bar */}
      <View style={styles.bottomNavBar}>
        <Animated.View
          style={[
            styles.floatingCircle,
            {
              transform: [{ translateX }],
            },
          ]}
        >
          <Ionicons
            name={
              activeTab === 'Home' ? 'home' : 
              activeTab === 'Jadwal' ? 'grid' : 
              activeTab === 'Resep' ? 'document-text' : 'person'
            }
            size={28}
            color="#fff"
          />
        </Animated.View>

        <View style={styles.navItem}>
          <Pressable 
              style={styles.iconHitArea} 
              onPress={() => handleNavPress('Home')}
          >
              <Ionicons name="home-outline" size={28} color={activeTab === 'Home' ? "transparent" : "#999"} />
          </Pressable>
        </View>

        <View style={styles.navItem}>
          <Pressable 
              style={styles.iconHitArea} 
              onPress={() => handleNavPress('Jadwal')}
          >
              <Ionicons name="grid-outline" size={28} color={activeTab === 'Jadwal' ? "transparent" : "#999"} />
          </Pressable>
        </View>

        <View style={styles.navItem}>
          <Pressable 
              style={styles.iconHitArea} 
              onPress={() => handleNavPress('Resep')}
          >
              <Ionicons name="document-text-outline" size={28} color={activeTab === 'Resep' ? "transparent" : "#999"} />
          </Pressable>
        </View>

        <View style={styles.navItem}>
          <Pressable 
              style={styles.iconHitArea} 
              onPress={() => handleNavPress('Account')}
          >
              <Ionicons name="person-outline" size={28} color={activeTab === 'Account' ? "transparent" : "#999"} />
          </Pressable>
        </View>
      </View>

      {/* Profile Modal */}
      <Modal
        visible={isProfileModalVisible}
        transparent={true}
        animationType="fade"
        onRequestClose={() => setProfileModalVisible(false)}
      >
        <Pressable style={styles.modalOverlay} onPress={() => setProfileModalVisible(false)}>
          <View style={styles.profileModalContainer}>
            <View style={styles.modalAvatarPlaceholder}>
              <Ionicons name="person" size={50} color="#888" />
            </View>
            <Text style={styles.modalEmailText}>korana@gmail.com</Text>
            <Text style={styles.modalNameText}>Korana</Text>
            
            <View style={styles.modalDivider} />
            
            <Pressable 
              style={styles.seeMoreButton} 
              onPress={() => {
                setProfileModalVisible(false);
                setActiveTab('Account');
              }}
            >
              <Text style={styles.seeMoreText}>Lihat Selengkapnya</Text>
            </Pressable>
          </View>
        </Pressable>
      </Modal>

    </SafeAreaView>
  );
}


const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: '#0BA8A8',
  },
  screenContainer: {
    flex: 1,
    backgroundColor: '#f5f5f5',
  },
  scrollContent: {
    paddingBottom: 90, // safely clear bottom nav bar
    paddingTop: 10,
  },
  headerRow: {
    backgroundColor: '#5FA7F5',
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingTop: 16,
    marginHorizontal: 30,       
    padding: 15,
    borderRadius: 10,
  },
  greetingText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '500',
  },
  nameText: {
    color: '#fff',
    fontSize: 20,
    fontWeight: 'bold',
    marginTop: 2,
  },
  notificationContainer: {
    position: 'relative',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 4,
  },
  badgeContainer: {
    position: 'absolute',
    top: -2,
    right: -4,
    backgroundColor: '#FA5252',
    height: 18,
    width: 18,
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 1.5,
    borderColor: '#5FA7F5',
  },
  bannerImageContainer: {
    height: 180,      
    marginHorizontal: 30,
    marginBottom: 16,
    elevation: 5,
    shadowColor: '#aeebb8ff',
    shadowOpacity: 1,
    shadowRadius: 5,
    shadowOffset: { width: 0, height: 2 },
    alignItems: 'center',
  },
  bannerImage: {
    width: '100%',
    height: '100%',
  },
  actionRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginHorizontal: 50,
    marginTop: 30,
    marginBottom: 100,
  },
  actionCard: {
    width: '30%',
    maxWidth: 180,
    aspectRatio: 1,
  },
  actionIcon: {
    width: '100%',
    height: '100%',
  },

  testimonialContainer: {
    marginHorizontal: 30,
    marginBottom: 20,
    borderRadius: 12,
    overflow: 'hidden',
    aspectRatio: 2.20,
    backgroundColor: '#fff',
    elevation: 5,
    shadowColor: '#aeebb8ff',
    shadowOpacity: 1,
    shadowRadius: 5,
    shadowOffset: { width: 1, height: 2 },
  },
  testimonialScroll: {
    width: '100%',
  },
  testimonialSlide: {
    aspectRatio: 2.18,
    position: 'relative',
  },
  testimonialImage: {
    width: '100%',
    height: '100%',
    borderRadius: 12,
  },
  testimonialOverlay: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    backgroundColor: 'rgba(0,0,0,0.5)',
    paddingVertical: 8,
    paddingHorizontal: 12,
  },
  testimonialText: {
    color: '#fff',
    fontSize: 13,
    fontStyle: 'italic',
    textAlign: 'center',
    fontWeight: '500',
  },
  actionBadge: {
    position: 'absolute',
    top: 6,
    right: 6,
  },
  bottomBannerContainer: {
    marginHorizontal: 16,
    height: 180,
    borderRadius: 12,
    overflow: 'hidden',
    elevation: 3,
    shadowColor: '#000',
    shadowOpacity: 0.1,
    shadowRadius: 3,
    shadowOffset: { width: 0, height: 2 },
    backgroundColor: '#fff',
    position: 'relative',
  },
  bottomBannerImage: {
    width: '100%',
    height: '100%',
  },
  bottomNavBar: {
    flexDirection: 'row',
    backgroundColor: '#fff',
    height: 70,
    elevation: 10,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 10,
    position: 'relative',
  },
  navItem: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    height: '100%',
  },
  iconHitArea: {
    width: 40,
    height: 40,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 20,
  },
  floatingCircle: {
    position: 'absolute',
    top: -12,
    left: 0,
    width: 68,
    height: 68,
    borderRadius: 34,
    backgroundColor: '#A65CF0', // Vibrant purple from image
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 6,
    borderColor: '#fff', // Creates the bump cutout illusion
    zIndex: 10,
    elevation: 5,
    shadowColor: '#A65CF0',
    shadowOffset: { width: 0, height: 5 },
    shadowOpacity: 0.4,
    shadowRadius: 6,
  },
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.5)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  profileModalContainer: {
    backgroundColor: '#fff',
    width: 300,
    borderRadius: 12,
    padding: 20,
    alignItems: 'center',
    elevation: 5,
    shadowColor: '#000',
    shadowOpacity: 0.2,
    shadowRadius: 5,
    shadowOffset: { width: 0, height: 2 },
  },
  modalAvatarPlaceholder: {
    width: 80,
    height: 80,
    borderRadius: 40,
    borderWidth: 3,
    borderColor: '#777',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 10,
  },
  modalEmailText: {
    fontSize: 14,
    color: '#555',
    marginBottom: 4,
  },
  modalNameText: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 15,
  },
  modalDivider: {
    height: 1,
    backgroundColor: '#EEE',
    width: '100%',
    marginBottom: 15,
  },
  seeMoreButton: {
    paddingVertical: 10,
    paddingHorizontal: 10,
    backgroundColor: '#11BCC7',
    borderRadius: 8,
  },
  seeMoreText: {
    color: '#fff',
    fontSize: 14,
    fontWeight: '600',   
  }
});

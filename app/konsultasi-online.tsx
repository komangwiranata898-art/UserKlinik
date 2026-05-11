import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import React, { useState } from 'react';
import {
  KeyboardAvoidingView,
  Platform,
  Pressable,
  SafeAreaView,
  ScrollView,
  StatusBar,
  StyleSheet,
  Text,
  TextInput,
  View,
} from 'react-native';

export default function KonsultasiOnline() {
  const router = useRouter();
  const [messages, setMessages] = useState([
    { id: '1', text: "Hallo Korana.....\nKami dari pihak Klinik Gigi Prima\nAda yang bisa di bantu?", sender: 'clinic' }
  ]);
  const [inputText, setInputText] = useState('');

  const handleSend = () => {
    if (inputText.trim() === '') return;
    
    setMessages([...messages, {
      id: Date.now().toString(),
      text: inputText.trim(),
      sender: 'user'
    }]);
    
    setInputText('');
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar backgroundColor="#fff" barStyle="dark-content" />

      {/* Header */}
      <View style={styles.header}>
        <Pressable onPress={() => router.replace('/home')} style={styles.backButton}>
          <Ionicons name="arrow-back-outline" size={24} color="#D34C68" />
        </Pressable>
        <View style={styles.avatarPlaceholder} />
        <View style={styles.headerInfo}>
          <Text style={styles.headerTitle}>Klinik Gigi Prima</Text>
          <Text style={styles.headerStatus}>Online</Text>
        </View>
      </View>

      <KeyboardAvoidingView
        style={styles.container}
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
      >
        {/* Chat Area */}
        <ScrollView
          style={styles.chatArea}
          contentContainerStyle={styles.chatContent}
          showsVerticalScrollIndicator={false}
        >
          {/* Filler to push message to bottom if needed, though usually just rely on alignment */}
          <View style={{ flex: 1 }} />
          
          {messages.map((msg) => (
            <View 
              key={msg.id} 
              style={[
                styles.messageBubble, 
                msg.sender === 'user' ? styles.myMessageBubble : styles.clinicMessageBubble
              ]}
            >
              <Text style={[styles.messageText, msg.sender === 'user' && styles.myMessageText]}>
                {msg.text}
              </Text>
            </View>
          ))}
        </ScrollView>

        {/* Input Area */}
        <View style={styles.inputContainer}>
          <TextInput
            style={styles.input}
            placeholder="ketik pesan"
            placeholderTextColor="#A0A0A0"
            value={inputText}
            onChangeText={setInputText}
            onSubmitEditing={handleSend}
          />
          <Pressable style={styles.sendButton} onPress={handleSend}>
            <Ionicons name="send" size={24} color="#34495E" />
          </Pressable>
        </View>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: '#fff',
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 15,
    paddingVertical: 10,
    borderBottomWidth: 1,
    borderBottomColor: '#CCC',
    backgroundColor: '#fff',
  },
  backButton: {
    padding: 5,
    marginRight: 10,
  },
  avatarPlaceholder: {
    width: 40,
    height: 40,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: '#CCC',
    marginRight: 15,
  },
  headerInfo: {
    justifyContent: 'center',
  },
  headerTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#333',
  },
  headerStatus: {
    fontSize: 12,
    color: '#666',
    marginTop: 2,
  },
  container: {
    flex: 1,
  },
  chatArea: {
    flex: 1,
    backgroundColor: '#fff',
  },
  chatContent: {
    flexGrow: 1,
    padding: 20,
    justifyContent: 'flex-end',
  },
  messageBubble: {
    borderRadius: 8,
    padding: 12,
    maxWidth: '80%',
    marginBottom: 10,
  },
  clinicMessageBubble: {
    backgroundColor: '#fff',
    borderWidth: 1,
    borderColor: '#CCC',
    alignSelf: 'flex-start',
  },
  myMessageBubble: {
    backgroundColor: '#11BCC7',
    alignSelf: 'flex-end',
  },
  messageText: {
    fontSize: 15,
    color: '#333',
    lineHeight: 22,
  },
  myMessageText: {
    color: '#fff',
  },
  inputContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 15,
    paddingVertical: 10,
    borderTopWidth: 1,
    borderTopColor: '#f0f0f0',
    backgroundColor: '#fff',
  },
  input: {
    flex: 1,
    borderWidth: 1,
    borderColor: '#CCC',
    borderRadius: 20,
    paddingHorizontal: 20,
    paddingVertical: 10,
    fontSize: 15,
    color: '#333',
    backgroundColor: '#fff',
    maxHeight: 100,
  },
  sendButton: {
    marginLeft: 15,
    padding: 5,
    justifyContent: 'center',
    alignItems: 'center',
  },
});

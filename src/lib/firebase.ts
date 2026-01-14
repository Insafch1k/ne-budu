import { initializeApp } from 'firebase/app';
import { getFirestore, doc, getDoc, setDoc, onSnapshot } from 'firebase/firestore';

// Конфигурация Firebase
// ВАЖНО: Замените эти значения на ваши реальные из Firebase Console
const firebaseConfig = {
    apiKey: "AIzaSyCM0UCdmNesCodLU4UD-b3XcoCoU2lcvco",
    authDomain: "ne-stavlyu-dni.firebaseapp.com",
    projectId: "ne-stavlyu-dni",
    storageBucket: "ne-stavlyu-dni.firebasestorage.app",
    messagingSenderId: "197502983360",
    appId: "1:197502983360:web:23b47c97b5baec1eb66125"
};

// Инициализация Firebase
const app = initializeApp(firebaseConfig);
export const db = getFirestore(app);

// ID пользователя (можно использовать один для всех или генерировать уникальный)
const USER_ID = 'main-user';

export interface SyncData {
  dates: string[];
  savingsAmount: number;
  lastUpdated: number;
}

export const firebaseSync = {
  // Получить данные из Firebase
  async getData(): Promise<SyncData | null> {
    try {
      const docRef = doc(db, 'users', USER_ID);
      const docSnap = await getDoc(docRef);
      
      if (docSnap.exists()) {
        return docSnap.data() as SyncData;
      }
      return null;
    } catch (error) {
      console.error('Ошибка получения данных из Firebase:', error);
      return null;
    }
  },

  // Сохранить данные в Firebase
  async saveData(data: SyncData): Promise<boolean> {
    try {
      const docRef = doc(db, 'users', USER_ID);
      await setDoc(docRef, {
        ...data,
        lastUpdated: Date.now(),
      });
      return true;
    } catch (error) {
      console.error('Ошибка сохранения данных в Firebase:', error);
      return false;
    }
  },

  // Подписаться на изменения (для синхронизации в реальном времени)
  subscribe(callback: (data: SyncData | null) => void): () => void {
    const docRef = doc(db, 'users', USER_ID);
    
    const unsubscribe = onSnapshot(
      docRef,
      (docSnap) => {
        if (docSnap.exists()) {
          callback(docSnap.data() as SyncData);
        } else {
          callback(null);
        }
      },
      (error) => {
        console.error('Ошибка подписки на изменения:', error);
        callback(null);
      }
    );

    return unsubscribe;
  },
};

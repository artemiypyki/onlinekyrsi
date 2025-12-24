// firebase-config.js
// ⚠️ ЗАМЕНИТЕ ЭТИ ДАННЫЕ НА ВАШИ ИЗ FIREBASE!

const firebaseConfig = {
  apiKey: "AIzaSyDhnT44zjxgbjN-_V2NrhTeg-P81ILc-UU",
  authDomain: "onlinekyrs-e3db6.firebaseapp.com",
  projectId: "onlinekyrs-e3db6",
  storageBucket: "onlinekyrs-e3db6.firebasestorage.app",
  messagingSenderId: "421927752664",
  appId: "1:421927752664:web:2783f4f55ea8dd6342d8ad",
  measurementId: "G-HR708614HB"
};

// Инициализация Firebase
firebase.initializeApp(firebaseConfig);

// Создаем глобальные переменные
const auth = firebase.auth();
const db = firebase.firestore();

auth.signInWithEmailAndPassword('test@test.com', '123456')
    .then(user => {
        console.log('✅ Вход успешен!', user.user.email);
        alert('Вы вошли! Перезагрузите страницу.');
    })
    .catch(err => console.log('Ошибка входа:', err.message));
    // Создаём нового уникального администратора
(async function() {
    const timestamp = Date.now();
    const newEmail = `admin${timestamp}@gmail.com`; // Уникальный email
    const password = 'Admin123!';
    
    try {
        // 1. Регистрация
        console.log('Создаём нового админа...');
        const userCredential = await auth.createUserWithEmailAndPassword(newEmail, password);
        const uid = userCredential.user.uid;
        
        // 2. Назначение роли
        await db.collection('users').doc(uid).set({
            name: 'Главный Администратор',
            email: newEmail,
            role: 'admin',
            createdAt: firebase.firestore.FieldValue.serverTimestamp()
        });
        
        
        
    } catch (error) {
        console.error('❌ Ошибка:', error.message);
    }
})();

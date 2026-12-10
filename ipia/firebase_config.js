const firebaseConfig = {
    apiKey: "AIzaSyBqUJGoTzXiWGFiFZSqsVVDkhJavmDhwa8",
    authDomain: "wp-projekat1.firebaseapp.com",
    projectId: "wp-projekat1",
    storageBucket: "wp-projekat1.firebasestorage.app",
    messagingSenderId: "437006322908",
    appId: "1:437006322908:web:cd1c8ec1fbb41fbb7f819"
};

if (typeof firebase !== "undefined" && !firebase.apps.length) {
    firebase.initializeApp(firebaseConfig);
}

const ipiaBaza = typeof firebase !== "undefined" ? firebase.database() : null;
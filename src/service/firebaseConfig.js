// // Import the functions you need from the SDKs you need
// import { initializeApp } from "firebase/app";
// import { getAnalytics } from "firebase/analytics";
// import { getFirestore } from "firebase/firestore";
// // TODO: Add SDKs for Firebase products that you want to use
// // https://firebase.google.com/docs/web/setup#available-libraries

// // Your web app's Firebase configuration
// // For Firebase JS SDK v7.20.0 and later, measurementId is optional
// const firebaseConfig = {
//   apiKey: "AIzaSyDHy3auHxO_aUHgQXZbGOHCuapKDEYRpOQ",
//   // authDomain: "trip-planner2-65a43.firebaseapp.com",
//   projectId: "trip-planner2-65a43",
//   storageBucket: "trip-planner2-65a43.appspot.com",
//   messagingSenderId: "371421790498",
//   appId: "1:371421790498:web:c17eaf809e351f4e5ee57b"
// };

// // Initialize Firebase
// export const app = initializeApp(firebaseConfig);
// export const db = getFirestore(app);

 

// // Import the functions you need from the SDKs
// import { initializeApp } from "firebase/app";
// import { getFirestore } from "firebase/firestore"; // <-- ADD THIS IMPORT

// // Your web app's Firebase configuration
// // This is YOUR config object from your screenshot. It is correct.
// const firebaseConfig = {
//   apiKey: "AIzaSyAV7jXQib4nSqO4hrWWXFPQLA4Uvurf7AY", // Your full key
//   authDomain: "my-ai-trip-planner-60766.firebaseapp.com",
//   projectId: "my-ai-trip-planner-60766",
//   storageBucket: "my-ai-trip-planner-60766.firebasestorage.app",
//   messagingSenderId: "521939266807",
//   appId: "1:521939266807:web:6262d973f09118cadc37f2"
// };

// // Initialize Firebase
// const app = initializeApp(firebaseConfig);

// // --- THIS IS THE FIX ---
// // Initialize Firestore and export it so other files can use it
// export const db = getFirestore(app);

// import { initializeApp } from "firebase/app";
// import { getFirestore } from "firebase/firestore";

// // Your web app's Firebase configuration
// // These keys are from your screenshot and are correct.
// const firebaseConfig = {
//   apiKey: "AIzaSyAV7jXQib4nSqO4hrWWXFPQLA4Uvurf7AY",
//   authDomain: "my-ai-trip-planner-60766.firebaseapp.com",
//   projectId: "my-ai-trip-planner-60766",
//   storageBucket: "my-ai-trip-planner-60766.firebasestorage.app",
//   messagingSenderId: "521939266807",
//   appId: "1:521939266807:web:6262d973f09118cadc37f2"
// };

// // Initialize Firebase
// const app = initializeApp(firebaseConfig);

// // Initialize Firestore AND EXPORT IT
// export const db = getFirestore(app);

import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";


const firebaseConfig = {
  apiKey: "AIzaSyAV7jXQib4nSqO4hrWWXFPQLA4Uvurf7AY",
  authDomain: "my-ai-trip-planner-60766.firebaseapp.com",
  projectId: "my-ai-trip-planner-60766",
  storageBucket: "my-ai-trip-planner-60766.firebasestorage.app",
  messagingSenderId: "521939266807",
  appId: "1:521939266807:web:6262d973f09118cadc37f2"
};

const app = initializeApp(firebaseConfig);


export const db = getFirestore(app);
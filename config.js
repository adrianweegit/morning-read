// Morning read: connection to your own Firebase project.
// In Firebase, open Project settings, scroll to "Your apps" and copy the
// whole "const firebaseConfig = { ... };" block. Paste it over the line
// below that says  const firebaseConfig = {};  and save.
// These values only say which project to use. They are meant to sit in a
// web page and are not a password.

const firebaseConfig = {
  apiKey: "AIzaSyC9WzZdhv8WnVbH8jgO63SpR4oDf8Usw_A",
  authDomain: "morning-read-nk.firebaseapp.com",
  projectId: "morning-read-nk",
  storageBucket: "morning-read-nk.firebasestorage.app",
  messagingSenderId: "676034365988",
  appId: "1:676034365988:web:34b89aa1f4f5a2e33926b1"
};

window.MR_FIREBASE = firebaseConfig;

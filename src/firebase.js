import { initializeApp } from 'firebase/app'
import { getAuth, GoogleAuthProvider } from 'firebase/auth'
import { getFirestore } from 'firebase/firestore/lite'

const apiKey = import.meta.env.VITE_FIREBASE_API_KEY

export const firebaseReady = Boolean(apiKey)

export let auth = null
export let googleProvider = null
export let db = null

if (firebaseReady) {
  const app = initializeApp({
    apiKey,
    authDomain:        import.meta.env.VITE_FIREBASE_AUTH_DOMAIN,
    projectId:         import.meta.env.VITE_FIREBASE_PROJECT_ID,
    storageBucket:     import.meta.env.VITE_FIREBASE_STORAGE_BUCKET,
    messagingSenderId: import.meta.env.VITE_FIREBASE_MESSAGING_SENDER_ID,
    appId:             import.meta.env.VITE_FIREBASE_APP_ID,
  })
  auth = getAuth(app)
  googleProvider = new GoogleAuthProvider()
  // Always show the account chooser instead of reusing the signed-in Google account
  googleProvider.setCustomParameters({ prompt: 'select_account' })
  db = getFirestore(app)
}

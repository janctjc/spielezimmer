// Verbindet die Seite mit Firebase: Google-Anmeldung und gemeinsame Datenbank (Firestore).
import { firebaseConfig } from './firebase-config.js';
import { initializeApp } from 'https://www.gstatic.com/firebasejs/13.5.1/firebase-app.js';
import { getAuth, GoogleAuthProvider, signInWithPopup, onAuthStateChanged, signOut } from 'https://www.gstatic.com/firebasejs/13.5.1/firebase-auth.js';
import { getFirestore, doc, getDoc, setDoc, deleteDoc, collection, onSnapshot } from 'https://www.gstatic.com/firebasejs/13.5.1/firebase-firestore.js';

const $ = id => document.getElementById(id);
const gate = $('gate'), msg = $('gmsg'), loginB = $('glogin'), outB = $('glogout');

if (String(firebaseConfig.apiKey).includes('HIER_EINTRAGEN')) {
  msg.textContent = 'Firebase ist noch nicht eingerichtet: Trag die Werte in firebase-config.js ein.';
  loginB.disabled = true;
} else {
  const app = initializeApp(firebaseConfig);
  const auth = getAuth(app);
  const fs = getFirestore(app);

  // Dieselbe Schnittstelle, die die Seite von Claude kannte: doc(path).set/delete und collection(name).onSnapshot
  const db = {
    doc: path => ({ set: obj => setDoc(doc(fs, path), obj), delete: () => deleteDoc(doc(fs, path)) }),
    collection: name => ({
      onSnapshot: (cb, err) => onSnapshot(collection(fs, name),
        snap => cb({ docs: snap.docs.map(d => ({ id: d.id, data: () => d.data() })) }), err)
    })
  };

  let started = false;
  onAuthStateChanged(auth, async user => {
    if (!user) {
      gate.classList.add('on'); loginB.hidden = false; outB.hidden = true; msg.textContent = '';
      return;
    }
    msg.textContent = 'Prüfe Zugang …';
    try {
      await getDoc(doc(fs, 'state', 'config'));
    } catch (e) {
      msg.textContent = `Kein Zugang für ${user.email}. Frag, ob deine Adresse freigeschaltet ist.`;
      loginB.hidden = true; outB.hidden = false;
      return;
    }
    gate.classList.remove('on');
    if (!started) { started = true; window.__fbResolve({ db, user: { id: async () => user.uid } }); }
    else location.reload();
  });

  loginB.addEventListener('click', () => {
    msg.textContent = '';
    signInWithPopup(auth, new GoogleAuthProvider()).catch(e => {
      msg.textContent = e?.code === 'auth/unauthorized-domain'
        ? 'Diese Adresse ist in Firebase noch nicht als erlaubte Domain eingetragen.'
        : 'Anmeldung abgebrochen oder fehlgeschlagen.';
    });
  });
  const out = () => signOut(auth).then(() => location.reload());
  outB.addEventListener('click', out);
  $('logout').addEventListener('click', out);
}

// Keep preview on until the backend and privacy rules have been verified.
const config = {
  apiKey: "AIzaSyDenUKIAED3lpEXFzqv97a0ys1FEkf3LCk",
  authDomain: "nahal-birthday.firebaseapp.com",
  projectId: "nahal-birthday",
  storageBucket: "nahal-birthday.firebasestorage.app",
  messagingSenderId: "1036285866961",
  appId: "1:1036285866961:web:da95507f2580850679e6f0",
};
const backendReady = true;
export const preview = !backendReady;
let ready;
async function connect() {
  const base = "https://www.gstatic.com/firebasejs/11.10.0/firebase-";
  const [app, auth, db] = await Promise.all(
    ["app", "auth", "firestore"].map(n => import(base + n + ".js"))
  );
  const instance = app.initializeApp(config);
  const store = db.getFirestore(instance);
  const guests = db.collection(store, "guests");
  async function submit({ name, message }) {
    const session = auth.getAuth(instance);
    await session.authStateReady();
    const user = session.currentUser ?? (await auth.signInAnonymously(session)).user;
    const guest = db.doc(guests, name.toLowerCase());
    // The rules require both documents in the same commit, even for a blank note.
    const batch = db.writeBatch(store);
    batch.set(guest, { name });
    batch.set(db.doc(store, "messages", user.uid), { name, message });
    try {
      await batch.commit();
    } catch (error) {
      if (error.code === "permission-denied" && (await db.getDocFromServer(guest)).exists()) {
        throw Object.assign(new Error("Name taken"), { code: "duplicate" });
      }
      throw error;
    }
  }
  return { db, guests, submit };
}
export async function join(name, message) {
  if (preview) {
    const id = "guest:" + name.normalize("NFKC").toLowerCase();
    if (localStorage.getItem(id))
      throw Error("That name is taken. Add an initial or check the list.");
    localStorage.setItem(id, name);
    window.dispatchEvent(new Event("storage"));
    return;
  }
  const api = await (ready ??= connect());
  await api.submit({ name, message });
}
export function listen(show, fail) {
  if (preview) {
    const update = () =>
      show(
        Object.keys(localStorage)
          .filter((k) => k.startsWith("guest:"))
          .map((k) => localStorage[k]),
      );
    update();
    window.addEventListener("storage", update);
    return () => window.removeEventListener("storage", update);
  }
  let closed = false,
    stop;
  (ready ??= connect())
    .then(({ db, guests }) => {
      if (!closed)
        stop = db.onSnapshot(
          guests,
          { includeMetadataChanges: true },
          (s) => { if (!s.metadata.hasPendingWrites) show(s.docs.map(d => d.data().name)); },
          fail,
        );
    })
    .catch(fail);
  return () => {
    closed = true;
    stop?.();
  };
}

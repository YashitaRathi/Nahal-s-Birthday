// Leave null for a browser-only preview. See README before switching to live mode.
const config = null;
const siteKey = "";
export const preview = !config;
let ready;
async function connect() {
  const base = "https://www.gstatic.com/firebasejs/11.10.0/firebase-";
  const [app, check, db, fn] = await Promise.all(
    ["app", "app-check", "firestore", "functions"].map(
      (n) => import(base + n + ".js"),
    ),
  );
  const instance = app.initializeApp(config);
  check.initializeAppCheck(instance, {
    provider: new check.ReCaptchaV3Provider(siteKey),
    isTokenAutoRefreshEnabled: true,
  });
  return {
    db,
    guests: db.collection(db.getFirestore(instance), "guests"),
    submit: fn.httpsCallable(fn.getFunctions(instance), "join"),
  };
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
          (s) => show(s.docs.map((d) => d.data().name)),
          fail,
        );
    })
    .catch(fail);
  return () => {
    closed = true;
    stop?.();
  };
}

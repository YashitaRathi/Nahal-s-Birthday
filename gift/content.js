const config = {
  apiKey: "AIzaSyDenUKIAED3lpEXFzqv97a0ys1FEkf3LCk",
  authDomain: "nahal-birthday.firebaseapp.com",
  projectId: "nahal-birthday",
  storageBucket: "nahal-birthday.firebasestorage.app",
  messagingSenderId: "1036285866961",
  appId: "1:1036285866961:web:da95507f2580850679e6f0",
};
const draftKey='birthday.draft.v1'
function cleanContent(data){
 const result={}
 for(const key of ['quotes','facts','letters']){
 if(!Array.isArray(data?.[key]))throw Error('Invalid collection')
 result[key]=data[key].filter(x=>typeof x==='string'&&x.trim()).map(x=>x.trim())
 }
 return result
}
async function connectGift(){
 const [app,auth,db]=await Promise.all(['app','auth','firestore'].map(n=>import('https://www.gstatic.com/firebasejs/11.10.0/firebase-'+n+'.js')))
 const instance=app.initializeApp(config,'birthday-editor-v1')
 const session=auth.getAuth(instance)
 await session.authStateReady()
 const user=session.currentUser|| (await auth.signInAnonymously(session)).user
 const ref=db.doc(db.getFirestore(instance),'birthdayGift','published')
 const messages=async()=>{
 const snap=await db.getDocsFromServer(db.collection(db.getFirestore(instance),"messages"))
 return snap.docs.map(d=>d.data())
 }
 return {messages,uid:user.uid,read:async()=>{const snap=await db.getDocFromServer(ref);return snap.exists()?cleanContent(snap.data()):null},
 save:data=>db.setDoc(ref,cleanContent(data))}
}

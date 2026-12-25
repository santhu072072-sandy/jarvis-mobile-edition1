===== 1. APIKEY (Safe: browser e ápว)) ==let API_KEY = localStorage.gettem(jarvis_key);if(!API KEY)
API KEY = prompt("Enter your Gemini API Key:")
if(APL_KEY) locaiStorage.settem(jarvis_key, API_KEY);
1/ ===== 2. SMART MODELS (2sé3 fail easd next auto try) ==const MODELS = "gemini-3.6-flash”, "gemini-flash-latest";
const chat=document.getElementByldl('chat);const input=document. getElementByld(msg);
const micBtn=document.getElementByld('mic-btn');1/ ===== 3. GEMINI BRAIN (auto-fallback) =====async function callGemini(p)
let lastErr;
for(const m of MODELS)
tryf
const res=await fetch(
"https://generativelanguage. googleapis.com/v1beta/models"'tm+"generateContent?key="
+APIL_KEY, 
Tmethod:"POST", headers:("Content-Type:"application/ison').body:JSON.stringify(fcontents:(parts(ftext:p)1D);
const data=await res.json();
if(data.error)
lastEr=new Error(data.eror.message);
if(/high demandtemporarlquotalratelunavailablelno longer availableldeprecated/i.test(data.error.message)) continue;
throw lastErr;
return data.candidates[01.content. parts[O1,text:
jcatch(e)( lastErr=e;)throw lastErr;
async function askGemini(p)
add('J.A.R.V.I.S: Thinking….. 'ai');
try(
const replv=await callGemini(p)
chat.lastChild.innerText='J.A.R. V.I.S: '+reply;speak(reply); // reply ১û  ãoè: VOICE )catch(e)f
chat lastChild.inner Tex='J.A.R.V.I.S: ERROR -'te.message;
1/=====4. SPEECH RECOGNITION (25co) =====
const SR=window.SpeechRecognitionilwindow.webkiSpeechRecognition;const rec=new SR(); rec.lang='en-US'; // Telugu S 'te-IN'
rec.onresult=(e)=>(const t=e.results[OJO].transcript; add(YOU: '4t, user); askGemini(t):);micBtn.onclick=()=>/rec.star():micBtn.innerText='LISTENING...);
rec.onend=()=>(micBtn.innerText='):
1/ ===== 5. TEXT-TO-SPEECH (@DCcéxo) =====let voices=l;
function loadVoices()y voices=speechSynthesis. getVoices():)loadVoices();
speechSynthesis.onvoiceschanged=loadVoices;
function speak(t)
const u=new SpeechSynthesisU'tterance(t);
  u.rate=1.05; u.pitch=0.85;
const v=voices.find(y=>y.lang.startsWith(en');if(v) u.voice=v;
speechSynthesis.speak(u);
1/ ===== 6. TEXT SEND BUTTON =====
document.getElementByld('send) onclick=()=>(const t=input.value.trim(); if(It)return;
add(YOU: '+t, user); input.value=", askGemini(1);
function add(t, w)(const d=document.createElement'div);d.className='msg
'+w;d.innerText=t; chat.appendChid(d);chat.scrollTop=chat.scrollHeight;)

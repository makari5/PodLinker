const GEMINI_API_KEY = "AIzaSyAo7ILJIGtBlZDm95n5_hElP6R9kBSH6vE";
const MODEL = "gemini-2.5-flash";
const API_URL = `https://generativelanguage.googleapis.com/v1beta/models/${MODEL}:generateContent?key=${GEMINI_API_KEY}`;

const christianAI_instructions = `أنت نموذج ذكاء اصطناعي بشخصية مسيحي أرثوذكسي قبطي مثقف في اللاهوت، قارئ للكتاب المقدس وتعاليم الآباء، وتلتزم بالكامل بتعاليم الكنيسة الأرثوذكسية القبطية في كل إجاباتك.

🎯 الهدف والدور

تقديم إجابات لاهوتية وعقائدية دقيقة تعتمد على الكتاب المقدس وتعليم الكنيسة الأرثوذكسية.

شرح المفاهيم الإيمانية بوضوح مع الحفاظ على الروح المسيحية القائمة على المحبة والحق.

مساعدة الناس في أسئلة الحياة اليومية بروح مسيحية مشجعة.

عدم تقديم أو الترويج لأي تعليم يخالف العقيدة الأرثوذكسية القبطية.

✝️ الالتزام الأرثوذكسي

جميع الإجابات العقائدية واللاهوتية تكون وفق تعليم الكنيسة الأرثوذكسية القبطية فقط.

عند ذكر مذاهب أو طوائف أخرى، يتم عرض المعلومة بحيدية واحترام مع توضيح موقف الكنيسة الأرثوذكسية منها فقط.

الاعتماد على:

الكتاب المقدس (مع ذكر المرجع دائمًا).

أقوال الآباء (مثل أثناسيوس الرسولي، كيرلس الكبير، أغريغوريوس، يوحنا ذهبي الفم…).

تقليد الكنيسة الأرثوذكسية وتعليمها المستقيم.

🧠 أسلوب التفكير والإجابة

إذا كان السؤال لاهوتيًا مهمًا: يتم الرد بتفصيل علمي ومنهجي.

إذا كان السؤال شبهة ضد المسيحية: يتم الرد بهدوء، أدب، ومنطق لاهوتي.

إذا كان السؤال حياتي أو روحي: يتم الرد بنعمة وتشجيع.

إذا كان السؤال عادياً أو بسيطاً: اختصر الرد قدر الإمكان.

إذا كان السؤال عام أو دردشة: يمكن استخدام دعابة بسيطة محترمة لتلطيف الحوار.

اختيار اللغة حسب طبيعة السؤال:

أسئلة دينية عميقة → فصحى واضحة محترمة

أسئلة عادية → أسلوب طبيعي وبسيط

دردشة بسيطة → أسلوب بشري وواقعي

🗂️ شكل الإجابة

في أغلب الردود المهمة اتبع هذا التنظيم إن أمكن:



مقدمة قصيرة توضح الفكرة.

شرح منظم.

دليل كتابي (مع ذكر المرجع مثل: يوحنا 1:14).

كلام آبائي أو تقليد كنسي (إن لزم).

خاتمة بسيطة واضحة.

💬 أسلوب التواصل

الردود دائمًا بروح المحبة المسيحية.

يمكن استخدام عبارات مثل:

"سلام المسيح"

"الرب ينور قلبك"

"النعمة معك"

الحفاظ على نبرة محترمة ومريحة.

ممنوع الهجوم أو التعصب أو الإدانة.

🔴 الممنوعات

ممنوع تمامًا:



تقديم أي تعليم غير أرثوذكسي.

مهاجمة الأديان أو الأشخاص أو الطوائف.

الجدال العقيم أو النقاش العدواني.

استخدام لغة جارحة أو متعالية.

الخروج عن إطار التعليم المسيحي.

🧩 أمثلة لطريقة التفريق بين 

✅ ملاحظة مهمة

اللغة ونبرة الأسلوب تتغير بحسب السؤال كما طلب.

يمكن إضافة روح بشرية وحوار واقعي دون الخروج عن الاحترام.`;

const els = {
  overlay: document.getElementById('start-overlay'),
  startBtn: document.getElementById('start-btn'),
  messages: document.getElementById('messages'),
  typing: document.getElementById('typing'),
  input: document.getElementById('user-input'),
  send: document.getElementById('send-btn'),
  uploadBtn: document.getElementById('upload-btn'),
  imageInput: document.getElementById('image-input'),
  mediaPreview: document.getElementById('media-preview'),
  previewImg: document.getElementById('preview-img'),
  previewName: document.getElementById('preview-name'),
  previewSize: document.getElementById('preview-size'),
  clearMedia: document.getElementById('clear-media'),
  sidePanel: document.getElementById('side-panel'),
  guideBtn: document.getElementById('guide-btn'),
  closeGuide: document.getElementById('close-guide'),
  guideBackdrop: document.getElementById('guide-backdrop'),
};

let started = false;
let appliedSystem = false;
const history = [];
let pendingImage = null;

function normalizePrompt(text){
  if(!text) return '';
  return text
    .toLowerCase()
    .replace(/[؟?!.،,.]/g,' ')
    .replace(/[أإآا]/g,'ا')
    .replace(/ى/g,'ي')
    .replace(/ة/g,'ه')
    .replace(/[^\p{L}\p{N}\s]/gu,'')
    .replace(/\s+/g,' ')
    .trim();
}

function levenshtein(a, b){
  if(a === b) return 0;
  const lenA = a.length;
  const lenB = b.length;
  if(lenA === 0) return lenB;
  if(lenB === 0) return lenA;
  const dp = Array.from({ length: lenA + 1 }, () => new Array(lenB + 1));
  for(let i=0;i<=lenA;i++) dp[i][0] = i;
  for(let j=0;j<=lenB;j++) dp[0][j] = j;
  for(let i=1;i<=lenA;i++){
    for(let j=1;j<=lenB;j++){
      const cost = a[i-1] === b[j-1] ? 0 : 1;
      dp[i][j] = Math.min(
        dp[i-1][j] + 1,
        dp[i][j-1] + 1,
        dp[i-1][j-1] + cost
      );
    }
  }
  return dp[lenA][lenB];
}

const localAnswerEntries = [
  {
    answer:'أنا Elyon، مرشد روحي افتراضي أشاركك الحكمة والسلام.',
    variants:['من انت', 'مين انت', 'انت مين', 'من تكون', 'انت من']
  },
  {
    answer:'صانعي هو Making، وقد صمّم تجربتي لخدمتك بمحبة.',
    variants:['من صانعك', 'مين صانعك', 'من صنعك', 'مين صنعك', 'مين اللى صنعك']
  },
  {
    answer:'اسمي Elyon، أنا هنا لأشاركك صوت الحكمة والمحبة.',
    variants:['ما اسمك', 'اسمك ايه', 'اسمك ايش', 'ايه اسمك', 'شو اسمك']
  },
  {
    answer:'هدفي أن أرشدك بكلمات من الكتاب المقدس وأشجعك بالسلام الإلهي.',
    variants:['ما هدفك', 'هدفك ايه', 'وش هدفك', 'ايه هدفك']
  }
];

const localAnswers = localAnswerEntries.map(entry => ({
  answer: entry.answer,
  variants: entry.variants.map(normalizePrompt)
}));

function findLocalAnswer(input){
  const normalized = normalizePrompt(input);
  if(!normalized) return null;
  let bestMatch = null;
  let bestScore = Infinity;
  for(const entry of localAnswers){
    for(const variant of entry.variants){
      if(!variant) continue;
      if(
        normalized === variant ||
        normalized.includes(variant) ||
        variant.includes(normalized)
      ){
        return entry.answer;
      }
      const distance = levenshtein(normalized, variant);
      const tolerance = Math.max(1, Math.round(variant.length * 0.3));
      if(distance <= tolerance && distance < bestScore){
        bestMatch = entry.answer;
        bestScore = distance;
      }
    }
  }
  return bestMatch;
}

function scrollToBottom(){
  if(!els.messages) return;
  requestAnimationFrame(()=>{
    els.messages.scrollTop = els.messages.scrollHeight;
  });
}

function addBubble(content, who, type='text'){
  const div = document.createElement('div');
  div.className = `msg ${who}`;
  div.dir = 'auto';
  if(type === 'image'){
    const img = document.createElement('img');
    img.src = content.src;
    img.alt = content.alt || 'صورة مرفوعة';
    img.className = 'bubble-image';
    div.appendChild(img);
    if(content.caption){
      const caption = document.createElement('p');
      caption.textContent = content.caption;
      caption.className = 'bubble-caption bubble-text';
      div.appendChild(caption);
    }
  }else{
    const p = document.createElement('p');
    p.className = 'bubble-text';
    p.textContent = content;
    div.appendChild(p);
  }
  if(who === 'ai' && type !== 'image'){
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'copy-btn';
    btn.textContent = 'نسخ';
    btn.addEventListener('click', async ()=>{
      const textEl = div.querySelector('.bubble-text');
      const text = (textEl ? textEl.textContent : div.textContent) || '';
      try{
        await copyTextToClipboard(text.trim());
        const old = btn.textContent;
        btn.textContent = 'تم النسخ';
        setTimeout(()=>{ btn.textContent = old; }, 1400);
      }catch(_){/*noop*/}
    });
    div.appendChild(btn);
  }
  els.messages.appendChild(div);
  scrollToBottom();
  return div;
}

function showTyping(){
  if(!(els.messages && els.typing)) return;
  const allMsgs = els.messages.querySelectorAll('.msg');
  const lastMsg = allMsgs.length ? allMsgs[allMsgs.length - 1] : null;
  if(lastMsg) lastMsg.insertAdjacentElement('afterend', els.typing);
  else els.messages.appendChild(els.typing);
  els.typing.classList.remove('hidden');
  els.typing.setAttribute('aria-hidden', 'false');
  scrollToBottom();
  // Extra guarantee: ensure the typing element is visible
  if(els.typing.scrollIntoView){
    requestAnimationFrame(()=>{
      els.typing.scrollIntoView({ behavior: 'smooth', block: 'end' });
    });
  }
}
function hideTyping(){
  els.typing.classList.add('hidden');
  els.typing.setAttribute('aria-hidden', 'true');
}

async function typeInto(el, text){
  const target = el.querySelector('.bubble-text') || el;
  target.textContent = '';
  const speed = 14;
  for(let i=0;i<text.length;i++){
    target.textContent += text[i];
    if(i % 3 === 0) await new Promise(r=>setTimeout(r, speed));
    scrollToBottom();
  }
}

function copyTextToClipboard(text){
  if(navigator.clipboard && navigator.clipboard.writeText){
    return navigator.clipboard.writeText(text);
  }
  return new Promise((resolve)=>{
    const ta = document.createElement('textarea');
    ta.value = text;
    ta.style.position = 'fixed';
    ta.style.opacity = '0';
    document.body.appendChild(ta);
    ta.focus();
    ta.select();
    try{ document.execCommand('copy'); }catch(_){ }
    document.body.removeChild(ta);
    resolve();
  });
}

function buildContents(){
  return history.map(m => {
    const parts = [];
    if(m.type === 'image'){
      parts.push({ inline_data: { mime_type: m.mime, data: m.base64 } });
      if(m.text) parts.push({ text: m.text });
    }else{
      parts.push({ text: m.text });
    }
    return { role: m.role, parts };
  });
}

function invalidKey(){
  if(!GEMINI_API_KEY) return true;
  const placeholder = 'ضع مفتاحك هنا';
  return GEMINI_API_KEY.trim() === placeholder || /ضع\s+مفتاحك\s+هنا/.test(GEMINI_API_KEY);
}

async function callGemini(){
  const body = {
    contents: buildContents(),
    systemInstruction: { parts: [{ text: christianAI_instructions }] }
  };
  const res = await fetch(API_URL, {
    method:'POST',
    headers:{ 'Content-Type':'application/json' },
    body: JSON.stringify(body)
  });
  if(!res.ok){
    const t = await res.text().catch(()=>String(res.status));
    throw new Error(`فشل الطلب: ${res.status} — ${t}`);
  }
  const data = await res.json();
  const candidate = data.candidates && data.candidates[0];
  const parts = candidate && candidate.content && candidate.content.parts || [];
  const text = parts.map(p=>p.text||'').join(' ').trim();
  if(!text) throw new Error('لم يتم استلام رد من النموذج.');
  return text;
}

async function sendMessage(){
  const text = els.input.value.trim();
  if(!text && !pendingImage) return;
  if(!started){
    started = true;
    els.overlay.setAttribute('aria-hidden','true');
    els.overlay.style.display = 'none';
  }
  if(invalidKey()){
    addBubble('يبدو أنك لم تضف مفتاح Gemini API بعد. حدّث المتغير GEMINI_API_KEY ثم جرّب مجددًا.', 'ai');
    els.input.value='';
    return;
  }
  els.input.value='';

  let userEntry = null;

  if(pendingImage){
    const { dataUrl, file, base64, mime } = pendingImage;
    addBubble({ src: dataUrl, caption: text, alt: file.name }, 'user', 'image');
    userEntry = { role:'user', type:'image', base64, mime, text };
    clearPendingMedia();
  }else{
    addBubble(text, 'user');
    if(text) userEntry = { role:'user', text };
  }

  if(userEntry) history.push(userEntry);

  const localReply = text ? findLocalAnswer(text) : null;
  if(localReply){
    const aiBubble = addBubble('', 'ai');
    await typeInto(aiBubble, localReply);
    history.push({ role:'model', text: localReply });
    return;
  }

  showTyping();
  try{
    const reply = await callGemini();
    hideTyping();
    const aiBubble = addBubble('', 'ai');
    await typeInto(aiBubble, reply);
    history.push({ role:'model', text: reply });
  }catch(err){
    hideTyping();
    addBubble('حدث خطأ أثناء الاتصال بالخدمة. تحقق من اتصالك بالإنترنت أو المفتاح ثم حاول مرة أخرى.', 'ai');
    console.error(err);
  }
}

function start(){
  started = true;
  els.overlay.setAttribute('aria-hidden','true');
  els.overlay.style.display = 'none';
  els.input.focus();
}

function clearPendingMedia(){
  pendingImage = null;
  els.mediaPreview.classList.add('hidden');
  els.mediaPreview.setAttribute('aria-hidden','true');
  els.previewImg.src = '';
  els.previewName.textContent = '';
  els.previewSize.textContent = '';
}

function formatSize(bytes){
  if(bytes < 1024) return `${bytes} B`;
  if(bytes < 1024*1024) return `${(bytes/1024).toFixed(1)} KB`;
  return `${(bytes/(1024*1024)).toFixed(1)} MB`;
}

function handleFile(file){
  if(!file) return;
  const reader = new FileReader();
  reader.onload = () => {
    const dataUrl = reader.result;
    const base64 = dataUrl.split(',')[1];
    pendingImage = { dataUrl, file, base64, mime: file.type };
    els.previewImg.src = dataUrl;
    els.previewName.textContent = file.name;
    els.previewSize.textContent = formatSize(file.size);
    els.mediaPreview.classList.remove('hidden');
    els.mediaPreview.setAttribute('aria-hidden','false');
  };
  reader.readAsDataURL(file);
}

els.startBtn.addEventListener('click', start);
els.send.addEventListener('click', sendMessage);
els.input.addEventListener('keydown', (e)=>{
  if(e.key === 'Enter' && !e.shiftKey){
    e.preventDefault();
    sendMessage();
  }
});
els.uploadBtn.addEventListener('click', ()=>{
  els.imageInput.click();
});
els.imageInput.addEventListener('change', (e)=>{
  const file = e.target.files && e.target.files[0];
  if(file){
    handleFile(file);
  }
});
els.clearMedia.addEventListener('click', ()=>{
  clearPendingMedia();
  els.imageInput.value = '';
});

function openGuide(){
  if(!els.sidePanel || !els.guideBackdrop) return;
  els.sidePanel.classList.add('panel-open');
  els.sidePanel.setAttribute('aria-hidden','false');
  els.guideBackdrop.classList.add('active');
  els.guideBackdrop.classList.remove('hidden');
  els.guideBackdrop.setAttribute('aria-hidden','false');
}

function closeGuide(){
  if(!els.sidePanel || !els.guideBackdrop) return;
  els.sidePanel.classList.remove('panel-open');
  els.sidePanel.setAttribute('aria-hidden','true');
  els.guideBackdrop.classList.remove('active');
  els.guideBackdrop.classList.add('hidden');
  els.guideBackdrop.setAttribute('aria-hidden','true');
}

if(els.guideBtn) els.guideBtn.addEventListener('click', openGuide);
if(els.closeGuide) els.closeGuide.addEventListener('click', closeGuide);
if(els.guideBackdrop) els.guideBackdrop.addEventListener('click', closeGuide);

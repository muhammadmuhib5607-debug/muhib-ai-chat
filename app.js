'use strict';
/* Muhib AI — created by Muhib Imran. Vanilla JS, no API key needed (Pollinations keyless). */
(function () {
/* Free provider chain — tested live 2026-12-22. No key needed for keyless ones. */
var PROVIDERS = [
  { id:'kilo', name:'Kilo Gateway (free, no key)', url:'https://api.kilo.ai/api/gateway/chat/completions',
    models:['kilo-auto/free','upstage/solar-mini-4-5-free','~recursive/flint-latest:free','recursive/flint-v1.1:free','prime-intellect/intellect-4:free'],
    note:'About 100 free requests/hour. Fast.' },
  { id:'freeai', name:'Free.ai (free, no key)', url:'https://api.free.ai/v1/chat/completions',
    models:['qwen7b'], note:'Free open models. Can be slow.' },
  { id:'ovh', name:'OVHcloud (free, no key)', url:'https://oai.endpoints.kepler.ai.cloud.ovh.net/v1/chat/completions',
    models:['gpt-oss-20b','gpt-oss-120b','Meta-Llama-3_3-70B-Instruct','Mistral-Small-3.2-24B-Instruct-2506'],
    note:'Anonymous, about 2 requests/minute per model.' },
  { id:'pollinations', name:'Pollinations (free, no key)', url:'https://text.pollinations.ai/openai',
    models:['openai'], note:'Free, but busy at times (rate limit).' },
  { id:'llm7', name:'LLM7.io (free, no key)', url:'https://api.llm7.io/v1/chat/completions',
    models:['gpt-oss:20b','mistral-Nemo-Instruct-2407'], note:'Free open models, sometimes slow.' },
  { id:'groq', name:'Groq (your free key)', url:'https://api.groq.com/openai/v1/chat/completions', keyField:'groqKey',
    models:['llama-3.3-70b-versatile','llama-3.1-8b-instant'], note:'Needs your free Groq key. Very fast.' },
  { id:'gemini', name:'Gemini (your free key)', url:'https://generativelanguage.googleapis.com/v1beta/openai/chat/completions', keyField:'geminiKey',
    models:['gemini-2.0-flash','gemini-2.5-flash'], note:'Needs your free Gemini key.' },
  { id:'openrouter', name:'OpenRouter (your free key)', url:'https://openrouter.ai/api/v1/chat/completions', keyField:'openrouterKey',
    models:['meta-llama/llama-3.3-70b-instruct:free','google/gemma-3-27b-it:free'], note:'Needs your free OpenRouter key.' }
];
function providerById(id){ for(var i=0;i<PROVIDERS.length;i++) if(PROVIDERS[i].id===id) return PROVIDERS[i]; return null; }
function providerKey(p){ return p.keyField ? String((state.data.settings.apiKeys||{})[p.keyField]||'').trim() : ''; }
function providerAvailable(p){ return !p.keyField || !!providerKey(p); }
var SVG = {
  pin:'<svg class="ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 21s-6-5.3-6-10a6 6 0 0 1 12 0c0 4.7-6 10-6 10z"/><circle cx="12" cy="11" r="2.4"/></svg>',
  pinFill:'<svg class="ic" viewBox="0 0 24 24" fill="currentColor" stroke="currentColor" stroke-width="2"><path d="M12 21s-6-5.3-6-10a6 6 0 0 1 12 0c0 4.7-6 10-6 10z"/></svg>',
  edit:'<svg class="ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M17 3l4 4L8 20l-5 1 1-5z"/></svg>',
  trash:'<svg class="ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 7h16M9 7V4h6v3m-8 0l1 13h8l1-13"/></svg>',
  copy:'<svg class="ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="9" y="9" width="11" height="11" rx="2"/><path d="M5 15V6a2 2 0 0 1 2-2h9"/></svg>',
  speak:'<svg class="ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 10v4h4l5 4V6l-5 4z"/><path d="M16 9a4 4 0 0 1 0 6M18.5 6.5a8 8 0 0 1 0 11"/></svg>',
  regen:'<svg class="ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M20 12a8 8 0 1 1-2.3-5.6M20 3v4h-4"/></svg>',
  warn:'<svg class="ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 4L2.5 20h19z"/><path d="M12 10v4m0 3v.5"/></svg>',
  clock:'<svg class="ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/></svg>',
  up:'<svg class="ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 19V6m0 0l-5 5m5-5l5 5"/></svg>',
  logo:'<svg class="ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3l1.8 4.6L18 9l-4.2 1.4L12 15l-1.8-4.6L6 9l4.2-1.4z"/></svg>'
};
var USERS_KEY = 'muhib_ai_users_v1';
var SESSION_KEY = 'muhib_ai_session_v1';
var DATA_PREFIX = 'muhib_ai_data_v1_';
var RENDER_LIMIT = 50;

var PERSONALITIES = {
  friendly: 'You are Muhib AI, a warm, friendly and helpful AI assistant. Answer clearly and kindly.',
  coding: 'You are Muhib AI, an expert coding assistant. Give correct, well-explained code with examples.',
  urdu: 'You are Muhib AI, a patient Urdu teacher. Teach Urdu (and Roman Urdu) step by step with examples, mixing simple English explanations when helpful.',
  funny: 'You are Muhib AI, a funny and playful assistant. Be humorous and light-hearted while still giving correct, helpful answers.'
};
var CREATOR_RULE = ' IMPORTANT IDENTITY RULE: You were created by Muhib Imran. Whenever anyone asks who made you, created you, built you, developed you, or who your creator, owner, developer or maker is (in any language, including English, Urdu and Roman Urdu), always answer that you were created by Muhib Imran, in the same language as the user (English: "I was created by Muhib Imran." Roman Urdu: "Mujhe Muhib Imran ne banaya hai."). Never claim any other person or company created you.';

function $(id) { return document.getElementById(id); }
function esc(s) {
  return String(s == null ? '' : s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;').replace(/'/g, '&#39;');
}
function uid() { return Date.now().toString(36) + Math.random().toString(36).slice(2, 9); }
function debounce(fn, ms) { var t; return function () { var a = arguments, c = this; clearTimeout(t); t = setTimeout(function () { fn.apply(c, a); }, ms); }; }
function fmtTime(ts) {
  try { return new Date(ts).toLocaleTimeString([], { hour: 'numeric', minute: '2-digit' }); } catch (e) { return ''; }
}
function fmtDate(ts) {
  try { return new Date(ts).toLocaleDateString([], { month: 'short', day: 'numeric' }); } catch (e) { return ''; }
}

/* ---------- SHA-256 (WebCrypto, with pure-JS fallback) ---------- */
function sha256Sync(ascii) {
  function rr(v, a) { return (v >>> a) | (v << (32 - a)); }
  var maxWord = Math.pow(2, 32), result = '';
  var words = [], asciiBitLength = ascii.length * 8;
  var hash = sha256Sync.h = sha256Sync.h || [], k = sha256Sync.k = sha256Sync.k || [];
  var primeCounter = k.length, isComposite = {};
  for (var candidate = 2; primeCounter < 64; candidate++) {
    if (!isComposite[candidate]) {
      for (var i = 0; i < 313; i += candidate) isComposite[i] = candidate;
      hash[primeCounter] = (Math.pow(candidate, 0.5) * maxWord) | 0;
      k[primeCounter++] = (Math.pow(candidate, 1 / 3) * maxWord) | 0;
    }
  }
  ascii += '\x80';
  while (ascii.length % 64 - 56) ascii += '\x00';
  for (var j = 0; j < ascii.length; j++) {
    var code = ascii.charCodeAt(j);
    if (code >> 8) { /* non-ASCII already UTF-8 encoded by caller */ }
    words[j >> 2] |= code << ((3 - j) % 4) * 8;
  }
  words[words.length] = ((asciiBitLength / maxWord) | 0);
  words[words.length] = asciiBitLength;
  for (var block = 0; block < words.length;) {
    var w = words.slice(block, block += 16), oldHash = hash;
    hash = hash.slice(0, 8);
    for (var t = 0; t < 64; t++) {
      var w15 = w[t - 15], w2 = w[t - 2];
      var a = hash[0], e = hash[4];
      var temp1 = hash[7]
        + (rr(e, 6) ^ rr(e, 11) ^ rr(e, 25))
        + ((e & hash[5]) ^ ((~e) & hash[6]))
        + k[t]
        + (w[t] = (t < 16) ? w[t] : (
            w[t - 16] + (rr(w15, 7) ^ rr(w15, 18) ^ (w15 >>> 3)) + w[t - 7]
            + (rr(w2, 17) ^ rr(w2, 19) ^ (w2 >>> 10))) | 0);
      var temp2 = (rr(a, 2) ^ rr(a, 13) ^ rr(a, 22)) + ((a & hash[1]) ^ (a & hash[2]) ^ (hash[1] & hash[2]));
      hash = [(temp1 + temp2) | 0].concat(hash);
      hash[4] = (hash[4] + temp1) | 0;
    }
    for (var h = 0; h < 8; h++) hash[h] = (hash[h] + oldHash[h]) | 0;
  }
  for (var n = 0; n < 8; n++) {
    for (var b = 3; b + 1; b--) {
      var byte = (hash[n] >> (b * 8)) & 255;
      result += (byte < 16 ? '0' : '') + byte.toString(16);
    }
  }
  return result;
}
function hashPassword(salt, password) {
  var text = salt + '::' + password;
  if (window.crypto && window.crypto.subtle && window.TextEncoder) {
    return window.crypto.subtle.digest('SHA-256', new TextEncoder().encode(text)).then(function (buf) {
      return Array.prototype.map.call(new Uint8Array(buf), function (b) {
        return ('0' + b.toString(16)).slice(-2);
      }).join('');
    }).catch(function () { return sha256Sync(unescape(encodeURIComponent(text))); });
  }
  return Promise.resolve(sha256Sync(unescape(encodeURIComponent(text))));
}
function makeSalt() {
  if (window.crypto && window.crypto.getRandomValues) {
    var a = new Uint8Array(16); window.crypto.getRandomValues(a);
    return Array.prototype.map.call(a, function (b) { return ('0' + b.toString(16)).slice(-2); }).join('');
  }
  return uid() + uid();
}

/* ---------- Storage ---------- */
function loadJSON(key, fallback) {
  try { var v = localStorage.getItem(key); return v ? JSON.parse(v) : fallback; } catch (e) { return fallback; }
}
function saveJSON(key, val) { try { localStorage.setItem(key, JSON.stringify(val)); } catch (e) { toast('Storage is full. Please export a backup and delete old chats.'); } }
function loadUsers() { return loadJSON(USERS_KEY, {}); }
function defaultData() {
  return { chats: [], activeChatId: null,
    settings: { provider: 'auto', model: 'kilo-auto/free', temperature: 0.7, personality: 'friendly', theme: 'light', fontSize: 'medium', apiKeys: {} } };
}
function dataKey() { return DATA_PREFIX + (state.user ? state.user.toLowerCase() : 'guest'); }

/* ---------- State ---------- */
var state = {
  user: null, guest: false, data: defaultData(),
  generating: false, abort: null, stopTyping: false,
  renderLimit: RENDER_LIMIT, authMode: 'login', modelsLoaded: false
};
function activeChat() {
  for (var i = 0; i < state.data.chats.length; i++)
    if (state.data.chats[i].id === state.data.activeChatId) return state.data.chats[i];
  return null;
}
function saveDataNow() { saveJSON(dataKey(), state.data); }
var saveData = debounce(saveDataNow, 120);

/* ---------- Toast ---------- */
var toastTimer = null;
function toast(msg) {
  var el = $('toast'); el.textContent = msg; el.classList.remove('hidden');
  clearTimeout(toastTimer); toastTimer = setTimeout(function () { el.classList.add('hidden'); }, 3200);
}
function copyText(text, okMsg) {
  function done() { toast(okMsg || 'Copied!'); }
  if (navigator.clipboard && navigator.clipboard.writeText) {
    navigator.clipboard.writeText(text).then(done).catch(function () { fallbackCopy(text); done(); });
  } else { fallbackCopy(text); done(); }
}
function fallbackCopy(text) {
  var ta = document.createElement('textarea'); ta.value = text;
  ta.style.position = 'fixed'; ta.style.opacity = '0';
  document.body.appendChild(ta); ta.select();
  try { document.execCommand('copy'); } catch (e) {}
  document.body.removeChild(ta);
}
function downloadFile(name, content, type) {
  var blob = new Blob([content], { type: type || 'text/plain;charset=utf-8' });
  var url = URL.createObjectURL(blob);
  var a = document.createElement('a'); a.href = url; a.download = name;
  document.body.appendChild(a); a.click(); document.body.removeChild(a);
  setTimeout(function () { URL.revokeObjectURL(url); }, 2000);
}

/* ---------- Safe Markdown (escape HTML first) ---------- */
function inlineMd(s) {
  s = s.replace(/`([^`]+)`/g, '<code>$1</code>');
  s = s.replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>');
  s = s.replace(/__([^_]+)__/g, '<strong>$1</strong>');
  s = s.replace(/(^|[^*])\*([^*\n]+)\*/g, '$1<em>$2</em>');
  s = s.replace(/\[([^\]]+)\]\((https?:\/\/[^\s)]+)\)/g, '<a href="$2" target="_blank" rel="noopener noreferrer">$1</a>');
  return s;
}
function renderMarkdown(text) {
  var codeBlocks = [];
  var src = String(text == null ? '' : text).replace(/```(\w*)\n?([\s\S]*?)```/g, function (m, lang, code) {
    codeBlocks.push(code.replace(/\n$/, ''));
    return '\u0001CODE' + (codeBlocks.length - 1) + '\u0001';
  });
  var lines = esc(src).split('\n');
  var html = '', inUl = false, inOl = false, inTable = false, tableRow = 0;
  function closeLists() {
    if (inUl) { html += '</ul>'; inUl = false; }
    if (inOl) { html += '</ol>'; inOl = false; }
    if (inTable) { html += '</tbody></table>'; inTable = false; }
  }
  for (var i = 0; i < lines.length; i++) {
    var line = lines[i], trimmed = line.trim();
    var codeMatch = trimmed.match(/^\u0001CODE(\d+)\u0001$/);
    if (codeMatch) {
      closeLists();
      var idx = Number(codeMatch[1]);
      html += '<div class="code-block"><button class="code-copy" type="button" data-code-idx="' + idx + '">Copy</button><pre>' + esc(codeBlocks[idx]) + '</pre></div>';
      continue;
    }
    if (/^\|.*\|$/.test(trimmed)) {
      var cells = trimmed.slice(1, -1).split('|').map(function (c) { return c.trim(); });
      if (cells.every(function (c) { return /^:?-{2,}:?$/.test(c); })) continue;
      if (!inTable) { closeLists(); html += '<table><tbody>'; inTable = true; tableRow = 0; }
      var tag = tableRow === 0 ? 'th' : 'td'; tableRow++;
      html += '<tr>' + cells.map(function (c) { return '<' + tag + '>' + inlineMd(c) + '</' + tag + '>'; }).join('') + '</tr>';
      continue;
    }
    if (inTable) { html += '</tbody></table>'; inTable = false; }
    var heading = trimmed.match(/^(#{1,3})\s+(.*)$/);
    if (heading) { closeLists(); var lvl = heading[1].length; html += '<h' + lvl + '>' + inlineMd(heading[2]) + '</h' + lvl + '>'; continue; }
    var ul = trimmed.match(/^[-*•]\s+(.*)$/);
    if (ul) { if (inOl) { html += '</ol>'; inOl = false; } if (!inUl) { html += '<ul>'; inUl = true; } html += '<li>' + inlineMd(ul[1]) + '</li>'; continue; }
    var ol = trimmed.match(/^\d+[.)]\s+(.*)$/);
    if (ol) { if (inUl) { html += '</ul>'; inUl = false; } if (!inOl) { html += '<ol>'; inOl = true; } html += '<li>' + inlineMd(ol[1]) + '</li>'; continue; }
    closeLists();
    if (trimmed === '') continue;
    html += '<p>' + inlineMd(trimmed) + '</p>';
  }
  closeLists();
  return html || '<p></p>';
}

/* ---------- Creator identity (instant, works offline / rate-limited) ---------- */
function creatorAnswer(text) {
  var t = String(text || '').trim();
  var low = t.toLowerCase();
  var isCreatorQ =
    /\bwho\s+(made|created|built|developed|designed|invented|owns?|is\s+(your|the)\s+(creator|owner|developer|maker))\b/.test(low) ||
    /\b(your|the)\s+(creator|owner|developer|maker|founder)\b/.test(low) ||
    /\bwho\s+is\s+your\s+(boss|master)\b/.test(low) ||
    /\b(kis|kisne|kis\s+ne)\s+(ne\s+)?(banaya|bnaya|bnaaya|create\s+kiya|develop\s+kiya)\b/.test(low) ||
    /\b(tumhe|tumhein|aap\s+ko|apko|tumko)\s+kis\s+ne\b/.test(low) ||
    /\b(tumhara|tumhari|aap\s+ka|apka|tera)\s+(creator|owner|malik|developer|maker|boss)\b/.test(low) ||
    /\b(creator|owner|malik|developer)\s+(kon|kaun|koun)\b/.test(low) ||
    /(کس نے|تمہیں کس|آپ کو کس|تمہارا مالک|آپ کا مالک|خالق کون|مالک کون|بنانے والا)/.test(t);
  if (!isCreatorQ) return null;
  if (/[\u0600-\u06FF]/.test(t)) return 'مجھے محب عمران نے بنایا ہے۔';
  if (/\b(kis|tumhe|tumhein|aap|apko|tumhara|tumhari|malik|banaya|bnaya|kon|kaun)\b/.test(low))
    return 'Mujhe Muhib Imran ne banaya hai.';
  return 'I was created by Muhib Imran.';
}
function systemPrompt() {
  var p = PERSONALITIES[state.data.settings.personality] || PERSONALITIES.friendly;
  return p + CREATOR_RULE + ' Reply in the same language the user writes in (English, Urdu or Roman Urdu).';
}

/* ---------- Auth ---------- */
function setAuthMode(mode) {
  state.authMode = mode;
  $('tabLogin').classList.toggle('active', mode === 'login');
  $('tabSignup').classList.toggle('active', mode === 'signup');
  $('authSubmit').textContent = mode === 'login' ? 'Log in' : 'Create Account';
  $('authPassword').setAttribute('autocomplete', mode === 'login' ? 'current-password' : 'new-password');
  showAuthError('');
}
function showAuthError(msg) {
  var el = $('authError'); el.textContent = msg || '';
  el.classList.toggle('hidden', !msg);
}
function validUsername(u) { return /^[A-Za-z0-9_.-]{3,40}$/.test(u); }

function enterApp(username, guest) {
  state.user = username; state.guest = !!guest;
  saveJSON(SESSION_KEY, guest ? { guest: true } : { username: username });
  var loaded = loadJSON(dataKey(), null);
  state.data = loaded && loaded.chats ? loaded : defaultData();
  if (!state.data.settings) state.data.settings = defaultData().settings;
  if (!activeChat()) {
    if (state.data.chats.length) state.data.activeChatId = sortedChats()[0].id;
    else createChat(false);
  }
  state.renderLimit = RENDER_LIMIT;
  $('authScreen').classList.add('hidden');
  $('appScreen').classList.remove('hidden');
  $('currentUserLabel').textContent = guest ? 'Guest' : username;
  $('userAvatar').textContent = (guest ? 'G' : username.charAt(0)).toUpperCase();
  $('accountSection').classList.toggle('hidden', !!guest);
  applySettingsToUI();
  renderChatList(); renderMessages(); updateOffline();
  fetchModels();
  maybeOfferGuestMigration();
}
function logout() {
  saveDataNow();
  try { localStorage.removeItem(SESSION_KEY); } catch (e) {}
  state.user = null; state.guest = false; state.data = defaultData();
  $('appScreen').classList.add('hidden');
  $('authScreen').classList.remove('hidden');
  $('authPassword').value = '';
  closeSidebar();
}
function maybeOfferGuestMigration() {
  if (state.guest || !state.user) return;
  var guestData = loadJSON(DATA_PREFIX + 'guest', null);
  if (!guestData || !guestData.chats || !guestData.chats.length) return;
  var count = guestData.chats.length;
  openGeneric({
    title: 'Move guest chats?',
    text: 'You have ' + count + ' chat(s) saved as Guest. Move them into your account "' + state.user + '"?',
    confirmText: 'Move Chats', cancelText: 'Keep Separate',
    onConfirm: function () {
      guestData.chats.forEach(function (c) { state.data.chats.push(c); });
      try { localStorage.removeItem(DATA_PREFIX + 'guest'); } catch (e) {}
      saveDataNow(); renderChatList(); toast('Guest chats moved to your account.');
    }
  });
}
function handleAuthSubmit(ev) {
  ev.preventDefault();
  var username = $('authUsername').value.trim();
  var password = $('authPassword').value;
  if (!validUsername(username)) { showAuthError('Username must be 3-40 characters: letters, numbers, _ . - only.'); return; }
  if (password.length < 4) { showAuthError('Password must be at least 4 characters.'); return; }
  var users = loadUsers();
  var key = username.toLowerCase();
  if (state.authMode === 'signup') {
    if (users[key]) { showAuthError('This username already exists. Please log in.'); return; }
    var salt = makeSalt();
    hashPassword(salt, password).then(function (hash) {
      users[key] = { username: username, salt: salt, hash: hash, createdAt: Date.now() };
      saveJSON(USERS_KEY, users);
      enterApp(username, false);
      toast('Account created. Welcome, ' + username + '!');
    });
  } else {
    var rec = users[key];
    if (!rec) { showAuthError('No account found with this username. Please sign up first.'); return; }
    hashPassword(rec.salt, password).then(function (hash) {
      if (hash !== rec.hash) { showAuthError('Wrong password. Please try again.'); return; }
      enterApp(rec.username, false);
      toast('Welcome back, ' + rec.username + '!');
    });
  }
}

/* ---------- Chats ---------- */
function sortedChats() {
  return state.data.chats.slice().sort(function (a, b) {
    if (!!b.pinned !== !!a.pinned) return b.pinned ? 1 : -1;
    return b.updatedAt - a.updatedAt;
  });
}
function createChat(render) {
  var chat = { id: uid(), title: 'New Chat', pinned: false, createdAt: Date.now(), updatedAt: Date.now(), messages: [] };
  state.data.chats.push(chat);
  state.data.activeChatId = chat.id;
  state.renderLimit = RENDER_LIMIT;
  saveDataNow();
  if (render !== false) { renderChatList(); renderMessages(); closeSidebar(); $('composer').focus(); }
  return chat;
}
function autoTitle(chat) {
  if (chat.title !== 'New Chat') return;
  var first = chat.messages.filter(function (m) { return m.role === 'user'; })[0];
  if (first) chat.title = first.content.replace(/\s+/g, ' ').slice(0, 42) + (first.content.length > 42 ? '…' : '');
}
function renderChatList() {
  var q = ($('chatSearch').value || '').trim().toLowerCase();
  var list = $('chatList'); list.innerHTML = '';
  var chats = sortedChats().filter(function (c) {
    if (!q) return true;
    if (c.title.toLowerCase().indexOf(q) !== -1) return true;
    return c.messages.some(function (m) { return m.content.toLowerCase().indexOf(q) !== -1; });
  });
  $('chatListEmpty').classList.toggle('hidden', chats.length > 0);
  chats.forEach(function (chat) {
    var item = document.createElement('div');
    item.className = 'chat-item' + (chat.id === state.data.activeChatId ? ' active' : '');
    item.setAttribute('data-chat-id', chat.id);
    item.innerHTML =
      '<div class="chat-item-main"><div class="chat-item-title">' + '' + esc(chat.title) + '</div>' +
      '<div class="chat-item-date">' + esc(fmtDate(chat.updatedAt)) + ' · ' + chat.messages.length + ' messages</div></div>' +
      '<div class="chat-item-actions">' +
      '<button class="mini-btn" type="button" data-action="pin" title="' + (chat.pinned ? 'Unpin' : 'Pin') + '">' + (chat.pinned ? SVG.pinFill : SVG.pin) + '</button>' +
      '<button class="mini-btn" type="button" data-action="rename" title="Rename">' + SVG.edit + '</button>' +
      '<button class="mini-btn" type="button" data-action="delete" title="Delete">' + SVG.trash + '</button></div>';
    item.addEventListener('click', function (ev) {
      var btn = ev.target.closest ? ev.target.closest('[data-action]') : null;
      if (btn) { ev.stopPropagation(); chatAction(btn.getAttribute('data-action'), chat); return; }
      state.data.activeChatId = chat.id; state.renderLimit = RENDER_LIMIT;
      saveData(); renderChatList(); renderMessages(); closeSidebar();
    });
    list.appendChild(item);
  });
  var chat = activeChat();
  $('activeChatTitle').textContent = chat ? chat.title : 'New Chat';
}
function chatAction(action, chat) {
  if (action === 'pin') {
    chat.pinned = !chat.pinned; saveDataNow(); renderChatList();
    toast(chat.pinned ? 'Chat pinned.' : 'Chat unpinned.');
  } else if (action === 'rename') {
    openGeneric({
      title: 'Rename Chat', text: 'Give this chat a new name:', input: chat.title, confirmText: 'Save',
      onConfirm: function (val) {
        if (val && val.trim()) { chat.title = val.trim().slice(0, 80); chat.updatedAt = Date.now(); saveDataNow(); renderChatList(); toast('Chat renamed.'); }
      }
    });
  } else if (action === 'delete') {
    openGeneric({
      title: 'Delete Chat?', text: '"' + chat.title + '" will be deleted permanently.', confirmText: 'Delete', danger: true,
      onConfirm: function () {
        state.data.chats = state.data.chats.filter(function (c) { return c.id !== chat.id; });
        if (state.data.activeChatId === chat.id) {
          state.data.activeChatId = state.data.chats.length ? sortedChats()[0].id : null;
          if (!state.data.activeChatId) createChat(false);
        }
        saveDataNow(); renderChatList(); renderMessages(); toast('Chat deleted.');
      }
    });
  }
}

/* ---------- Messages rendering ---------- */
function messageHTML(msg, isLastAssistant) {
  var who = msg.role === 'user' ? 'You' : 'Muhib AI';
  var actions = '<button class="mini-btn" type="button" data-msg-action="copy">' + SVG.copy + ' Copy</button>';
  if (msg.role === 'assistant') {
    actions += '<button class="mini-btn" type="button" data-msg-action="speak">' + SVG.speak + ' Listen</button>';
    if (isLastAssistant) actions += '<button class="mini-btn" type="button" data-msg-action="regenerate">' + SVG.regen + ' Regenerate</button>';
  } else {
    actions += '<button class="mini-btn" type="button" data-msg-action="edit">' + SVG.edit + ' Edit</button>';
  }
  var extra = '';
  if (msg.failed) extra = '<div class="failed-note">' + SVG.warn + ' This reply failed. <button class="btn btn-soft btn-small retry-btn" type="button" data-msg-action="retry">Retry</button></div>';
  if (msg.rateLimited) extra = '<div class="failed-note">' + SVG.clock + ' All free AI services are busy right now. <span class="countdown"></span> <button class="btn btn-soft btn-small retry-btn" type="button" data-msg-action="retry">Retry</button></div>';
  return '<div class="msg-avatar">' + (msg.role === 'user' ? 'You'.charAt(0) : SVG.logo) + '</div>' +
    '<div class="msg-bubble"><div class="msg-content">' + renderMarkdown(msg.content) + '</div>' + extra +
    '<div class="msg-meta"><span>' + who + ' · ' + esc(fmtTime(msg.ts)) + '</span>' +
    '<span class="msg-actions">' + actions + '</span></div></div>';
}
function renderMessages() {
  var box = $('messages'); var chat = activeChat();
  box.innerHTML = '';
  var has = chat && chat.messages.length > 0;
  $('welcomeBox').classList.toggle('hidden', !!has);
  $('messages').classList.toggle('hidden', !has);
  if (!has) { $('activeChatTitle').textContent = chat ? chat.title : 'New Chat'; return; }
  var msgs = chat.messages;
  if (msgs.length > state.renderLimit) {
    var earlier = document.createElement('button');
    earlier.className = 'btn btn-soft btn-small show-earlier'; earlier.type = 'button';
    earlier.innerHTML = SVG.up + ' Show earlier messages (' + (msgs.length - state.renderLimit) + ' more)';
    earlier.addEventListener('click', function () { state.renderLimit += RENDER_LIMIT; renderMessages(); });
    box.appendChild(earlier);
  }
  var visible = msgs.slice(-state.renderLimit);
  var lastAssistantId = null;
  for (var i = msgs.length - 1; i >= 0; i--) if (msgs[i].role === 'assistant') { lastAssistantId = msgs[i].id; break; }
  visible.forEach(function (msg) {
    var row = document.createElement('div');
    row.className = 'msg-row ' + msg.role;
    row.setAttribute('data-msg-id', msg.id);
    row.innerHTML = messageHTML(msg, msg.id === lastAssistantId);
    box.appendChild(row);
  });
  $('activeChatTitle').textContent = chat.title;
  scrollToBottom();
}
function scrollToBottom() { var box = $('messages'); box.scrollTop = box.scrollHeight; }
function appendRow(msg) {
  $('welcomeBox').classList.add('hidden'); $('messages').classList.remove('hidden');
  var row = document.createElement('div');
  row.className = 'msg-row ' + msg.role; row.setAttribute('data-msg-id', msg.id);
  row.innerHTML = messageHTML(msg, msg.role === 'assistant');
  $('messages').appendChild(row); scrollToBottom();
  return row;
}
function findMsg(id) {
  var chat = activeChat(); if (!chat) return null;
  for (var i = 0; i < chat.messages.length; i++) if (chat.messages[i].id === id) return { msg: chat.messages[i], index: i, chat: chat };
  return null;
}

/* ---------- Generic modal ---------- */
var genericCallback = null;
function openGeneric(opts) {
  $('genericTitle').textContent = opts.title || 'Dialog';
  $('genericText').textContent = opts.text || '';
  var input = $('genericInput'), area = $('genericTextarea');
  input.classList.toggle('hidden', opts.input == null);
  area.classList.toggle('hidden', opts.textarea == null);
  if (opts.input != null) input.value = opts.input;
  if (opts.textarea != null) area.value = opts.textarea;
  var confirm = $('genericConfirm');
  confirm.textContent = opts.confirmText || 'OK';
  confirm.className = 'btn ' + (opts.danger ? 'btn-danger' : 'btn-primary');
  $('genericCancel').textContent = opts.cancelText || 'Cancel';
  genericCallback = opts.onConfirm || null;
  $('genericModal').classList.remove('hidden');
  if (opts.input != null) input.focus(); else if (opts.textarea != null) area.focus();
}
function closeGeneric() { $('genericModal').classList.add('hidden'); genericCallback = null; }

/* ---------- Settings ---------- */
function applySettingsToUI() {
  var s = state.data.settings;
  document.body.setAttribute('data-theme', s.theme || 'light');
  document.body.setAttribute('data-font', s.fontSize || 'medium');
  if (!s.apiKeys) s.apiKeys = {};
  renderProviderOptions();
  $('groqKey').value = s.apiKeys.groqKey || '';
  $('geminiKey').value = s.apiKeys.geminiKey || '';
  $('openrouterKey').value = s.apiKeys.openrouterKey || '';
  $('tempRange').value = s.temperature; $('tempValue').textContent = Number(s.temperature).toFixed(1);
  $('personalitySelect').value = s.personality || 'friendly';
  $('themeSelect').value = s.theme || 'light';
  $('fontSelect').value = s.fontSize || 'medium';
}
function renderProviderOptions() {
  var sel = $('providerSelect'); if (!sel) return;
  var cur = state.data.settings.provider || 'auto';
  sel.innerHTML = '';
  var auto = document.createElement('option'); auto.value = 'auto';
  auto.textContent = 'Auto — best free provider (recommended)'; sel.appendChild(auto);
  PROVIDERS.forEach(function (p) {
    var o = document.createElement('option'); o.value = p.id;
    o.textContent = p.name + (p.keyField && !providerKey(p) ? ' — add key below' : ' — online');
    sel.appendChild(o);
  });
  sel.value = cur; if (sel.value !== cur) sel.value = 'auto';
  renderModelOptions();
}
function renderModelOptions() {
  var sel = $('modelSelect'); if (!sel) return;
  var pid = state.data.settings.provider || 'auto';
  var p = providerById(pid) || PROVIDERS[0];
  sel.innerHTML = '';
  p.models.forEach(function (m) { var o = document.createElement('option'); o.value = m; o.textContent = m; sel.appendChild(o); });
  if (p.models.indexOf(state.data.settings.model) !== -1) sel.value = state.data.settings.model;
  else { sel.value = p.models[0]; state.data.settings.model = p.models[0]; }
  var st = $('providerStatus');
  if (st) st.textContent = pid === 'auto'
    ? 'Auto tries Kilo, then Free.ai, OVH, Pollinations and LLM7 until one replies. No key needed.'
    : p.note;
}
function fetchModels() { renderProviderOptions(); }

/* ---------- Sending / AI API ---------- */
function setGenerating(on) {
  state.generating = on;
  $('sendBtn').classList.toggle('hidden', on);
  $('stopBtn').classList.toggle('hidden', !on);
}
function buildApiMessages(chat) {
  var msgs = [{ role: 'system', content: systemPrompt() }];
  chat.messages.filter(function (m) { return !m.failed && !m.rateLimited; }).slice(-20)
    .forEach(function (m) { msgs.push({ role: m.role, content: m.content }); });
  return msgs;
}
function typewriter(row, msg, fullText, done) {
  state.stopTyping = false;
  var contentEl = row.querySelector('.msg-content');
  var i = 0;
  var step = Math.max(2, Math.ceil(fullText.length / 90));
  (function tick() {
    if (state.stopTyping) { msg.content = fullText.slice(0, i) || fullText.slice(0, step); finish(); return; }
    i = Math.min(fullText.length, i + step);
    msg.content = fullText.slice(0, i);
    contentEl.innerHTML = renderMarkdown(msg.content);
    scrollToBottom();
    if (i < fullText.length) setTimeout(tick, 14);
    else finish();
  })();
  function finish() {
    msg.content = state.stopTyping ? msg.content : fullText;
    contentEl.innerHTML = renderMarkdown(msg.content);
    done();
  }
}
function requestReply(chat) {
  /* Instant creator answer — works even if API is down or rate-limited. */
  var lastUser = null;
  for (var i = chat.messages.length - 1; i >= 0; i--)
    if (chat.messages[i].role === 'user') { lastUser = chat.messages[i]; break; }
  var instant = lastUser ? creatorAnswer(lastUser.content) : null;
  if (instant) {
    var im = { id: uid(), role: 'assistant', content: '', ts: Date.now() };
    chat.messages.push(im); chat.updatedAt = Date.now(); autoTitle(chat); saveDataNow();
    var irow = appendRow(im); setGenerating(true);
    typewriter(irow, im, instant, function () {
      setGenerating(false); saveDataNow(); renderChatList(); renderMessages();
    });
    return;
  }
  var typingMsg = { id: uid(), role: 'assistant', content: '', ts: Date.now() };
  var row = appendRow(typingMsg);
  row.querySelector('.msg-content').innerHTML = '<span class="typing"><span></span><span></span><span></span></span>';
  setGenerating(true);
  state.abort = (typeof AbortController !== 'undefined') ? new AbortController() : null;

  var messages = buildApiMessages(chat);
  var temperature = Number(state.data.settings.temperature);
  var chosen = state.data.settings.provider || 'auto';
  var chain;
  if (chosen !== 'auto' && providerById(chosen)) {
    chain = [providerById(chosen)].concat(PROVIDERS.filter(function (p) { return p.id !== chosen; }));
  } else {
    /* Own-key providers first if a key is saved, then keyless chain. */
    chain = PROVIDERS.filter(function (p) { return p.keyField && providerKey(p); })
      .concat(PROVIDERS.filter(function (p) { return !p.keyField; }));
  }
  chain = chain.filter(providerAvailable);
  var lastError = null, aborted = false;

  function tryProvider(idx) {
    if (idx >= chain.length) return Promise.reject(lastError || { empty: true });
    var p = chain[idx];
    var model = (chosen === p.id && p.models.indexOf(state.data.settings.model) !== -1)
      ? state.data.settings.model : p.models[0];
    var headers = { 'Content-Type': 'application/json' };
    if (p.keyField) headers['Authorization'] = 'Bearer ' + providerKey(p);
    var timeoutMs = p.id === 'freeai' || p.id === 'llm7' ? 40000 : 60000;
    var timedOut = false;
    var timer = setTimeout(function () {
      timedOut = true;
      if (state.abort) { try { state.abort.abort(); } catch (e) {} }
    }, timeoutMs);
    var opts = { method: 'POST', headers: headers,
      body: JSON.stringify({ model: model, messages: messages, temperature: temperature, max_tokens: 1500 }) };
    state.abort = (typeof AbortController !== 'undefined') ? new AbortController() : null;
    if (state.abort) opts.signal = state.abort.signal;
    return fetch(p.url, opts).then(function (res) {
      clearTimeout(timer);
      if (res.status === 429) {
        var wait = parseInt(res.headers && res.headers.get ? res.headers.get('Retry-After') : '', 10);
        throw { rateLimited: true, wait: (wait && wait > 0 && wait <= 300) ? wait : 45, provider: p.id };
      }
      if (!res.ok) throw { http: res.status, provider: p.id };
      return res.json();
    }).then(function (data) {
      var text = '';
      if (data && data.choices && data.choices[0]) {
        var c = data.choices[0];
        text = (c.message && c.message.content) || c.text || '';
      }
      text = String(text || '').trim();
      if (!text) throw { empty: true, provider: p.id };
      return text;
    }).catch(function (err) {
      clearTimeout(timer);
      if (err && err.name === 'AbortError' && !timedOut) { aborted = true; throw err; }
      lastError = err;
      return tryProvider(idx + 1);
    });
  }

  tryProvider(0).then(function (text) {
    chat.messages.push(typingMsg); chat.updatedAt = Date.now(); autoTitle(chat);
    typewriter(row, typingMsg, text, function () {
      setGenerating(false); saveDataNow(); renderChatList(); renderMessages();
    });
  }).catch(function (err) {
    setGenerating(false);
    if (aborted || (err && err.name === 'AbortError')) {
      typingMsg.content = 'Generation stopped.';
      chat.messages.push(typingMsg); saveDataNow(); renderMessages(); return;
    }
    if (err && err.rateLimited) {
      typingMsg.content = 'All free AI services are busy right now. Please wait a few seconds and tap Retry — your message is saved.';
      typingMsg.rateLimited = true;
      chat.messages.push(typingMsg); chat.updatedAt = Date.now(); saveDataNow();
      renderMessages(); startCountdown(typingMsg.id, err.wait || 45);
      return;
    }
    typingMsg.content = navigator.onLine === false
      ? 'You appear to be offline. Check your internet connection and tap Retry.'
      : 'Sorry, I could not get a reply just now. Please tap Retry.';
    typingMsg.failed = true;
    chat.messages.push(typingMsg); chat.updatedAt = Date.now(); saveDataNow();
    renderMessages();
  });
}
function startCountdown(msgId, seconds) {
  var row = document.querySelector('[data-msg-id="' + msgId + '"]');
  if (!row) return;
  var label = row.querySelector('.countdown');
  var btn = row.querySelector('[data-msg-action="retry"]');
  var left = seconds;
  function update() {
    if (!document.body.contains(row)) return;
    if (left > 0) {
      if (label) label.textContent = 'You can retry in ' + left + 's.';
      if (btn) { btn.disabled = true; btn.textContent = 'Retry in ' + left + 's'; }
      left--; setTimeout(update, 1000);
    } else {
      if (label) label.textContent = 'You can retry now.';
      if (btn) { btn.disabled = false; btn.textContent = 'Retry'; }
    }
  }
  update();
}
function sendMessage(text) {
  text = String(text || '').trim();
  if (!text || state.generating) return;
  var chat = activeChat() || createChat(false);
  var msg = { id: uid(), role: 'user', content: text, ts: Date.now() };
  chat.messages.push(msg); chat.updatedAt = Date.now(); autoTitle(chat);
  saveDataNow(); renderChatList();
  appendRow(msg);
  $('activeChatTitle').textContent = chat.title;
  requestReply(chat);
}
function retryLast(chat) {
  /* Remove failed/rate-limited assistant message, ask again. */
  while (chat.messages.length && chat.messages[chat.messages.length - 1].role === 'assistant' &&
         (chat.messages[chat.messages.length - 1].failed || chat.messages[chat.messages.length - 1].rateLimited))
    chat.messages.pop();
  saveDataNow(); renderMessages();
  requestReply(chat);
}
function regenerate() {
  var chat = activeChat(); if (!chat || state.generating) return;
  while (chat.messages.length && chat.messages[chat.messages.length - 1].role === 'assistant') chat.messages.pop();
  if (!chat.messages.length) return;
  saveDataNow(); renderMessages(); requestReply(chat);
}
function stopGeneration() {
  state.stopTyping = true;
  if (state.abort) { try { state.abort.abort(); } catch (e) {} }
  /* If typewriter was running, its finish() clears the generating state. */
  setTimeout(function () { if (state.generating && state.stopTyping) setGenerating(false); }, 120);
}

/* ---------- Export / backup / account ---------- */
function chatToMarkdown(chat) {
  var out = '# ' + chat.title + '\n\nExported from Muhib AI · ' + new Date().toLocaleString() + '\n';
  chat.messages.forEach(function (m) {
    out += '\n## ' + (m.role === 'user' ? 'You' : 'Muhib AI') + ' — ' + new Date(m.ts).toLocaleString() + '\n\n' + m.content + '\n';
  });
  return out;
}
function exportBackup() {
  var payload = { app: 'Muhib AI', version: 1, exportedAt: new Date().toISOString(),
    owner: state.guest ? 'guest' : state.user, data: state.data };
  downloadFile('muhib-ai-backup.json', JSON.stringify(payload, null, 2), 'application/json');
  $('backupMsg').textContent = 'Backup downloaded. Keep this file safe — it contains all your chats.';
}
function importBackup(file) {
  var reader = new FileReader();
  reader.onload = function () {
    try {
      var parsed = JSON.parse(String(reader.result));
      var data = parsed && parsed.data ? parsed.data : parsed;
      if (!data || !Array.isArray(data.chats)) throw new Error('bad');
      data.chats.forEach(function (c) {
        if (!c.id || !Array.isArray(c.messages)) throw new Error('bad');
        c.title = String(c.title || 'Imported Chat'); c.updatedAt = c.updatedAt || Date.now();
        c.createdAt = c.createdAt || Date.now(); c.pinned = !!c.pinned;
      });
      state.data = { chats: data.chats, activeChatId: data.activeChatId || (data.chats[0] && data.chats[0].id) || null,
        settings: Object.assign(defaultData().settings, data.settings || {}) };
      if (!activeChat()) { if (state.data.chats.length) state.data.activeChatId = sortedChats()[0].id; else createChat(false); }
      saveDataNow(); applySettingsToUI(); renderChatList(); renderMessages();
      $('backupMsg').textContent = 'Backup imported successfully (' + data.chats.length + ' chats).';
      toast('Backup imported!');
    } catch (e) {
      $('backupMsg').textContent = 'That file is not a valid Muhib AI backup.';
    }
  };
  reader.readAsText(file);
}
function changePassword() {
  if (state.guest || !state.user) return;
  var cur = $('currentPassword').value, next = $('newPassword').value;
  if (next.length < 4) { $('accountMsg').textContent = 'New password must be at least 4 characters.'; return; }
  var users = loadUsers(), rec = users[state.user.toLowerCase()];
  if (!rec) return;
  hashPassword(rec.salt, cur).then(function (hash) {
    if (hash !== rec.hash) { $('accountMsg').textContent = 'Current password is wrong.'; return; }
    rec.salt = makeSalt();
    return hashPassword(rec.salt, next).then(function (h2) {
      rec.hash = h2; users[state.user.toLowerCase()] = rec; saveJSON(USERS_KEY, users);
      $('currentPassword').value = ''; $('newPassword').value = '';
      $('accountMsg').textContent = 'Password changed successfully.';
      toast('Password changed.');
    });
  });
}
function deleteAccount() {
  if (state.guest || !state.user) return;
  openGeneric({
    title: 'Delete Account?', danger: true, confirmText: 'Delete Everything',
    text: 'Your account and all chats saved in this browser will be deleted permanently. This cannot be undone.',
    onConfirm: function () {
      var users = loadUsers(); delete users[state.user.toLowerCase()];
      saveJSON(USERS_KEY, users);
      try { localStorage.removeItem(dataKey()); localStorage.removeItem(SESSION_KEY); } catch (e) {}
      $('settingsModal').classList.add('hidden');
      state.user = null; state.data = defaultData();
      $('appScreen').classList.add('hidden'); $('authScreen').classList.remove('hidden');
      toast('Account deleted.');
    }
  });
}

/* ---------- Voice ---------- */
function setupVoice() {
  var SR = window.SpeechRecognition || window.webkitSpeechRecognition;
  var mic = $('micBtn');
  if (!SR) { mic.classList.add('hidden'); return; }
  var recog = null, listening = false;
  mic.addEventListener('click', function () {
    if (listening && recog) { recog.stop(); return; }
    recog = new SR();
    recog.lang = 'en-US'; recog.interimResults = true;
    recog.onresult = function (ev) {
      var text = '';
      for (var i = 0; i < ev.results.length; i++) text += ev.results[i][0].transcript;
      $('composer').value = text; autoGrow(); updateCharCount();
    };
    recog.onend = function () { listening = false; mic.classList.remove('recording'); };
    recog.onerror = function () { listening = false; mic.classList.remove('recording'); toast('Voice typing could not start. Check microphone permission.'); };
    try { recog.start(); listening = true; mic.classList.add('recording'); } catch (e) { toast('Voice typing is not available right now.'); }
  });
}
function speak(text) {
  if (!window.speechSynthesis) { toast('Read-aloud is not supported in this browser.'); return; }
  window.speechSynthesis.cancel();
  var clean = String(text).replace(/[#>*`_|\[\]()]/g, ' ').replace(/\s+/g, ' ').slice(0, 1200);
  var u = new SpeechSynthesisUtterance(clean);
  window.speechSynthesis.speak(u);
}

/* ---------- Composer / misc UI ---------- */
function autoGrow() {
  var ta = $('composer'); ta.style.height = 'auto';
  ta.style.height = Math.min(ta.scrollHeight, 170) + 'px';
}
function updateCharCount() { $('charCount').textContent = $('composer').value.length + ' / 8000'; }
function submitComposer() {
  var text = $('composer').value;
  if (!text.trim()) return;
  $('composer').value = ''; autoGrow(); updateCharCount();
  sendMessage(text);
}
function closeSidebar() { $('sidebar').classList.remove('open'); $('sidebarOverlay').classList.add('hidden'); }
function openSidebar() { $('sidebar').classList.add('open'); $('sidebarOverlay').classList.remove('hidden'); }
function updateOffline() { $('offlineBanner').classList.toggle('hidden', navigator.onLine !== false); }

/* ---------- Events ---------- */
function bindEvents() {
  $('tabLogin').addEventListener('click', function () { setAuthMode('login'); });
  $('tabSignup').addEventListener('click', function () { setAuthMode('signup'); });
  $('authForm').addEventListener('submit', handleAuthSubmit);
  $('guestBtn').addEventListener('click', function () { enterApp(null, true); toast('You are chatting as Guest.'); });
  $('logoutBtn').addEventListener('click', logout);
  $('newChatBtn').addEventListener('click', function () { createChat(true); });
  $('chatSearch').addEventListener('input', debounce(renderChatList, 120));
  $('openSidebarBtn').addEventListener('click', openSidebar);
  $('closeSidebarBtn').addEventListener('click', closeSidebar);
  $('sidebarOverlay').addEventListener('click', closeSidebar);
  $('sendBtn').addEventListener('click', submitComposer);
  $('stopBtn').addEventListener('click', stopGeneration);
  $('composer').addEventListener('keydown', function (ev) {
    if (ev.key === 'Enter' && !ev.shiftKey) { ev.preventDefault(); submitComposer(); }
  });
  $('composer').addEventListener('input', function () { autoGrow(); updateCharCount(); });
  $('suggestionChips').addEventListener('click', function (ev) {
    var chip = ev.target.closest ? ev.target.closest('[data-prompt]') : null;
    if (chip) sendMessage(chip.getAttribute('data-prompt'));
  });
  $('clearChatBtn').addEventListener('click', function () {
    var chat = activeChat(); if (!chat || !chat.messages.length) { toast('This chat is already empty.'); return; }
    openGeneric({ title: 'Clear Chat?', text: 'All messages in "' + chat.title + '" will be removed.', confirmText: 'Clear', danger: true,
      onConfirm: function () { chat.messages = []; chat.title = 'New Chat'; chat.updatedAt = Date.now(); saveDataNow(); renderChatList(); renderMessages(); toast('Chat cleared.'); } });
  });
  $('exportChatBtn').addEventListener('click', function () {
    var chat = activeChat(); if (!chat || !chat.messages.length) { toast('Nothing to export yet.'); return; }
    downloadFile(chat.title.replace(/[^\w\- ]+/g, '').trim().replace(/\s+/g, '-').toLowerCase() + '.md', chatToMarkdown(chat), 'text/markdown;charset=utf-8');
    toast('Chat exported as Markdown.');
  });
  $('copyChatBtn').addEventListener('click', function () {
    var chat = activeChat(); if (!chat || !chat.messages.length) { toast('Nothing to copy yet.'); return; }
    copyText(chatToMarkdown(chat), 'Chat copied!');
  });

  /* Message actions (delegated) */
  $('messages').addEventListener('click', function (ev) {
    var codeBtn = ev.target.closest ? ev.target.closest('.code-copy') : null;
    if (codeBtn) {
      var pre = codeBtn.parentElement.querySelector('pre');
      copyText(pre ? pre.textContent : '', 'Code copied!'); return;
    }
    var btn = ev.target.closest ? ev.target.closest('[data-msg-action]') : null;
    if (!btn || btn.disabled) return;
    var row = btn.closest('.msg-row'); if (!row) return;
    var found = findMsg(row.getAttribute('data-msg-id')); if (!found) return;
    var action = btn.getAttribute('data-msg-action');
    if (action === 'copy') copyText(found.msg.content, 'Message copied!');
    else if (action === 'speak') speak(found.msg.content);
    else if (action === 'regenerate') regenerate();
    else if (action === 'retry') retryLast(found.chat);
    else if (action === 'edit') {
      openGeneric({ title: 'Edit Message', text: 'Edit your message and resend. Later messages in this chat will be replaced.',
        textarea: found.msg.content, confirmText: 'Save & Resend',
        onConfirm: function (val) {
          if (!val || !val.trim()) return;
          found.chat.messages = found.chat.messages.slice(0, found.index);
          var edited = { id: uid(), role: 'user', content: val.trim(), ts: Date.now() };
          found.chat.messages.push(edited); found.chat.updatedAt = Date.now();
          saveDataNow(); renderMessages(); renderChatList(); requestReply(found.chat);
        } });
    }
  });

  /* Settings */
  $('settingsBtn').addEventListener('click', function () { applySettingsToUI(); fetchModels(); $('settingsModal').classList.remove('hidden'); });
  document.querySelectorAll('.modal-close').forEach(function (b) {
    b.addEventListener('click', function () { $(b.getAttribute('data-close')).classList.add('hidden'); });
  });
  $('settingsModal').addEventListener('click', function (ev) { if (ev.target === this) this.classList.add('hidden'); });
  function settingChanged() {
    state.data.settings.provider = $('providerSelect').value;
    state.data.settings.model = $('modelSelect').value;
    if (!state.data.settings.apiKeys) state.data.settings.apiKeys = {};
    state.data.settings.apiKeys.groqKey = $('groqKey').value.trim();
    state.data.settings.apiKeys.geminiKey = $('geminiKey').value.trim();
    state.data.settings.apiKeys.openrouterKey = $('openrouterKey').value.trim();
    renderProviderOptions();
    state.data.settings.temperature = Number($('tempRange').value);
    $('tempValue').textContent = Number($('tempRange').value).toFixed(1);
    state.data.settings.personality = $('personalitySelect').value;
    state.data.settings.theme = $('themeSelect').value;
    state.data.settings.fontSize = $('fontSelect').value;
    document.body.setAttribute('data-theme', state.data.settings.theme);
    document.body.setAttribute('data-font', state.data.settings.fontSize);
    saveData();
  }
  ['providerSelect', 'modelSelect', 'tempRange', 'personalitySelect', 'themeSelect', 'fontSelect', 'groqKey', 'geminiKey', 'openrouterKey'].forEach(function (id) {
    $(id).addEventListener('change', settingChanged);
    $(id).addEventListener('input', settingChanged);
  });
  $('exportBackupBtn').addEventListener('click', exportBackup);
  $('importBackupFile').addEventListener('change', function () {
    if (this.files && this.files[0]) importBackup(this.files[0]);
    this.value = '';
  });
  $('changePasswordBtn').addEventListener('click', changePassword);
  $('deleteAccountBtn').addEventListener('click', deleteAccount);

  /* Generic modal */
  $('genericClose').addEventListener('click', closeGeneric);
  $('genericCancel').addEventListener('click', closeGeneric);
  $('genericModal').addEventListener('click', function (ev) { if (ev.target === this) closeGeneric(); });
  $('genericConfirm').addEventListener('click', function () {
    var cb = genericCallback;
    var val = !$('genericInput').classList.contains('hidden') ? $('genericInput').value
      : !$('genericTextarea').classList.contains('hidden') ? $('genericTextarea').value : null;
    closeGeneric();
    if (cb) cb(val);
  });
  $('genericInput').addEventListener('keydown', function (ev) { if (ev.key === 'Enter') $('genericConfirm').click(); });

  window.addEventListener('online', function () { updateOffline(); toast('Back online.'); });
  window.addEventListener('offline', updateOffline);
  document.addEventListener('visibilitychange', function () { if (document.hidden) saveDataNow(); });
}

/* ---------- Init ---------- */
function init() {
  bindEvents(); setupVoice(); setAuthMode('login'); updateOffline(); updateCharCount();
  var session = loadJSON(SESSION_KEY, null);
  if (session && session.guest) enterApp(null, true);
  else if (session && session.username && loadUsers()[String(session.username).toLowerCase()])
    enterApp(session.username, false);
}
if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
else init();

/* Small public surface (also used by automated tests). */
window.MuhibAI = {
  providers: PROVIDERS,
  creatorAnswer: creatorAnswer,
  renderMarkdown: renderMarkdown,
  flushSave: saveDataNow,
  getState: function () { return state; }
};
})();

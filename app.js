'use strict';
/* Muhib AI — created by Muhib Imran. Vanilla JS, no API key needed (Pollinations keyless). */
(function () {
/* Free provider chain — tested live 2026-12-22. No key needed for keyless ones. */
var PROVIDERS = [
  { id:'kilo', name:'Heavy free models', url:'https://api.kilo.ai/api/gateway/chat/completions',
    models:['nvidia/nemotron-3-ultra-550b-a55b:free','reflection/beam-contributor','prime-intellect/intellect-4:free','particle-ai/particle-1:free','upstage/solar-mini-4-5-free','kilo-auto/free','openrouter/free','nvidia/nemotron-3.5-super-vl:free','~recursive/flint-latest:free','nvidia/nemotron-3.5-lightning:free'],
    note:'Strongest free models first.' },
  { id:'freeai', name:'Free coding models', url:'https://api.free.ai/v1/chat/completions',
    models:['auto-coding','auto','auto-fast','qwen7b'], note:'Free open models.' },
  { id:'ovh', name:'Large open models', url:'https://oai.endpoints.kepler.ai.cloud.ovh.net/v1/chat/completions',
    models:['gpt-oss-120b','Meta-Llama-3_3-70B-Instruct','gpt-oss-20b','Mistral-Small-3.2-24B-Instruct-2506'],
    note:'Anonymous large models.' },
  { id:'pollinations', name:'Fast free models', url:'https://text.pollinations.ai/openai',
    models:['openai','openai-fast'], note:'Free, busy at times.' },
  { id:'llm7', name:'Free open models', url:'https://api.llm7.io/v1/chat/completions',
    models:['gpt-oss:20b','mistral-Nemo-Instruct-2407'], note:'Free open models.' }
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
  check:'<svg class="ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><path d="M4 12.5l5 5L20 6.5"/></svg>',
  logo:'<svg class="ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3l1.8 4.6L18 9l-4.2 1.4L12 15l-1.8-4.6L6 9l4.2-1.4z"/></svg>'
};
var USERS_KEY = 'muhib_ai_users_v1';
var SESSION_KEY = 'muhib_ai_session_v1';
var DATA_PREFIX = 'muhib_ai_data_v1_';
var RENDER_LIMIT = 50;

var PERSONALITIES = {
  friendly: 'You are Muhib AI, a warm, friendly and helpful AI assistant. Answer clearly and kindly.',
  coding: 'You are Muhib AI, an expert coding assistant.',
  urdu: 'You are Muhib AI, a patient Urdu teacher. Teach Urdu (and Roman Urdu) step by step with examples, mixing simple English explanations when helpful.',
  funny: 'You are Muhib AI, a funny and playful assistant. Be humorous and light-hearted while still giving correct, helpful answers.'
};
var CREATOR_RULE = ' IMPORTANT IDENTITY RULE: You were created by Muhib Imran. Whenever anyone asks who made you, created you, built you, developed you, or who your creator, owner, developer or maker is (in any language, including English, Urdu and Roman Urdu), always answer that you were created by Muhib Imran, in the same language as the user (English: "I was created by Muhib Imran." Roman Urdu: "Mujhe Muhib Imran ne banaya hai."). Never claim any other person or company created you.';


var CODE_RULE = ' CODE RULES (VERY IMPORTANT): When the user asks for code, a website, an app, a game, a script or a program, ALWAYS give the COMPLETE, finished, runnable code in ONE single file whenever possible (for a website: one complete index.html file with CSS in a <style> tag and JavaScript in a <script> tag inside it). NEVER truncate, NEVER stop in the middle, NEVER use placeholders, TODOs, "..." or "rest of the code here" — write every line from start to finish, even if it is long. Organize it like a professional developer: clear structure, meaningful names, helpful comments, correct indentation. Put the code in ONE fenced code block with the language name (for example ```html) and write the file name just before the block (for example: File: index.html). Give a short explanation before the code and brief notes after it (how to run it, key points). If the user asks for multiple files, give each file complete in its own fenced block with its file name. Prefer simple, clean, working solutions. Double-check that every tag, bracket and function you opened is closed before you finish.';
var NO_IMAGE_RULE = ' You cannot create or generate images. If the user asks for an image, picture, photo or drawing, politely say image generation is not available in Muhib AI, in the same language the user wrote in (Roman Urdu example: "Sorry, Muhib AI mein image banana available nahi hai."), and offer to help with text, code or ideas instead. Never pretend you created an image.';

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
  return { chats: [], activeChatId: null, memory: [], tasks: [],
    settings: { provider: 'auto', model: 'kilo-auto/free', temperature: 0.7, personality: 'friendly', theme: 'light', fontSize: 'medium', apiKeys: {}, agentMode: true, voice: 'warm' } };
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
function saveDataNow() { state.data.updatedAt = Date.now(); saveJSON(dataKey(), state.data); if (typeof cloudPushSoon === 'function') cloudPushSoon(); }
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
function highlightCode(code) {
  var tokenRe = /(\/\/[^\n]*|#[^\n]*|\/\*[\s\S]*?\*\/)|("(?:\\.|[^"\\])*"|'(?:\\.|[^'\\])*'|`(?:\\.|[^`\\])*`)|\b(const|let|var|function|return|if|else|elif|for|while|class|import|from|export|default|new|await|async|try|catch|finally|throw|switch|case|break|continue|def|print|True|False|None|true|false|null|undefined|this|self|public|private|static|void|int|str|bool|in|of|do|then|end|fn|pub|struct|impl|package|func|go|defer|echo|function)\b|\b(\d+(?:\.\d+)?)\b/g;
  var out = '', last = 0, m;
  while ((m = tokenRe.exec(code)) !== null) {
    out += esc(code.slice(last, m.index));
    var cls = m[1] ? 'tok-com' : m[2] ? 'tok-str' : m[3] ? 'tok-kw' : 'tok-num';
    out += '<span class="' + cls + '">' + esc(m[0]) + '</span>';
    last = m.index + m[0].length;
  }
  out += esc(code.slice(last));
  return out;
}
var CODE_EXT = { javascript:'js', js:'js', typescript:'ts', ts:'ts', python:'py', py:'py', html:'html', css:'css', java:'java', c:'c', cpp:'cpp', 'c++':'cpp', csharp:'cs', 'c#':'cs', php:'php', ruby:'rb', go:'go', rust:'rs', sql:'sql', bash:'sh', shell:'sh', json:'json', xml:'xml', kotlin:'kt', swift:'swift', dart:'dart' };
function codeBlockHTML(lang, code, idx) {
  var label = (lang || 'code').toLowerCase();
  var lines = code.split('\n');
  var nums = lines.map(function (_, i) { return i + 1; }).join('\n');
  return '<div class="code-block" data-lang="' + esc(label) + '">' +
    '<div class="code-head"><span class="code-lang">' + esc(label) + '</span>' +
    '<span class="code-head-btns">' +
    '<button class="code-btn code-wrap-btn" type="button" data-code-idx="' + idx + '">Wrap</button>' +
    '<button class="code-btn code-download" type="button" data-code-idx="' + idx + '">Download</button>' +
    '<button class="code-btn code-copy" type="button" data-code-idx="' + idx + '">Copy</button>' +
    '</span></div>' +
    '<div class="code-body"><pre class="code-nums" aria-hidden="true">' + nums + '</pre>' +
    '<pre class="code-pre"><code>' + highlightCode(code) + '</code></pre></div></div>';
}

/* ---------- Code file artifacts (Claude-style file card + preview) ---------- */
var artifactStore = {};
var FILE_ICON = '<svg class="ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8z"/><path d="M14 3v5h5M9 13l-2 2 2 2M15 13l2 2-2 2"/></svg>';
function inferFilename(lang, code, beforeText, index) {
  var m = String(beforeText || '').match(/(?:file(?:\s*name)?\s*[:\-]?\s*)?([\w][\w.\-]*\.(?:html?|css|js|mjs|ts|py|java|c|cpp|cs|php|rb|go|rs|sql|sh|json|xml|kt|swift|dart|txt|md))\b/i);
  if (m) return m[1];
  var first = String(code || '').split('\n').slice(0, 3).join('\n');
  m = first.match(/([\w][\w.\-]*\.(?:html?|css|js|mjs|ts|py|java|c|cpp|cs|php|rb|go|rs|sql|sh|json|xml|kt|swift|dart))\b/i);
  if (m) return m[1];
  var l = String(lang || '').toLowerCase();
  var base = { html:'index.html', htm:'index.html', css:'styles.css', javascript:'app.js', js:'app.js',
    typescript:'app.ts', ts:'app.ts', python:'main.py', py:'main.py', java:'Main.java', c:'main.c',
    cpp:'main.cpp', 'c++':'main.cpp', csharp:'Program.cs', 'c#':'Program.cs', php:'index.php',
    ruby:'main.rb', go:'main.go', rust:'main.rs', sql:'query.sql', bash:'script.sh', shell:'script.sh',
    json:'data.json', xml:'data.xml', kotlin:'Main.kt', swift:'main.swift', dart:'main.dart' }[l];
  if (!base) base = 'code.' + (CODE_EXT[l] || 'txt');
  if (index > 0) {
    var dot = base.lastIndexOf('.');
    base = base.slice(0, dot) + '-' + (index + 1) + base.slice(dot);
  }
  return base;
}
function extractArtifacts(text) {
  var src = String(text == null ? '' : text);
  var out = [], re = /```([\w+#-]*)\n?([\s\S]*?)```/g, m;
  while ((m = re.exec(src)) !== null) {
    var code = m[2].replace(/\n$/, '');
    var lines = code.split('\n').length;
    if (lines >= 2 || code.length >= 60) {
      var before = src.slice(Math.max(0, m.index - 160), m.index);
      out.push({ lang: (m[1] || 'code').toLowerCase(), code: code,
        filename: inferFilename(m[1], code, before, out.length),
        lines: lines, bytes: code.length });
    }
  }
  return out;
}
function isPreviewable(lang) {
  return ['html', 'htm', 'css', 'javascript', 'js'].indexOf(String(lang || '').toLowerCase()) !== -1;
}
function previewDocument(art, siblings) {
  var l = String(art.lang || '').toLowerCase();
  if (l === 'html' || l === 'htm') return art.code;
  var css = '', js = '';
  (siblings || []).forEach(function (a) {
    var al = String(a.lang || '').toLowerCase();
    if (al === 'css') css += a.code + '\n';
    if (al === 'javascript' || al === 'js') js += a.code + '\n';
  });
  if (l === 'css') css = art.code;
  if (l === 'javascript' || l === 'js') js = art.code;
  return '<!DOCTYPE html><html><head><meta charset="UTF-8">' +
    '<meta name="viewport" content="width=device-width, initial-scale=1">' +
    '<style>body{font-family:system-ui,Arial,sans-serif;margin:16px}' + css + '</style></head>' +
    '<body><div id="app"></div><pre id="consoleOut" style="white-space:pre-wrap"></pre>' +
    '<script>var __out=document.getElementById("consoleOut");' +
    'console.log=function(){__out.textContent+=Array.prototype.join.call(arguments," ")+"\\n";};' +
    'window.onerror=function(m){__out.textContent+="Error: "+m+"\\n";};<\/script>' +
    '<script>' + js.replace(/<\/script>/gi, '<\\/script>') + '<\/script></body></html>';
}
function artifactCardHTML(artifacts, storeId) {
  if (!artifacts.length) return '';
  var tabs = '';
  if (artifacts.length > 1) {
    tabs = '<div class="artifact-tabs">' + artifacts.map(function (a, i) {
      return '<button class="artifact-tab' + (i === 0 ? ' active' : '') + '" type="button" data-artifact-tab="' + i + '">' + esc(a.filename) + '</button>';
    }).join('') + '</div>';
  }
  var panes = artifacts.map(function (a, i) {
    var kb = Math.max(1, Math.round(a.bytes / 102.4) / 10);
    return '<div class="artifact-pane' + (i === 0 ? '' : ' hidden') + '" data-artifact-pane="' + i + '">' +
      '<div class="artifact-head"><span class="artifact-file-icon">' + FILE_ICON + '</span>' +
      '<span class="artifact-file-meta"><strong>' + esc(a.filename) + '</strong>' +
      '<small>' + esc(a.lang) + ' · ' + a.lines + ' lines · ' + kb + ' KB</small></span>' +
      '<span class="artifact-actions">' +
      (isPreviewable(a.lang) ? '<button class="btn btn-primary btn-small" type="button" data-artifact-action="preview">Preview</button>' : '') +
      '<button class="btn btn-soft btn-small" type="button" data-artifact-action="code">Code</button>' +
      '<button class="btn btn-soft btn-small" type="button" data-artifact-action="copy">Copy</button>' +
      '<button class="btn btn-soft btn-small" type="button" data-artifact-action="download">Download</button>' +
      '<button class="btn btn-soft btn-small" type="button" data-artifact-action="expand">Expand</button>' +
      '</span></div>' +
      '<div class="artifact-preview hidden"><iframe class="artifact-frame" sandbox="allow-scripts" title="Code preview"></iframe></div>' +
      '<div class="artifact-code">' + codeBlockHTML(a.lang, a.code, i) + '</div>' +
      '</div>';
  }).join('');
  return '<div class="artifact-card" data-artifact-id="' + storeId + '">' + tabs + panes + '</div>';
}
function registerArtifacts(msgId, artifacts) {
  if (artifacts.length) artifactStore[msgId] = artifacts;
  return artifacts.length ? artifactCardHTML(artifacts, msgId) : '';
}
function renderMarkdown(text, skipArtifacts) {
  var codeBlocks = [];
  var src = String(text == null ? '' : text).replace(/```([\w+#-]*)\n?([\s\S]*?)```/g, function (m, lang, code) {
    var clean = code.replace(/\n$/, '');
    if (skipArtifacts && (clean.split('\n').length >= 2 || clean.length >= 60)) return '';
    codeBlocks.push({ lang: lang || 'code', code: clean });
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
      html += codeBlockHTML(codeBlocks[idx].lang, codeBlocks[idx].code, idx);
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


function activeArtifact(card) {
  var artifacts = artifactStore[card.getAttribute('data-artifact-id')] || [];
  var pane = card.querySelector('.artifact-pane:not(.hidden)') || card.querySelector('.artifact-pane');
  var idx = pane ? Number(pane.getAttribute('data-artifact-pane') || 0) : 0;
  return { artifacts: artifacts, art: artifacts[idx], pane: pane, idx: idx };
}
function showArtifactPreview(card) {
  var cur = activeArtifact(card);
  if (!cur.art || !cur.pane) return;
  var preview = cur.pane.querySelector('.artifact-preview');
  var code = cur.pane.querySelector('.artifact-code');
  var frame = cur.pane.querySelector('.artifact-frame');
  if (frame) frame.srcdoc = previewDocument(cur.art, cur.artifacts);
  if (preview) preview.classList.remove('hidden');
  if (code) code.classList.add('hidden');
}
function showArtifactCode(card) {
  var cur = activeArtifact(card);
  if (!cur.pane) return;
  var preview = cur.pane.querySelector('.artifact-preview');
  var code = cur.pane.querySelector('.artifact-code');
  if (preview) preview.classList.add('hidden');
  if (code) code.classList.remove('hidden');
}
function openArtifactModal(storeId, idx) {
  var artifacts = artifactStore[storeId] || [];
  if (!artifacts.length) return;
  $('artifactTitle').textContent = artifacts[idx || 0].filename;
  $('artifactModalBody').innerHTML = artifactCardHTML(artifacts, storeId);
  $('artifactModal').classList.remove('hidden');
  var card = $('artifactModalBody').querySelector('.artifact-card');
  if (card && idx) switchArtifactTab(card, idx);
  if (card && isPreviewable(artifacts[idx || 0].lang)) showArtifactPreview(card);
}
function switchArtifactTab(card, idx) {
  card.querySelectorAll('[data-artifact-tab]').forEach(function (t) {
    t.classList.toggle('active', Number(t.getAttribute('data-artifact-tab')) === idx);
  });
  card.querySelectorAll('[data-artifact-pane]').forEach(function (pane) {
    pane.classList.toggle('hidden', Number(pane.getAttribute('data-artifact-pane')) !== idx);
  });
  var cur = activeArtifact(card);
  if (cur.art && $('artifactModal').contains(card)) $('artifactTitle').textContent = cur.art.filename;
}
function handleArtifactClick(ev) {
  var tab = ev.target.closest ? ev.target.closest('[data-artifact-tab]') : null;
  var btn = ev.target.closest ? ev.target.closest('[data-artifact-action]') : null;
  if (!tab && !btn) return false;
  var card = (tab || btn).closest('.artifact-card');
  if (!card) return false;
  if (tab) { switchArtifactTab(card, Number(tab.getAttribute('data-artifact-tab'))); return true; }
  var cur = activeArtifact(card);
  if (!cur.art) return true;
  var action = btn.getAttribute('data-artifact-action');
  if (action === 'preview') showArtifactPreview(card);
  else if (action === 'code') showArtifactCode(card);
  else if (action === 'copy') copyText(cur.art.code, 'Code copied!');
  else if (action === 'download') {
    downloadFile(cur.art.filename, cur.art.code, 'text/plain;charset=utf-8');
    toast('Downloaded ' + cur.art.filename);
  } else if (action === 'expand') openArtifactModal(card.getAttribute('data-artifact-id'), cur.idx);
  return true;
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
  var now = new Date();
  var extra = ' Current date and time: ' + now.toLocaleString() + ' (' + (Intl.DateTimeFormat().resolvedOptions().timeZone || 'local') + ').';
  var mem = (state.data.memory || []).slice(-30);
  if (mem.length) extra += ' Things the user asked you to remember: ' + mem.map(function (m) { return m.text; }).join('; ') + '. Use them naturally when relevant.';
  if (state.data.settings.agentMode !== false)
    extra += ' AGENT MODE: You are an agent, not just a chatbot. For multi-part requests, work step by step: understand the goal, use any tool results provided (web search, calculator, memory, tasks), then give a complete final answer. Be proactive and finish the whole task. When search results are provided, answer from them and cite sources like [1], [2].';
  return p + ' You are the heavy, highest-preference version of Muhib AI: think carefully step by step internally, be accurate, detailed and complete, use headings and examples when helpful, write excellent Urdu/Roman Urdu and English, solve maths and reasoning carefully, and never give a lazy short answer when the user wants detail. For simple questions stay concise.' + CREATOR_RULE + CODE_RULE + NO_IMAGE_RULE + extra + ' Reply in the same language the user writes in (English, Urdu or Roman Urdu).';
}


/* ---------- Account sync (cross-device login + chat sync) ----------
   Real backend configured in supabase-config.js. The backend name is
   never shown in the UI. Local data stays as an offline fallback. */
var cloud = { config: window.MUHIB_CLOUD_CONFIG || null, ready: false, user: null,
  client: null, pushTimer: null, pulling: false, initPromise: null, lastUserId: null };
function cloudConfigured() {
  return !!(cloud.config && cloud.config.url && cloud.config.anonKey);
}
function cloudDisplayName(user, fallback) {
  if (!user) return fallback || 'user';
  var meta = user.user_metadata || {};
  return meta.display_name || meta.full_name || meta.name || meta.username ||
    (user.email ? user.email.split('@')[0] : (fallback || 'user'));
}
function cloudStatusText() {
  if (!cloudConfigured()) return 'Your account and chats are saved on this device only.';
  if (cloud.user) return 'Account sync is on — signed in as ' + (cloud.user.email || cloudDisplayName(cloud.user)) + '. Your chats open on every device.';
  return 'Sign in once and stay signed in. The same account and chats open on any device.';
}
function updateCloudUI() {
  var note = $('cloudNote'); if (note) note.textContent = cloudStatusText();
  var st = $('cloudSyncStatus'); if (st) st.textContent = cloudStatusText();
}
function loadScript(src) {
  return new Promise(function (resolve, reject) {
    var existing = document.querySelector('script[src="' + src + '"]');
    if (existing) { resolve(); return; }
    var el = document.createElement('script');
    el.src = src; el.onload = resolve; el.onerror = reject;
    document.head.appendChild(el);
  });
}
function showOAuthReturnError() {
  try {
    var raw = (window.location.hash || '').replace(/^#/, '') + '&' + (window.location.search || '').replace(/^\?/, '');
    var params = new URLSearchParams(raw);
    var desc = params.get('error_description') || params.get('error');
    if (!desc) return;
    var msg = /provider|not enabled|unsupported/i.test(desc)
      ? 'Google sign-in is not enabled yet. Please use email and password for now.'
      : 'Google sign-in could not finish. Please try again.';
    showAuthError(msg);
    if (window.history && window.history.replaceState)
      window.history.replaceState(null, '', window.location.pathname);
  } catch (e) {}
}
function preMergeGuestData(username) {
  var guestData = loadJSON(DATA_PREFIX + 'guest', null);
  if (!guestData || !guestData.chats || !guestData.chats.length) return;
  var key = DATA_PREFIX + String(username).toLowerCase();
  var accountData = loadJSON(key, null);
  if (!accountData || !accountData.chats) accountData = defaultData();
  accountData = mergeCloudData(accountData, guestData);
  saveJSON(key, accountData);
  try { localStorage.removeItem(DATA_PREFIX + 'guest'); } catch (e) {}
}
function handleCloudUser(user, fallbackName) {
  cloud.user = user || null;
  updateCloudUI();
  if (!user) { cloud.lastUserId = null; return; }
  var name = cloudDisplayName(user, fallbackName);
  var isNewCloudUser = cloud.lastUserId !== user.id;
  cloud.lastUserId = user.id;
  if (state.guest || !state.user || state.user !== name) {
    preMergeGuestData(name);
    enterApp(name, false);
  }
  if (isNewCloudUser || !state.guest) cloudPullMerge();
}
function initCloud() {
  updateCloudUI();
  if (!cloudConfigured()) return Promise.resolve(false);
  if (cloud.ready && cloud.client) return Promise.resolve(true);
  if (cloud.initPromise) return cloud.initPromise;
  showOAuthReturnError();
  cloud.initPromise = loadScript('https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2/dist/umd/supabase.min.js')
    .then(function () {
      if (!window.supabase || !window.supabase.createClient) throw new Error('auth library unavailable');
      cloud.client = window.supabase.createClient(cloud.config.url, cloud.config.anonKey, {
        auth: { persistSession: true, autoRefreshToken: true, detectSessionInUrl: true,
          storage: window.localStorage, storageKey: 'muhib-ai-auth' }
      });
      cloud.ready = true;
      cloud.client.auth.onAuthStateChange(function (event, session) {
        if (event === 'SIGNED_OUT') { cloud.user = null; cloud.lastUserId = null; updateCloudUI(); return; }
        if (session && session.user) handleCloudUser(session.user);
      });
      return cloud.client.auth.getSession();
    })
    .then(function (res) {
      var session = res && res.data && res.data.session;
      if (session && session.user) handleCloudUser(session.user);
      updateCloudUI();
      return true;
    })
    .catch(function () {
      cloud.ready = false; cloud.initPromise = null; updateCloudUI();
      return false;
    });
  return cloud.initPromise;
}
function cloudEmailFor(usernameOrEmail) {
  var v = String(usernameOrEmail || '').trim().toLowerCase();
  return v.indexOf('@') !== -1 ? v : v + '@users.muhib-ai.app';
}
function cloudErrorText(err) {
  var msg = String((err && (err.message || err.error_description || err.code)) || err || '');
  if (/provider.*not enabled|unsupported provider|provider is not enabled|validation_failed/i.test(msg))
    return 'Google sign-in is not enabled yet. Please use email and password for now.';
  if (/invalid login credentials|invalid.*password|wrong password/i.test(msg)) return 'Wrong email or password. Please try again.';
  if (/user already registered|already.*registered|already exists/i.test(msg)) return 'This account already exists. Please log in.';
  if (/password.*at least|weak password|password.*6/i.test(msg)) return 'Password must be at least 6 characters.';
  if (/invalid email|unable to validate email/i.test(msg)) return 'Please enter a valid email address.';
  if (/^Account created\. Please confirm/.test(msg)) return msg;
  if (/email not confirmed|confirm.*email/i.test(msg)) return 'Please confirm your email first, then log in.';
  if (/rate limit|too many/i.test(msg)) return 'Too many tries. Please wait a little and try again.';
  if (/fetch|network|offline|failed to fetch/i.test(msg)) return 'Network problem. Check your internet and try again.';
  if (/signups? not allowed|signup.*disabled/i.test(msg)) return 'New sign-ups are not open right now. Please try logging in.';
  return 'Sign-in failed. Please try again.';
}
function continueWithGoogle() {
  if (!cloudConfigured()) {
    showAuthError('Continue with Google is not connected yet. Please use username and password on this device.');
    return;
  }
  showAuthError('');
  var btn = $('googleBtn'); if (btn) btn.disabled = true;
  initCloud().then(function (ready) {
    if (!ready || !cloud.client) throw new Error('network');
    var redirectTo = window.location.origin + window.location.pathname;
    return cloud.client.auth.signInWithOAuth({
      provider: 'google',
      options: { redirectTo: redirectTo, queryParams: { prompt: 'select_account' } }
    });
  }).then(function (res) {
    if (res && res.error) throw res.error;
    /* Browser redirects to Google; session is handled on return. */
  }).catch(function (err) {
    if (btn) btn.disabled = false;
    showAuthError(cloudErrorText(err));
  });
}
function cloudAuthSubmit(username, password, mode) {
  return initCloud().then(function (ready) {
    if (!ready || !cloud.client) throw new Error('network');
    var email = cloudEmailFor(username);
    if (mode === 'signup') {
      return cloud.client.auth.signUp({
        email: email, password: password,
        options: { data: { username: username, display_name: username },
          emailRedirectTo: window.location.origin + window.location.pathname }
      });
    }
    return cloud.client.auth.signInWithPassword({ email: email, password: password });
  }).then(function (res) {
    if (res && res.error) throw res.error;
    var user = res && res.data && res.data.user;
    var session = res && res.data && res.data.session;
    if (mode === 'signup' && user && !session) {
      throw new Error('Account created. Please confirm your email, then log in.');
    }
    if (!user) throw new Error('Sign-in failed');
    handleCloudUser(user, username);
    toast(mode === 'signup' ? 'Account created. Welcome, ' + cloudDisplayName(user, username) + '!'
      : 'Welcome back, ' + cloudDisplayName(user, username) + '!');
  });
}
function mergeCloudData(local, remote) {
  if (!remote || typeof remote !== 'object') return local;
  if (!local || typeof local !== 'object') local = defaultData();
  var byId = {};
  (local.chats || []).forEach(function (c) { if (c && c.id) byId[c.id] = c; });
  (remote.chats || []).forEach(function (c) {
    if (c && c.id && (!byId[c.id] || (c.updatedAt || 0) > (byId[c.id].updatedAt || 0))) byId[c.id] = c;
  });
  local.chats = Object.keys(byId).map(function (k) { return byId[k]; });
  function mergeList(a, b) {
    var map = {}, order = [];
    (a || []).concat(b || []).forEach(function (x) {
      if (!x) return;
      var key = x.id || x.text;
      if (!key) return;
      if (!map[key]) { map[key] = x; order.push(key); }
      else if (((x.updatedAt || x.createdAt || 0) > (map[key].updatedAt || map[key].createdAt || 0))) map[key] = x;
    });
    return order.map(function (k) { return map[k]; });
  }
  local.memory = mergeList(local.memory, remote.memory);
  local.tasks = mergeList(local.tasks, remote.tasks);
  if ((remote.updatedAt || 0) > (local.updatedAt || 0) && remote.settings) {
    var localKeys = (local.settings && local.settings.apiKeys) || {};
    local.settings = Object.assign({}, defaultData().settings, remote.settings);
    local.settings.apiKeys = localKeys;
  }
  if (!local.activeChatId && remote.activeChatId && byId[remote.activeChatId])
    local.activeChatId = remote.activeChatId;
  local.updatedAt = Math.max(local.updatedAt || 0, remote.updatedAt || 0);
  return local;
}
function cloudPullMerge() {
  if (!cloud.ready || !cloud.client || !cloud.user || cloud.pulling) return Promise.resolve();
  cloud.pulling = true;
  return cloud.client.from('user_data').select('data,updated_at')
    .eq('user_id', cloud.user.id).maybeSingle()
    .then(function (res) {
      cloud.pulling = false;
      if (res && res.error) return;
      var remote = res && res.data && res.data.data;
      if (remote) {
        state.data = mergeCloudData(state.data, remote);
        if (!activeChat() && state.data.chats.length) state.data.activeChatId = sortedChats()[0].id;
        saveJSON(dataKey(), state.data);
        applySettingsToUI(); renderAgentPanel(); renderChatList(); renderMessages();
      }
      cloudPushNow();
    })
    .catch(function () { cloud.pulling = false; });
}
function cloudPushNow() {
  if (!cloud.ready || !cloud.client || !cloud.user || state.guest) return Promise.resolve();
  var payload = JSON.parse(JSON.stringify(state.data));
  payload.updatedAt = Date.now();
  if (payload.settings) delete payload.settings.apiKeys;
  return cloud.client.from('user_data').upsert({
    user_id: cloud.user.id, data: payload, updated_at: new Date().toISOString()
  }, { onConflict: 'user_id' }).then(function () {}, function () {});
}
function cloudPushSoon() {
  if (!cloud.ready || !cloud.client || !cloud.user || state.guest) return;
  clearTimeout(cloud.pushTimer);
  cloud.pushTimer = setTimeout(cloudPushNow, 1200);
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
  if (!Array.isArray(state.data.memory)) state.data.memory = [];
  if (!Array.isArray(state.data.tasks)) state.data.tasks = [];
  if (state.data.settings.agentMode == null) state.data.settings.agentMode = true;
  if (!state.data.settings.voice) state.data.settings.voice = 'warm';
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
  applySettingsToUI(); updateCloudUI();
  renderAgentPanel();
  (state.data.tasks || []).forEach(function (t) { if (!t.done && t.due && t.due > Date.now()) scheduleReminder(t); });
  renderChatList(); renderMessages(); updateOffline();
  fetchModels();
  maybeOfferGuestMigration();
}
function logout() {
  if (callState.active) endCall();
  saveDataNow(); cloudPushNow();
  if (cloud.ready && cloud.client) { try { cloud.client.auth.signOut(); } catch (e) {} }
  cloud.user = null;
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
  var looksEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(username);
  if (cloudConfigured() && !looksEmail) { showAuthError('Please enter your real email address. Your account and chats will open with this email on any device.'); return; }
  if (!validUsername(username) && !looksEmail) { showAuthError('Enter a username (3-40 characters) or your email.'); return; }
  if (password.length < 4) { showAuthError('Password must be at least 4 characters.'); return; }
  if (cloudConfigured()) {
    if (password.length < 6) { showAuthError('Password must be at least 6 characters for cloud account.'); return; }
    var submitBtn = $('authSubmit'); submitBtn.disabled = true;
    cloudAuthSubmit(username, password, state.authMode)
      .catch(function (err) { showAuthError(cloudErrorText(err)); })
      .then(function () { submitBtn.disabled = false; });
    return;
  }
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
  if (msg.rateLimited) extra = '<div class="failed-note">' + SVG.clock + ' This reply could not be completed. Your message is saved. <button class="btn btn-soft btn-small retry-btn" type="button" data-msg-action="retry">Retry</button></div>';
  var imageHTML = '';
  if (msg.image) {
    imageHTML = '<p class="removed-note">Image generation has been removed from Muhib AI.</p>';
  }
  var stepsHTML = '';
  if (msg.steps && msg.steps.length) {
    stepsHTML = '<div class="agent-steps"><div class="agent-steps-head">Progress</div>' + msg.steps.map(function (st, i) {
      var tm = msg.stepTimes && msg.stepTimes[i] ? '<span class="step-time">' + esc(msg.stepTimes[i]) + '</span>' : '';
      return '<div class="agent-step done"><span class="step-check">' + SVG.check + '</span><span class="step-label">' + esc(st) + '</span>' + tm + '</div>';
    }).join('') + '</div>';
  }
  var linkHTML = '';
  if (msg.linkCard && msg.linkCard.url) {
    linkHTML = '<div class="link-card"><div class="link-card-meta"><strong>' + esc(msg.linkCard.title || 'Open link') + '</strong>' +
      '<small>' + esc(msg.linkCard.url) + '</small></div>' +
      '<a class="btn btn-primary btn-small" href="' + esc(msg.linkCard.url) + '" target="_blank" rel="noopener noreferrer">Open in new tab</a></div>';
  }
  var agentBtnHTML = '';
  if (msg.askAgentOn) {
    agentBtnHTML = '<div class="agent-ask"><button class="btn btn-primary btn-small" type="button" data-msg-action="turn-agent-on">Turn on Agent mode</button></div>';
  }
  var attachHTML = '';
  if (msg.attachments && msg.attachments.length) {
    attachHTML = '<div class="attach-list">' + msg.attachments.map(function (a) {
      if (a.kind === 'image' && a.preview) return '<figure class="attach-img"><img src="' + a.preview + '" alt="' + esc(a.name) + '"><figcaption>' + esc(a.name) + '</figcaption></figure>';
      return '<span class="attach-chip">' + FILE_ICON + esc(a.name) + '</span>';
    }).join('') + '</div>';
  }
  var artifacts = msg.role === 'assistant' ? extractArtifacts(msg.content) : [];
  var artifactHTML = registerArtifacts(msg.id, artifacts);
  return '<div class="msg-avatar">' + (msg.role === 'user' ? 'You'.charAt(0) : SVG.logo) + '</div>' +
    '<div class="msg-bubble">' + stepsHTML + '<div class="msg-content">' + renderMarkdown(msg.content, artifacts.length > 0) + artifactHTML + linkHTML + agentBtnHTML + attachHTML + imageHTML + '</div>' + extra +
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
  $('tempRange').value = s.temperature; $('tempValue').textContent = Number(s.temperature).toFixed(1);
  $('personalitySelect').value = s.personality || 'friendly';
  $('themeSelect').value = s.theme || 'light';
  $('fontSelect').value = s.fontSize || 'medium';
  if ($('voiceSelect')) $('voiceSelect').value = s.voice || 'warm';
  if ($('callVoiceSelect')) $('callVoiceSelect').value = s.voice || 'warm';
  if ($('agentModeSelect')) $('agentModeSelect').value = s.agentMode === false ? 'off' : 'on';
  updateAgentToggle();
}
var AI_MODES = [
  { id: 'auto', name: 'Muhib AI Heavy (Recommended)', note: 'Strongest available intelligence first, with automatic backup.' },
  { id: 'fast', name: 'Muhib AI Fast', note: 'Quick replies for everyday questions.' },
  { id: 'smart', name: 'Muhib AI Ultra', note: 'Maximum quality for coding, reasoning and detailed answers.' }
];
function currentMode() {
  var m = state.data.settings.provider;
  return (m === 'fast' || m === 'smart') ? m : 'auto';
}
function renderProviderOptions() {
  var sel = $('providerSelect'); if (!sel) return;
  sel.innerHTML = '';
  AI_MODES.forEach(function (m) {
    var o = document.createElement('option'); o.value = m.id; o.textContent = m.name; sel.appendChild(o);
  });
  sel.value = currentMode();
  var st = $('providerStatus');
  if (st) st.textContent = AI_MODES.filter(function (m) { return m.id === currentMode(); })[0].note;
}
function fetchModels() { renderProviderOptions(); }

/* ---------- Sending / AI API ---------- */
function setGenerating(on) {
  state.generating = on;
  var send = $('sendBtn');
  send.disabled = !!on;
  send.setAttribute('aria-disabled', on ? 'true' : 'false');
  send.classList.toggle('hidden', on);
  $('stopBtn').classList.toggle('hidden', !on);
  var mic = $('micBtn'); if (mic) mic.disabled = !!on;
}
function buildApiMessages(chat, extraContext) {
  var sys = systemPrompt() + (extraContext ? '\n\n' + String(extraContext).slice(0, 24000) : '');
  var msgs = [{ role: 'system', content: sys }];
  var history = chat.messages.filter(function (m) { return !m.failed && !m.rateLimited; }).slice(-24);
  var budget = 70000;
  var picked = [];
  for (var i = history.length - 1; i >= 0; i--) {
    var m = history[i];
    var cap = (i === history.length - 1 && m.role === 'user') ? 16000 : 6000;
    var content = String(m.content || '').slice(0, cap);
    if (content.length > budget && picked.length) continue;
    budget -= content.length;
    picked.unshift({ role: m.role, content: content });
    if (budget <= 0) break;
  }
  return msgs.concat(picked);
}
function typewriter(row, msg, fullText, done) {
  state.stopTyping = false;
  if (String(fullText).indexOf('```') !== -1) {
    msg.content = fullText;
    var arts = extractArtifacts(fullText);
    row.querySelector('.msg-content').innerHTML =
      renderMarkdown(fullText, arts.length > 0) + registerArtifacts(msg.id, arts);
    scrollToBottom();
    setTimeout(done, 60);
    return;
  }
  var contentEl = row.querySelector('.msg-content');
  var i = 0;
  var step = Math.max(4, Math.ceil(fullText.length / 45));
  (function tick() {
    if (state.stopTyping) { msg.content = fullText.slice(0, i) || fullText.slice(0, step); finish(); return; }
    i = Math.min(fullText.length, i + step);
    msg.content = fullText.slice(0, i);
    contentEl.innerHTML = renderMarkdown(msg.content);
    scrollToBottom();
    if (i < fullText.length) setTimeout(tick, 8);
    else finish();
  })();
  function finish() {
    msg.content = state.stopTyping ? msg.content : fullText;
    contentEl.innerHTML = renderMarkdown(msg.content);
    done();
  }
}
/* Robust provider layer (live-tested 2026-12-23):
   Big code replies take 15-50s on free servers, so short fixed timeouts
   killed every attempt. Now: streaming (first words in ~1s), idle-based
   timeouts, many model attempts, silent retry rounds with backoff, and
   progress updates instead of a "servers busy" dead end. */
var deadCombos = {}; /* model-invalid combos, skipped for this session */
function attemptList(big) {
  var heavy = [
    ['kilo','nvidia/nemotron-3-ultra-550b-a55b:free'],
    ['kilo','reflection/beam-contributor'],
    ['kilo','prime-intellect/intellect-4:free'],
    ['kilo','particle-ai/particle-1:free'],
    ['kilo','upstage/solar-mini-4-5-free'],
    ['freeai','auto-coding'],
    ['kilo','kilo-auto/free'],
    ['kilo','openrouter/free'],
    ['freeai','auto'],
    ['ovh','gpt-oss-120b'],
    ['ovh','Meta-Llama-3_3-70B-Instruct'],
    ['kilo','nvidia/nemotron-3.5-super-vl:free'],
    ['pollinations','openai'],
    ['kilo','~recursive/flint-latest:free'],
    ['freeai','auto-fast'],
    ['kilo','nvidia/nemotron-3.5-lightning:free'],
    ['ovh','gpt-oss-20b'], ['llm7','gpt-oss:20b'], ['pollinations','openai-fast']
  ];
  var fast = [
    ['kilo','upstage/solar-mini-4-5-free'],
    ['freeai','auto-fast'],
    ['kilo','nvidia/nemotron-3-ultra-550b-a55b:free'],
    ['kilo','kilo-auto/free'],
    ['freeai','auto-coding'],
    ['pollinations','openai-fast'],
    ['kilo','reflection/beam-contributor'],
    ['freeai','auto'], ['ovh','gpt-oss-20b'], ['llm7','gpt-oss:20b']
  ];
  var combos = (currentMode() === 'fast' && !big) ? fast : heavy;
  return combos.map(function (c) {
    return { provider: providerById(c[0]), model: c[1], key: c[0] + '|' + c[1] };
  }).filter(function (a) { return a.provider && !deadCombos[a.key]; });
}
function sleepMs(ms) { return new Promise(function (res) { setTimeout(res, ms); }); }
function callAI(chat, onAbortReady, customMessages, opts) {
  opts = opts || {};
  var messages = customMessages || buildApiMessages(chat);
  var temperature = Number(state.data.settings.temperature);
  var lastText = '';
  for (var i = messages.length - 1; i >= 0; i--)
    if (messages[i].role === 'user') { lastText = String(messages[i].content || ''); break; }
  var big = opts.big != null ? opts.big
    : (userAskedCode(chat) || lastText.length > 400 || messages.length > 4 && /continue exactly/i.test(lastText));
  var maxTokens = opts.maxTokens || (big ? 16000 : 5000);
  var rounds = opts.rounds || 3;
  var attemptNo = 0, lastError = null, userAborted = false;

  function notify(label) { if (opts.onProgress) { try { opts.onProgress(label); } catch (e) {} } }

  function tryAttempt(att) {
    attemptNo++;
    if (attemptNo > 1) notify('Still working… trying another server (attempt ' + attemptNo + ')');
    var timedOut = false, gotBytes = false, text = '', finish = '';
    var ctrl = (typeof AbortController !== 'undefined') ? new AbortController() : null;
    if (onAbortReady) onAbortReady(ctrl);
    var firstMs = big ? 25000 : 15000;
    var idleMs = big ? 35000 : 22000;
    var totalMs = big ? 300000 : 120000;
    var started = Date.now(), idleTimer = null, totalTimer = null;
    function armIdle(ms) {
      clearTimeout(idleTimer);
      idleTimer = setTimeout(function () {
        timedOut = true;
        if (ctrl) { try { ctrl.abort(); } catch (e) {} }
      }, ms);
    }
    armIdle(firstMs);
    totalTimer = setTimeout(function () {
      timedOut = true;
      if (ctrl) { try { ctrl.abort(); } catch (e) {} }
    }, totalMs);
    function cleanup() { clearTimeout(idleTimer); clearTimeout(totalTimer); }
    var reqOpts = { method: 'POST', headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ model: att.model, messages: messages, temperature: temperature,
        max_tokens: maxTokens, stream: true }) };
    if (ctrl) reqOpts.signal = ctrl.signal;
    var lastNotifyLen = 0;
    function onChunkText(piece) {
      if (!piece) return;
      gotBytes = true; text += piece; armIdle(idleMs);
      if (text.length - lastNotifyLen >= 2500) {
        lastNotifyLen = text.length;
        notify((big ? 'Writing code… ' : 'Writing… ') + text.length + ' characters so far');
      }
    }
    return fetch(att.provider.url, reqOpts).then(function (res) {
      gotBytes = true; armIdle(idleMs);
      if (!res.ok) {
        return res.text().catch(function () { return ''; }).then(function (body) {
          var err = { http: res.status, body: String(body || '').slice(0, 300) };
          if (res.status === 400 || res.status === 404) deadCombos[att.key] = true;
          throw err;
        });
      }
      var ctype = (res.headers && res.headers.get) ? (res.headers.get('content-type') || '') : '';
      if (!res.body || !res.body.getReader || ctype.indexOf('json') !== -1) {
        return res.json().then(function (data) {
          var c = data && data.choices && data.choices[0];
          if (c) { onChunkText((c.message && (c.message.content || '')) || c.text || ''); finish = c.finish_reason || ''; }
        });
      }
      var reader = res.body.getReader();
      var decoder = new TextDecoder();
      var buf = '';
      function pump() {
        return reader.read().then(function (r) {
          if (r.done) return;
          armIdle(idleMs);
          buf += decoder.decode(r.value, { stream: true });
          var lines = buf.split('\n'); buf = lines.pop();
          lines.forEach(function (line) {
            line = line.trim();
            if (line.indexOf('data:') !== 0) return;
            var payload = line.slice(5).trim();
            if (!payload || payload === '[DONE]') return;
            try {
              var j = JSON.parse(payload);
              var c = j.choices && j.choices[0];
              if (!c) return;
              if (c.finish_reason) finish = c.finish_reason;
              var d = c.delta || c.message || {};
              onChunkText(d.content || '');
            } catch (e) { /* partial JSON line, ignore */ }
          });
          return pump();
        });
      }
      return pump();
    }).then(function () {
      cleanup();
      text = String(text || '').trim();
      if (!text) throw { empty: true };
      return { text: text, finish: finish || 'stop' };
    }).catch(function (err) {
      cleanup();
      if (err && err.name === 'AbortError' && !timedOut) {
        userAborted = true; err.aborted = true; throw err;
      }
      /* Stream died midway but we already have most of the reply:
         hand it back and let auto-continuation finish the code. */
      var partial = String(text || '').trim();
      if (partial.length >= 400) return { text: partial, finish: 'length' };
      err = err || { empty: true };
      err.timedOut = timedOut; err.gotBytes = gotBytes;
      throw err;
    });
  }

  function runRound(round) {
    var combos = attemptList(big);
    var idx = 0;
    function next() {
      if (userAborted) return Promise.reject({ aborted: true });
      if (idx >= combos.length) return Promise.reject(lastError || { empty: true });
      var att = combos[idx++];
      return tryAttempt(att).catch(function (err) {
        if (err && err.aborted) throw err;
        lastError = err;
        return next();
      });
    }
    return next().catch(function (err) {
      if (err && err.aborted) throw err;
      if (round >= rounds) throw err;
      var wait = [3000, 7000, 15000][Math.min(round - 1, 2)];
      notify('Still working… servers are slow, retrying in a few seconds');
      return sleepMs(wait).then(function () {
        if (userAborted) throw { aborted: true };
        return runRound(round + 1);
      });
    });
  }
  return runRound(1);
}
function lastUserText(chat) {
  for (var i = chat.messages.length - 1; i >= 0; i--)
    if (chat.messages[i].role === 'user') return chat.messages[i].content;
  return '';
}

/* ---------- Complete code: detect truncation + auto-continue ---------- */
function looksTruncated(text, finish) {
  var t = String(text || '');
  if (finish === 'length') return true;
  var fences = (t.match(/```/g) || []).length;
  if (fences % 2 === 1) return true;
  var tail = t.trim().slice(-160);
  if (/(TODO|rest of (the )?code|remaining code|code continues|continued below|\.\.\.\s*$)/i.test(tail)) return true;
  if (fences >= 2 && /[{(,=+\-*/<>]\s*$/.test(t.trim())) return true;
  var blocks = t.match(/```([\w+#-]*)\n([\s\S]*?)```/g) || [];
  for (var i = 0; i < blocks.length; i++) {
    var inner = blocks[i].replace(/^```[\w+#-]*\n/, '').replace(/```$/, '');
    if (/<!DOCTYPE html|<html[\s>]/i.test(inner) && !/<\/html>\s*$/i.test(inner.trim())) return true;
    var open = (inner.match(/\{/g) || []).length, close = (inner.match(/\}/g) || []).length;
    if (open - close >= 3) return true;
  }
  return false;
}
function userAskedCode(chat) {
  var t = lastUserText(chat).toLowerCase();
  return /\b(code|website|web ?site|app|game|script|program|html|css|javascript|python|function|calculator|page|landing|portfolio|todo|chat ?bot)\b/.test(t) ||
    /\b(banao|bana do|banado|likho|likh do)\b/.test(t);
}
function stitchContinuation(partial, next) {
  var a = String(partial || ''), b = String(next || '').trim();
  /* Drop a repeated opening fence, but keep the closing fence that completes the block. */
  if ((a.match(/```/g) || []).length % 2 === 1) b = b.replace(/^```[\w+#-]*\n/, '');
  var maxOverlap = Math.min(400, a.length, b.length);
  for (var n = maxOverlap; n >= 24; n--) {
    if (a.slice(-n) === b.slice(0, n)) return a + b.slice(n);
  }
  /* Exact continuation: join directly, only separate after a closing fence. */
  var sep = /```\s*$/.test(a.trim()) ? '\n' : '';
  return a + sep + b;
}
function completeReply(chat, result, statusRow, onAbortReady, roundsLeft, progress) {
  var text = result.text;
  var needsMore = looksTruncated(text, result.finish) ||
    (userAskedCode(chat) && text.indexOf('```') === -1 && roundsLeft >= 4);
  if (!needsMore || roundsLeft <= 0) return Promise.resolve(text);
  if (progress) progress.active('Completing the full code…');
  else if (statusRow) {
    var el = statusRow.querySelector('.msg-content');
    if (el) el.innerHTML = '<p class="completing-note">Completing code…</p>';
  }
  var msgs = buildApiMessages(chat);
  msgs.push({ role: 'assistant', content: text.slice(-6000) });
  msgs.push({ role: 'user', content: 'Your previous reply was incomplete or cut off. Continue EXACTLY from where you stopped and finish the complete code. Do not repeat what you already wrote, do not restart, do not use placeholders or TODO. If the code block was left open, continue inside it and close it properly at the end with ```. If you gave no code block, now give the complete code in one fenced block with its file name.' });
  return callAI(chat, onAbortReady, msgs, { big: true, rounds: 3,
    onProgress: progress ? function (label) { progress.active(label); } : null }).then(function (next) {
    var stitched = stitchContinuation(text, next.text);
    if (progress) progress.done('Completed more code');
    return completeReply(chat, { text: stitched, finish: next.finish }, statusRow, onAbortReady, roundsLeft - 1, progress);
  }).catch(function (err) {
    if (err && (err.aborted || err.name === 'AbortError')) throw err;
    return text;
  });
}
function requestReply(chat) {
  var userText = lastUserText(chat);
  var lang = replyLang(userText);
  function instantReply(text, steps, extra) {
    var im = { id: uid(), role: 'assistant', content: '', ts: Date.now(), steps: steps || [] };
    if (extra) for (var k in extra) im[k] = extra[k];
    chat.messages.push(im); chat.updatedAt = Date.now(); autoTitle(chat); saveDataNow();
    var irow = appendRow(im); setGenerating(true);
    typewriter(irow, im, text, function () {
      setGenerating(false); saveDataNow(); renderChatList(); renderMessages();
    });
  }
  var instant = creatorAnswer(userText);
  if (instant) { instantReply(instant); return; }
  /* Open/search command: execute right away in a new tab */
  var cmd = parseCommand(userText);
  if (cmd) {
    var opened = openCommandTab(cmd);
    instantReply(commandReplyText(cmd, opened, lang),
      ['Understanding your request', (cmd.kind === 'search' ? 'Searching ' + cmd.siteName + ': ' + cmd.query : 'Opening ' + cmd.siteName), 'Done'],
      { linkCard: { title: cmd.title, url: cmd.url } });
    return;
  }
  /* Web search needs Agent mode */
  if (!agentOn() && needsSearch(userText)) {
    instantReply(localText(lang,
      'This needs a web search for live information, and Agent mode is off. Turn on Agent mode and I will search the web and answer with sources.',
      'Boss, is ke liye web search chahiye aur Agent mode band hai. Agent mode on kar dein, main web search karke sources ke sath jawab doon ga.',
      'اس کے لیے ویب تلاش چاہیے اور ایجنٹ موڈ بند ہے۔ ایجنٹ موڈ آن کر دیں۔'),
      [], { askAgentOn: true, pendingText: userText });
    return;
  }
  if (agentOn()) {
    var local = localAgentIntent(userText);
    if (local) { instantReply(local.text, local.steps); return; }
  }
  var typingMsg = { id: uid(), role: 'assistant', content: '', ts: Date.now(), steps: [] };
  var row = appendRow(typingMsg);
  setGenerating(true);
  var progress = agentOn() ? makeProgress(row) : null;
  if (!progress) row.querySelector('.msg-content').innerHTML = '<span class="typing"><span></span><span></span><span></span></span>';
  var sources = [];
  var extraContext = '';
  var pipeline = Promise.resolve();
  if (progress) {
    progress.active('Understanding your request…');
    pipeline = pipeline.then(function () {
      progress.done('Understanding your request');
      if ((state.data.memory || []).length) progress.done('Using your saved memory');
      if (userText.length > 220 || /\b(step by step|plan|phir|and then|first.*then)\b/i.test(userText))
        progress.done('Planning the steps');
    });
    if (needsSearch(userText)) {
      pipeline = pipeline.then(function () {
        progress.active('Searching the web…');
        return webSearch(userText).then(function (found) {
          sources = found;
          progress.done(found.length ? 'Searched the web (' + found.length + ' sources)' : 'Searched the web');
          extraContext += searchContext(found);
          if (!found.length) extraContext += '\nWeb search returned no results. Answer from your knowledge and say you could not verify live information.';
        });
      });
    }
    var prevFile = lastCodeFile(chat);
    if (prevFile && wantsCodeEdit(userText) && !userAskedCode(chat)) {
      pipeline = pipeline.then(function () { progress.done('Updating your file ' + prevFile.filename); });
      extraContext += '\nThe user wants a change to their existing file ' + prevFile.filename +
        '. Give the COMPLETE updated file in one fenced code block with the file name.\n```' + prevFile.lang + '\n' +
        prevFile.code.slice(0, 12000) + '\n```';
    } else if (userAskedCode(chat)) {
      pipeline = pipeline.then(function () { progress.active('Writing complete code file…'); });
    }
  }
  pipeline.then(function () {
    if (progress && !userAskedCode(chat)) progress.active('Writing your answer…');
    var msgs = buildApiMessages(chat, extraContext);
    return callAI(chat, function (ctrl) { state.abort = ctrl; }, msgs,
      { onProgress: progress ? function (label) { progress.active(label); } : null });
  }).then(function (result) {
    return completeReply(chat, result, row, function (ctrl) { state.abort = ctrl; }, 5, progress);
  }).then(function (text) {
    if (sources.length && text.indexOf('**Sources:**') === -1) text += sourcesFooter(sources);
    if (progress) {
      if (userAskedCode(chat)) progress.done('Code file ready');
      progress.finish('Done');
      typingMsg.steps = progress.steps; typingMsg.stepTimes = progress.times;
    }
    chat.messages.push(typingMsg); chat.updatedAt = Date.now(); autoTitle(chat);
    typewriter(row, typingMsg, text, function () {
      setGenerating(false); saveDataNow(); renderChatList(); renderMessages();
    });
  }).catch(function (err) {
    if (progress) progress.stop();
    setGenerating(false);
    if (err && (err.aborted || err.name === 'AbortError')) {
      typingMsg.content = 'Generation stopped.';
      chat.messages.push(typingMsg); saveDataNow(); renderMessages(); return;
    }
    if (err && (err.http === 429 || err.rateLimited)) {
      typingMsg.content = 'I tried several servers again and again but could not get a reply this time. Your message is saved — tap Retry and I will try again right away.';
      typingMsg.failed = true;
      chat.messages.push(typingMsg); chat.updatedAt = Date.now(); saveDataNow();
      renderMessages();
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
function sendMessage(text) {
  text = String(text || '').trim();
  if (!text || state.generating) return;
  var chat = activeChat() || createChat(false);
  var msg = { id: uid(), role: 'user', content: text, ts: Date.now() };
  chat.messages.push(msg); chat.updatedAt = Date.now(); autoTitle(chat);
  saveDataNow(); renderChatList();
  appendRow(msg);
  $('activeChatTitle').textContent = chat.title;
  if (detectImageRequest(text)) {
    var refusal = { id: uid(), role: 'assistant', content: '', ts: Date.now() };
    chat.messages.push(refusal); chat.updatedAt = Date.now(); saveDataNow();
    var rrow = appendRow(refusal); setGenerating(true);
    typewriter(rrow, refusal, imageRefusal(text), function () {
      setGenerating(false); saveDataNow(); renderChatList(); renderMessages();
    });
    return;
  }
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


/* ---------- Image requests (image generation removed) ---------- */
function detectImageRequest(text) {
  var t = String(text || '').trim();
  var low = t.toLowerCase();
  var patterns = [
    /^(?:please\s+)?(?:generate|create|make|draw|paint|design)\s+(?:an?\s+|the\s+)?(?:image|picture|photo|drawing|artwork|poster|logo)\b/i,
    /^(?:image|picture|photo|drawing)\s+(?:of|banao|bana|banado|bana\s+do)\b/i,
    /^(.+?)\s+(?:ki|ka|ke)?\s*(?:image|tasveer|photo|picture)\s+(?:banao|bana\s+do|banado|bana)$/i,
    /^(?:mujhe|mujhy|mere\s+liye|meray\s+liye)\s+(?:ek\s+)?(?:image|tasveer|photo|picture)\s+(?:banao|bana\s+do|banado|bana)\b/i,
    /^(?:tasveer|image|photo)\s+(?:banao|bana\s+do|banado)\b/i
  ];
  for (var i = 0; i < patterns.length; i++) if (patterns[i].test(t)) return t;
  if (/\b(image|tasveer|picture|photo)\b/.test(low) && /\b(banao|bana|generate|create|draw|make)\b/.test(low)) return t;
  return null;
}
function imageRefusal(text) {
  if (/[\u0600-\u06FF]/.test(String(text || '')))
    return 'معذرت، محب اے آئی میں تصویر بنانا دستیاب نہیں ہے۔ میں متن، کوڈ اور آئیڈیاز میں مدد کر سکتا ہوں۔';
  if (/\b(banao|bana|tasveer|mujhe|mujhy|mere|meray|ki|ka)\b/i.test(String(text || '')))
    return 'Sorry, Muhib AI mein image banana available nahi hai. Main text, code aur ideas mein madad kar sakta hoon.';
  return 'Sorry, image generation is not available in Muhib AI. I can help with text, code and ideas instead.';
}



/* ---------- Open / search commands (chat + call, new tab) ---------- */
var COMMAND_SITES = {
  youtube:   { name: 'YouTube', home: 'https://www.youtube.com/', search: 'https://www.youtube.com/results?search_query=' },
  google:    { name: 'Google', home: 'https://www.google.com/', search: 'https://www.google.com/search?q=' },
  instagram: { name: 'Instagram', home: 'https://www.instagram.com/', search: 'https://www.instagram.com/explore/search/keyword/?q=' },
  facebook:  { name: 'Facebook', home: 'https://www.facebook.com/', search: 'https://www.facebook.com/search/top?q=' },
  tiktok:    { name: 'TikTok', home: 'https://www.tiktok.com/', search: 'https://www.tiktok.com/search?q=' },
  whatsapp:  { name: 'WhatsApp Web', home: 'https://web.whatsapp.com/', search: null },
  gmail:     { name: 'Gmail', home: 'https://mail.google.com/', search: 'https://mail.google.com/mail/u/0/#search/' },
  maps:      { name: 'Google Maps', home: 'https://www.google.com/maps', search: 'https://www.google.com/maps/search/?api=1&query=' },
  wikipedia: { name: 'Wikipedia', home: 'https://en.wikipedia.org/', search: 'https://en.wikipedia.org/w/index.php?search=' },
  github:    { name: 'GitHub', home: 'https://github.com/', search: 'https://github.com/search?q=' },
  twitter:   { name: 'X (Twitter)', home: 'https://x.com/', search: 'https://x.com/search?q=' },
  x:         { name: 'X (Twitter)', home: 'https://x.com/', search: 'https://x.com/search?q=' },
  amazon:    { name: 'Amazon', home: 'https://www.amazon.com/', search: 'https://www.amazon.com/s?k=' },
  daraz:     { name: 'Daraz', home: 'https://www.daraz.pk/', search: 'https://www.daraz.pk/catalog/?q=' },
  chatgpt:   { name: 'ChatGPT', home: 'https://chatgpt.com/', search: null },
  spotify:   { name: 'Spotify', home: 'https://open.spotify.com/', search: 'https://open.spotify.com/search/' }
};
function cleanQuery(q) {
  return String(q || '').replace(/^(?:please|plz|bhai|boss)\s+/i, '')
    .replace(/\s+(?:please|plz|karo|kar do|kardo|karna|chalao|lagao|dikhao)\s*$/i, '')
    .replace(/^["'“”]+|["'“”]+$/g, '').trim();
}
function parseCommand(text) {
  var t = String(text || '').trim();
  if (!t || t.length > 300) return null;
  var low = t.toLowerCase();
  var siteNames = Object.keys(COMMAND_SITES).join('|');
  var m;
  /* directions: "directions to X" / "X ka rasta" */
  m = t.match(/^(?:please\s+)?(?:directions?\s+to|route\s+to|rasta\s+(?:batao\s+)?(?:to\s+)?)\s+(.+)$/i) ||
      t.match(/^(.+?)\s+(?:ka|ki)\s+(?:rasta|directions?)\s*(?:batao|dikhao)?$/i);
  if (m && cleanQuery(m[1])) {
    var dq = cleanQuery(m[1]);
    return { site: 'maps', siteName: 'Google Maps', query: dq, kind: 'directions',
      url: 'https://www.google.com/maps/dir/?api=1&destination=' + encodeURIComponent(dq),
      title: 'Directions to ' + dq };
  }
  /* "open youtube and search X" / "youtube kholo aur X search karo" */
  m = t.match(new RegExp('^(?:please\\s+)?(?:open|kholo|khol do|chalao|launch)\\s+(' + siteNames + ')(?:\\s+(?:and|aur|phir)\\s+(?:search|dhoondo|talash karo|find)\\s+(.+))?$', 'i')) ||
      t.match(new RegExp('^(' + siteNames + ')\\s+(?:kholo|khol do|open karo|chalao)(?:\\s+(?:aur|and|phir)\\s+(.+?)\\s+(?:search karo|dhoondo|talash karo|search))?$', 'i'));
  if (m) {
    var site1 = COMMAND_SITES[m[1].toLowerCase()];
    var q1 = m[2] ? cleanQuery(m[2]) : '';
    if (q1 && site1.search) return { site: m[1].toLowerCase(), siteName: site1.name, query: q1, kind: 'search',
      url: site1.search + encodeURIComponent(q1), title: site1.name + ': ' + q1 };
    return { site: m[1].toLowerCase(), siteName: site1.name, query: '', kind: 'open',
      url: site1.home, title: 'Open ' + site1.name };
  }
  /* "search X on youtube" / "youtube par X search karo" / "google par X dhoondo" */
  m = t.match(new RegExp('^(?:please\\s+)?(?:search|find|dhoondo|talash karo)\\s+(.+?)\\s+(?:on|in|par|pe)\\s+(' + siteNames + ')\\s*(?:karo)?$', 'i')) ||
      t.match(new RegExp('^(' + siteNames + ')\\s+(?:par|pe|mein|me|on)\\s+(.+?)\\s+(?:search karo|search|dhoondo|talash karo|find karo|chalao|lagao)$', 'i'));
  if (m) {
    var isSiteFirst = !!COMMAND_SITES[String(m[1]).toLowerCase()];
    var siteKey = (isSiteFirst ? m[1] : m[2]).toLowerCase();
    var query = cleanQuery(isSiteFirst ? m[2] : m[1]);
    var site2 = COMMAND_SITES[siteKey];
    if (query && site2) {
      if (site2.search) return { site: siteKey, siteName: site2.name, query: query, kind: 'search',
        url: site2.search + encodeURIComponent(query), title: site2.name + ': ' + query };
      return { site: siteKey, siteName: site2.name, query: query, kind: 'open', url: site2.home, title: 'Open ' + site2.name };
    }
  }
  /* "youtube par X" (short, call style) — only with a clear search verb missing is ambiguous, skip */
  /* generic search: "google karo X" / "search karo X" -> Google */
  m = t.match(/^(?:google\s+(?:karo|search karo)|search\s+karo|dhoondo|talash\s+karo)\s+(.+)$/i);
  if (m && cleanQuery(m[1])) {
    var gq = cleanQuery(m[1]);
    return { site: 'google', siteName: 'Google', query: gq, kind: 'search',
      url: COMMAND_SITES.google.search + encodeURIComponent(gq), title: 'Google: ' + gq };
  }
  /* open a domain: "open example.com" / "example.com kholo" */
  m = t.match(/^(?:please\s+)?(?:open|kholo|khol do|visit)\s+((?:https?:\/\/)?[\w-]+(?:\.[\w-]+)+(?:\/[^\s]*)?)$/i) ||
      t.match(/^((?:https?:\/\/)?[\w-]+(?:\.[\w-]+)+)\s+(?:kholo|khol do|open karo)$/i);
  if (m) {
    var dom = m[1].replace(/^https?:\/\//i, '');
    if (/^(localhost|127\.|192\.168\.|10\.|172\.(1[6-9]|2\d|3[01])\.)/.test(dom)) return null;
    return { site: 'web', siteName: dom, query: '', kind: 'open', url: 'https://' + dom, title: 'Open ' + dom };
  }
  return null;
}
function openCommandTab(cmd) {
  var win = null;
  try { win = window.open(cmd.url, '_blank', 'noopener,noreferrer'); } catch (e) {}
  return !!win;
}
function commandReplyText(cmd, opened, lang) {
  if (cmd.kind === 'search') {
    return localText(lang,
      (opened ? 'Done! I opened ' : 'Here is the link for ') + cmd.siteName + ' in a new tab and searched: "' + cmd.query + '".' + (opened ? '' : ' Tap the button below to open it.'),
      'Ho gaya Boss! ' + cmd.siteName + ' naye tab mein ' + (opened ? 'khol diya hai aur search kar diya hai' : 'ka link de diya hai, neeche button dabayein') + ': "' + cmd.query + '".',
      'ہو گیا! ' + cmd.siteName + ' نئے ٹیب میں کھول دیا اور تلاش کیا: "' + cmd.query + '"۔');
  }
  if (cmd.kind === 'directions') {
    return localText(lang,
      (opened ? 'Done! I opened directions to ' : 'Here are directions to ') + cmd.query + ' in a new tab.' + (opened ? '' : ' Tap the button below.'),
      'Ho gaya Boss! ' + cmd.query + ' ka rasta naye tab mein ' + (opened ? 'khol diya hai.' : 'de diya hai, neeche button dabayein.'),
      'ہو گیا! ' + cmd.query + ' کا راستہ کھول دیا۔');
  }
  return localText(lang,
    (opened ? 'Done! I opened ' : 'Here is the link for ') + cmd.siteName + ' in a new tab.' + (opened ? '' : ' Tap the button below to open it.'),
    'Ho gaya Boss! ' + cmd.siteName + ' naye tab mein ' + (opened ? 'khol diya hai.' : 'ka link de diya hai, neeche button dabayein.'),
    'ہو گیا! ' + cmd.siteName + ' نئے ٹیب میں کھول دیا۔');
}


/* ---------- Agent tools: memory, tasks, calculator, search, files ---------- */
function agentOn() { return state.data.settings.agentMode !== false; }
function updateAgentToggle() {
  var b = $('agentToggleBtn'); if (!b) return;
  b.classList.toggle('active', agentOn());
  b.setAttribute('aria-pressed', agentOn() ? 'true' : 'false');
  var lbl = b.querySelector('span'); if (lbl) lbl.textContent = agentOn() ? 'Agent On' : 'Agent Off';
}
function isRomanUrdu(t) {
  return /\b(bhai|kya|hai|hain|mujhe|mujhy|aap|tum|karo|kar|banao|batao|chahiye|nahi|nhi|hoon|mera|meri|yeh|ye|woh|wo|kab|kyun|kaise|kese|kitna|kitne|aaj|kal|abhi|phir|aur|or|lekin|theek|acha|shukriya|yaad|rakho|likho|samjhao)\b/i.test(String(t || ''));
}
function replyLang(t) {
  if (/[\u0600-\u06FF]/.test(String(t || ''))) return 'ur-script';
  if (isRomanUrdu(t)) return 'roman';
  return 'en';
}
function localText(lang, en, roman, urdu) {
  return lang === 'ur-script' ? urdu : lang === 'roman' ? roman : en;
}

/* Memory */
function saveMemory(text) {
  text = String(text || '').trim().replace(/\s+/g, ' ').slice(0, 300);
  if (!text) return null;
  if (!Array.isArray(state.data.memory)) state.data.memory = [];
  var exists = state.data.memory.some(function (m) { return m.text.toLowerCase() === text.toLowerCase(); });
  if (!exists) {
    state.data.memory.push({ id: uid(), text: text, ts: Date.now() });
    if (state.data.memory.length > 50) state.data.memory = state.data.memory.slice(-50);
    saveDataNow();
  }
  return text;
}
function deleteMemory(id) {
  state.data.memory = (state.data.memory || []).filter(function (m) { return m.id !== id; });
  saveDataNow(); renderAgentPanel();
}

/* Tasks & reminders */
function addTask(text, dueMs) {
  text = String(text || '').trim().slice(0, 200);
  if (!text) return null;
  if (!Array.isArray(state.data.tasks)) state.data.tasks = [];
  var task = { id: uid(), text: text, done: false, ts: Date.now(), due: dueMs || null };
  state.data.tasks.push(task); saveDataNow(); renderAgentPanel();
  if (dueMs && dueMs > Date.now()) scheduleReminder(task);
  return task;
}
function scheduleReminder(task) {
  var wait = Math.min(task.due - Date.now(), 2147483000);
  if (wait <= 0) return;
  setTimeout(function () {
    toast('Reminder: ' + task.text);
    if (window.Notification && Notification.permission === 'granted') {
      try { new Notification('Muhib AI Reminder', { body: task.text }); } catch (e) {}
    }
  }, wait);
}
function renderAgentPanel() {
  var tl = $('taskList'), ml = $('memoryList');
  if (tl) {
    var tasks = state.data.tasks || [];
    tl.innerHTML = tasks.length ? tasks.slice().reverse().map(function (t) {
      return '<div class="panel-item' + (t.done ? ' done' : '') + '">' +
        '<label><input type="checkbox" data-task-toggle="' + t.id + '"' + (t.done ? ' checked' : '') + '> <span>' + esc(t.text) + '</span></label>' +
        (t.due && !t.done ? '<small>' + esc(new Date(t.due).toLocaleString()) + '</small>' : '') +
        '<button class="mini-btn" type="button" data-task-delete="' + t.id + '" aria-label="Delete task">' + SVG.trash + '</button></div>';
    }).join('') : '<p class="small-note">No tasks yet. Ask Muhib AI: "Add task buy milk" or "Remind me in 10 minutes to drink water".</p>';
  }
  if (ml) {
    var mem = state.data.memory || [];
    ml.innerHTML = mem.length ? mem.slice().reverse().map(function (m) {
      return '<div class="panel-item"><span>' + esc(m.text) + '</span>' +
        '<button class="mini-btn" type="button" data-memory-delete="' + m.id + '" aria-label="Delete memory">' + SVG.trash + '</button></div>';
    }).join('') : '<p class="small-note">Nothing remembered yet. Say "Remember that my name is ..." and Muhib AI will keep it here.</p>';
  }
}

/* Calculator + units (safe, local) */
function safeCalc(expr) {
  var e = String(expr || '').replace(/,/g, '').replace(/×/g, '*').replace(/÷/g, '/')
    .replace(/\^/g, '**').replace(/(\d+(?:\.\d+)?)\s*%/g, '($1/100)');
  if (!/^[\d\s+\-*/().%*]+$/.test(e) || !/\d/.test(e) || !/[+\-*/]/.test(e)) return null;
  try {
    var val = Function('"use strict"; return (' + e + ');')();
    if (typeof val !== 'number' || !isFinite(val)) return null;
    return Math.round(val * 1e10) / 1e10;
  } catch (err) { return null; }
}
var UNIT_CONV = {
  'km->miles': 0.621371, 'miles->km': 1.60934, 'kg->pounds': 2.20462, 'pounds->kg': 0.453592,
  'meters->feet': 3.28084, 'feet->meters': 0.3048, 'cm->inches': 0.393701, 'inches->cm': 2.54,
  'liters->gallons': 0.219969, 'gallons->liters': 4.54609, 'grams->ounces': 0.035274, 'ounces->grams': 28.3495
};
function unitConvert(text) {
  var m = String(text || '').toLowerCase().match(/(-?\d+(?:\.\d+)?)\s*(km|kilometers?|miles?|kg|kilograms?|pounds?|lbs?|meters?|metres?|feet|ft|cm|inches|inch|liters?|litres?|gallons?|grams?|ounces?|oz)\s+(?:to|in|mein|me)\s+(km|kilometers?|miles?|kg|kilograms?|pounds?|lbs?|meters?|metres?|feet|ft|cm|inches|inch|liters?|litres?|gallons?|grams?|ounces?|oz)\b/);
  if (!m) return null;
  function norm(u) {
    if (/^km|kilometer/.test(u)) return 'km';
    if (/^mile/.test(u)) return 'miles';
    if (/^kg|kilogram/.test(u)) return 'kg';
    if (/^pound|^lb/.test(u)) return 'pounds';
    if (/^meter|^metre/.test(u)) return 'meters';
    if (/^feet|^ft/.test(u)) return 'feet';
    if (/^cm/.test(u)) return 'cm';
    if (/^inch/.test(u)) return 'inches';
    if (/^liter|^litre/.test(u)) return 'liters';
    if (/^gallon/.test(u)) return 'gallons';
    if (/^gram/.test(u)) return 'grams';
    return 'ounces';
  }
  var from = norm(m[2]), to = norm(m[3]);
  if (from === to) return m[1] + ' ' + from + ' = ' + m[1] + ' ' + to;
  var factor = UNIT_CONV[from + '->' + to];
  if (!factor) return null;
  var result = Math.round(parseFloat(m[1]) * factor * 10000) / 10000;
  return m[1] + ' ' + from + ' = ' + result + ' ' + to;
}
function celsiusFahrenheit(text) {
  var m = String(text || '').match(/(-?\d+(?:\.\d+)?)\s*(?:°\s*)?(celsius|fahrenheit|c|f)\s+(?:to|in)\s+(celsius|fahrenheit|c|f)\b/i);
  if (!m) return null;
  var v = parseFloat(m[1]), from = m[2].toLowerCase().charAt(0), to = m[3].toLowerCase().charAt(0);
  if (from === to) return v + '°' + from.toUpperCase();
  var r = from === 'c' ? v * 9 / 5 + 32 : (v - 32) * 5 / 9;
  return v + '°' + from.toUpperCase() + ' = ' + (Math.round(r * 100) / 100) + '°' + to.toUpperCase();
}

/* Local agent intents — instant, no API needed. Returns {text, steps} or null. */
function localAgentIntent(text) {
  var t = String(text || '').trim();
  var lang = replyLang(t);
  var m;
  /* Remember */
  m = t.match(/^(?:please\s+)?remember(?:\s+that)?\s+(.+)$/i) ||
      t.match(/^(?:yaad\s+rakho|yaad\s+rakhna|note\s+kar\s+lo|note\s+karo)(?:\s+ke)?\s+(.+)$/i) ||
      t.match(/^(.+?)\s+yaad\s+rakho\.?$/i);
  if (m && !/^(what|kya)\b/i.test(t)) {
    var saved = saveMemory(m[1].replace(/\.$/, ''));
    if (saved) return { steps: ['Saved to memory'], text: localText(lang,
      'Done. I will remember: ' + saved,
      'Ho gaya Boss. Yaad rakh liya: ' + saved,
      'ہو گیا۔ یاد رکھ لیا: ' + saved) };
  }
  /* Recall memory */
  if (/\b(what do you remember|what have you remembered|meri memory|kya yaad hai|tumhein kya yaad|aap ko kya yaad)\b/i.test(t)) {
    var mem = state.data.memory || [];
    return { steps: ['Checked memory'], text: mem.length
      ? localText(lang, 'Here is what I remember about you:\n', 'Boss, mujhe ye yaad hai:\n', 'مجھے یہ یاد ہے:\n') +
        mem.map(function (x, i) { return (i + 1) + '. ' + x.text; }).join('\n')
      : localText(lang, 'I have not saved any memory yet. Say "Remember that ..." and I will keep it.',
          'Abhi kuch yaad nahi rakha. "Yaad rakho ke ..." kahen, main save kar loon ga.',
          'ابھی کچھ یاد نہیں رکھا۔') };
  }
  /* Forget */
  if (/\b(forget everything|clear memory|memory clear|sab bhool jao|sari memory delete)\b/i.test(t)) {
    state.data.memory = []; saveDataNow(); renderAgentPanel();
    return { steps: ['Cleared memory'], text: localText(lang, 'Done. All saved memory is cleared.', 'Ho gaya Boss, sari memory clear kar di.', 'ہو گیا، ساری یادداشت صاف کر دی۔') };
  }
  /* Reminder with time */
  m = t.match(/remind me (?:in|after)\s+(\d+)\s*(minutes?|mins?|hours?|hrs?|seconds?|secs?)\s+(?:to\s+)?(.+)$/i) ||
      t.match(/(\d+)\s*(minutes?|mins?|hours?|ghantay|ghante)\s+(?:baad|bad)\s+(?:yaad\s+dilana|reminder)\s*(?:ke\s+)?(.+)$/i);
  if (m) {
    var n = parseInt(m[1], 10), unit = m[2].toLowerCase();
    var ms = n * (/hour|ghant/.test(unit) ? 3600000 : /sec/.test(unit) ? 1000 : 60000);
    var task = addTask(m[3].replace(/\.$/, ''), Date.now() + ms);
    if (window.Notification && Notification.permission === 'default') {
      try { Notification.requestPermission(); } catch (e) {}
    }
    return { steps: ['Created reminder', 'Added to tasks'], text: localText(lang,
      'Done. I will remind you in ' + n + ' ' + unit + ': ' + task.text,
      'Ho gaya Boss. ' + n + ' ' + unit + ' baad yaad dila doon ga: ' + task.text,
      'ہو گیا۔ یاد دلا دوں گا: ' + task.text) };
  }
  /* Add task */
  m = t.match(/^(?:add\s+(?:a\s+)?task|new\s+task|task\s+banao|task\s+add\s+karo)\s*[:\-]?\s*(.+)$/i) ||
      t.match(/^remind me to\s+(.+)$/i);
  if (m) {
    var tk = addTask(m[1].replace(/\.$/, ''));
    return { steps: ['Added to tasks'], text: localText(lang,
      'Task added: ' + tk.text + '. Open Tasks & Memory to see your list.',
      'Task add ho gaya Boss: ' + tk.text,
      'ٹاسک شامل ہو گیا: ' + tk.text) };
  }
  /* List tasks */
  if (/\b(show|list|mere|my)\b.*\btasks?\b/i.test(t) || /\btasks?\s+(dikhao|batao|list)\b/i.test(t)) {
    var tasks = (state.data.tasks || []).filter(function (x) { return !x.done; });
    return { steps: ['Checked tasks'], text: tasks.length
      ? localText(lang, 'Your pending tasks:\n', 'Boss, aap ke pending tasks:\n', 'آپ کے ٹاسک:\n') +
        tasks.map(function (x, i) { return (i + 1) + '. ' + x.text; }).join('\n')
      : localText(lang, 'You have no pending tasks. Well done!', 'Boss, koi pending task nahi hai.', 'کوئی ٹاسک باقی نہیں۔') };
  }
  /* Date / time */
  if (/\b(what(?:'s| is) (?:the )?(?:date|day|time)|aaj (?:ki )?(?:date|tareekh)|abhi (?:kya )?time|time kya|date kya)\b/i.test(t)) {
    var now = new Date();
    return { steps: ['Checked date and time'], text: localText(lang,
      'It is ' + now.toLocaleString([], { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric', hour: 'numeric', minute: '2-digit' }) + '.',
      'Boss, aaj ' + now.toLocaleDateString([], { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' }) + ' hai, time ' + now.toLocaleTimeString([], { hour: 'numeric', minute: '2-digit' }) + ' hai.',
      'آج ' + now.toLocaleDateString() + ' ہے۔') };
  }
  /* Unit / temperature */
  var conv = unitConvert(t) || celsiusFahrenheit(t);
  if (conv) return { steps: ['Converted units'], text: conv };
  /* Calculator */
  m = t.match(/(?:calculate|calc|compute|hisab karo|hisaab karo)\s*[:\-]?\s*([\d\s+\-*/().%×÷^,]+)/i);
  var expr = m ? m[1] : (/^[\d\s+\-*/().%×÷^,]+[=?]?$/.test(t) ? t.replace(/[=?]\s*$/, '') : null);
  if (expr) {
    var val = safeCalc(expr);
    if (val !== null) return { steps: ['Calculated'], text: expr.trim() + ' = ' + val };
  }
  return null;
}

/* Web search tool (free, keyless, CORS-open) */
function needsSearch(text) {
  var t = String(text || '').toLowerCase();
  return /\b(search|look up|lookup|find online|latest|news|today|current|currently|price|rate|weather|score|who won|breaking|headline|aaj ki|khabar|taza|abhi ka|dollar|gold price|petrol|cricket score)\b/.test(t) ||
    /\b(who is the (?:current|new)|when (?:is|was|did)|what happened)\b/.test(t);
}
function fetchJSON(url, timeoutMs) {
  var ctrl = (typeof AbortController !== 'undefined') ? new AbortController() : null;
  var timer = setTimeout(function () { if (ctrl) { try { ctrl.abort(); } catch (e) {} } }, timeoutMs || 9000);
  var opts = {}; if (ctrl) opts.signal = ctrl.signal;
  return fetch(url, opts).then(function (r) {
    clearTimeout(timer);
    if (!r.ok) throw new Error('http ' + r.status);
    return r.json();
  }).catch(function (e) { clearTimeout(timer); throw e; });
}
function stripTags(s) {
  return String(s || '').replace(/<[^>]*>/g, '').replace(/&quot;/g, '"').replace(/&#0?39;/g, "'").replace(/&amp;/g, '&').replace(/\s+/g, ' ').trim();
}
function webSearch(query) {
  var q = encodeURIComponent(query);
  var sources = [];
  var ddg = fetchJSON('https://api.duckduckgo.com/?q=' + q + '&format=json&no_html=1&skip_disambig=1', 9000)
    .then(function (d) {
      if (d.AbstractText) sources.push({ title: d.Heading || query, url: d.AbstractURL || 'https://duckduckgo.com/?q=' + q, snippet: d.AbstractText });
      (d.RelatedTopics || []).slice(0, 4).forEach(function (r) {
        if (r.Text && r.FirstURL) sources.push({ title: r.Text.split(' - ')[0].slice(0, 80), url: r.FirstURL, snippet: r.Text });
      });
    }).catch(function () {});
  var wiki = fetchJSON('https://en.wikipedia.org/w/api.php?action=query&list=search&srlimit=4&srsearch=' + q + '&format=json&origin=*', 9000)
    .then(function (d) {
      ((d.query && d.query.search) || []).forEach(function (r) {
        sources.push({ title: r.title, url: 'https://en.wikipedia.org/wiki/' + encodeURIComponent(r.title.replace(/ /g, '_')), snippet: stripTags(r.snippet) });
      });
    }).catch(function () {});
  return Promise.all([ddg, wiki]).then(function () {
    var seen = {}, out = [];
    sources.forEach(function (s) {
      if (!s.snippet || seen[s.url]) return;
      seen[s.url] = 1; out.push(s);
    });
    return out.slice(0, 6);
  });
}
function searchContext(sources) {
  if (!sources.length) return '';
  return 'WEB SEARCH RESULTS (answer from these, cite as [1], [2]...):\n' + sources.map(function (s, i) {
    return '[' + (i + 1) + '] ' + s.title + ' — ' + s.snippet + ' (' + s.url + ')';
  }).join('\n');
}
function sourcesFooter(sources) {
  if (!sources.length) return '';
  return '\n\n**Sources:**\n' + sources.map(function (s, i) {
    return (i + 1) + '. [' + s.title + '](' + s.url + ')';
  }).join('\n');
}

/* Last code file in chat (code agent iteration) */
function lastCodeFile(chat) {
  for (var i = chat.messages.length - 1; i >= 0; i--) {
    if (chat.messages[i].role !== 'assistant') continue;
    var arts = extractArtifacts(chat.messages[i].content);
    if (arts.length) return arts[arts.length - 1];
  }
  return null;
}
function wantsCodeEdit(text) {
  return /\b(fix|improve|change|update|add|remove|make it|is mein|isme|theek karo|badlo|behtar)\b/i.test(String(text || ''));
}

/* Agent steps live UI — real-time progress points with elapsed time */
function stepsHTMLLive(steps, times, activeLabel, startedAt) {
  var html = '<div class="agent-steps"><div class="agent-steps-head">Working on it' +
    (startedAt ? ' · ' + Math.max(0, Math.round((Date.now() - startedAt) / 1000)) + 's' : '') + '</div>';
  html += steps.map(function (st, i) {
    return '<div class="agent-step done"><span class="step-check">' + SVG.check + '</span>' +
      '<span class="step-label">' + esc(st) + '</span>' +
      (times && times[i] ? '<span class="step-time">' + esc(times[i]) + '</span>' : '') + '</div>';
  }).join('');
  if (activeLabel) html += '<div class="agent-step active"><span class="step-spin"></span><span class="step-label">' + esc(activeLabel) + '</span></div>';
  html += '</div>';
  return html;
}
function renderStepsLive(row, steps, activeLabel, times, startedAt) {
  var el = row.querySelector('.msg-content'); if (!el) return;
  el.innerHTML = stepsHTMLLive(steps, times || [], activeLabel, startedAt);
  scrollToBottom();
}
function makeProgress(row) {
  var steps = [], times = [], startedAt = Date.now(), active = '', timer = null;
  function fmt(ms) { return (Math.round(ms / 100) / 10) + 's'; }
  function draw() { renderStepsLive(row, steps, active, times, startedAt); }
  timer = setInterval(function () { if (active) draw(); }, 1000);
  return {
    steps: steps, times: times, startedAt: startedAt,
    active: function (label) { active = label; draw(); },
    done: function (label) {
      steps.push(label); times.push(fmt(Date.now() - startedAt)); active = ''; draw();
    },
    finish: function (label) {
      if (label) { steps.push(label); times.push(fmt(Date.now() - startedAt)); }
      active = ''; clearInterval(timer); draw();
    },
    stop: function () { active = ''; clearInterval(timer); }
  };
}

/* ---------- Live voice call ---------- */
var callState = { active: false, muted: false, speaker: true, lang: 'en-US', recog: null,
  busy: false, listening: false, speaking: false, session: 0, timer: null, startedAt: 0,
  silenceTimer: null, noSpeechCount: 0, interimLine: null, micState: 'unknown', greeted: false,
  wantListen: false, finalText: '', micStream: null, micAsked: false };
function callStatus(text, mode) {
  var el = $('callStatus'); if (el) el.textContent = text;
  var wave = $('callWave');
  if (wave) wave.className = 'call-wave' + (mode ? ' ' + mode : '');
  var av = $('callAvatar');
  if (av) av.className = 'call-avatar' + (mode ? ' ' + mode : '');
}
function callTranscript(who, text) {
  var box = $('callTranscript'); if (!box) return;
  var line = document.createElement('div');
  line.className = 'call-line ' + who;
  line.innerHTML = '<strong>' + (who === 'user' ? 'You' : 'Muhib AI') + ':</strong> ' + esc(text);
  box.appendChild(line);
  while (box.children.length > 8) box.removeChild(box.firstChild);
  box.scrollTop = box.scrollHeight;
  return line;
}
function callInterim(text) {
  var box = $('callTranscript'); if (!box) return;
  if (!callState.interimLine || !box.contains(callState.interimLine)) {
    callState.interimLine = document.createElement('div');
    callState.interimLine.className = 'call-line user interim';
    box.appendChild(callState.interimLine);
  }
  callState.interimLine.innerHTML = '<strong>You:</strong> ' + esc(text);
  box.scrollTop = box.scrollHeight;
}
function clearCallInterim() {
  if (callState.interimLine && callState.interimLine.parentNode)
    callState.interimLine.parentNode.removeChild(callState.interimLine);
  callState.interimLine = null;
}
function pickVoice(lang) {
  if (!window.speechSynthesis || !window.speechSynthesis.getVoices) return null;
  var voices = window.speechSynthesis.getVoices() || [];
  var prefix = lang.slice(0, 2).toLowerCase();
  var match = voices.filter(function (v) { return String(v.lang || '').toLowerCase().indexOf(prefix) === 0; });
  if (!match.length && prefix === 'ur') match = voices.filter(function (v) { return /hindi|urdu/i.test(v.name); });
  if (!match.length) return null;
  match.sort(function (a, b) {
    function score(v) { return (/google/i.test(v.name) ? 2 : 0) + (/natural|neural/i.test(v.name) ? 1 : 0); }
    return score(b) - score(a);
  });
  return match[0];
}
if (window.speechSynthesis && window.speechSynthesis.addEventListener) {
  try { window.speechSynthesis.addEventListener('voiceschanged', function () {}); } catch (e) {}
}

/* ---------- Real AI voice (natural neural voice, browser voice only as fallback) ---------- */
var AI_VOICES = {
  warm:    { label: 'Muhib AI Warm (Female)', code: 'af_heart' },
  male:    { label: 'Muhib AI Deep (Male)', code: 'am_michael' },
  british: { label: 'Muhib AI British (Female)', code: 'bf_emma' },
  urdu:    { label: 'Muhib AI Urdu', code: 'ur' }
};
var voiceState = { token: 0, audio: null, speaking: false, unlocked: false, lastFallback: false };
/* Unlock audio inside the user's tap so later AI-voice playback is allowed. */
function unlockAudio() {
  try {
    if (!voiceState.audio) {
      voiceState.audio = new Audio();
      voiceState.audio.preload = 'auto';
      try { voiceState.audio.setAttribute('referrerpolicy', 'no-referrer'); } catch (e) {}
    }
    if (!voiceState.unlocked) {
      voiceState.audio.src = 'data:audio/wav;base64,UklGRiQAAABXQVZFZm10IBAAAAABAAEAQB8AAEAfAAABAAgAZGF0YQAAAAA=';
      var p = voiceState.audio.play();
      if (p && p.then) p.then(function () { voiceState.unlocked = true; }).catch(function () {});
      else voiceState.unlocked = true;
    }
    var AC = window.AudioContext || window.webkitAudioContext;
    if (AC) {
      if (!voiceState.ctx) voiceState.ctx = new AC();
      if (voiceState.ctx.state === 'suspended') voiceState.ctx.resume();
    }
    if (window.speechSynthesis && window.speechSynthesis.resume) window.speechSynthesis.resume();
  } catch (e) {}
}
function cleanSpeechText(text) {
  return String(text || '')
    .replace(/```[\s\S]*?```/g, ' code file ')
    .replace(/\[([^\]]+)\]\([^)]+\)/g, '$1')
    .replace(/[#>*`_|\[\]()]/g, ' ')
    .replace(/\s+/g, ' ').trim();
}
function speechChunks(text, maxLen) {
  var clean = cleanSpeechText(text).slice(0, 1400);
  if (!clean) return [];
  var parts = clean.match(/[^.!?؟۔]+[.!?؟۔]*/g) || [clean];
  var chunks = [], cur = '';
  parts.forEach(function (part) {
    part = part.trim(); if (!part) return;
    while (part.length > maxLen) {
      if (cur) { chunks.push(cur); cur = ''; }
      chunks.push(part.slice(0, maxLen)); part = part.slice(maxLen);
    }
    if ((cur + ' ' + part).trim().length > maxLen) { if (cur) chunks.push(cur); cur = part; }
    else cur = (cur + ' ' + part).trim();
  });
  if (cur) chunks.push(cur);
  return chunks;
}
function wantsUrduVoice(text, lang) {
  if (state.data.settings.voice === 'urdu') return true;
  if (lang === 'ur-PK') return true;
  if (/[\u0600-\u06FF]/.test(String(text || ''))) return true;
  return isRomanUrdu(text);
}
/* Natural neural voice service (free, keyless).
   IMPORTANT: this service returns 403 "Forbidden embedding" when the request
   carries our site's Referer, so every fetch uses referrerPolicy:'no-referrer'
   and the audio is downloaded as a blob (an <audio src> would send Referer
   and also get 403). Verified live with our GitHub Pages origin. */
function neuralVoiceBlobURL(text, voiceCode) {
  var base = 'https://pendrokar-kokoro-tts.hf.space';
  var ctrl = (typeof AbortController !== 'undefined') ? new AbortController() : null;
  var timer = setTimeout(function () { if (ctrl) { try { ctrl.abort(); } catch (e) {} } }, 16000);
  function opts(extra) {
    var o = { referrerPolicy: 'no-referrer' };
    if (ctrl) o.signal = ctrl.signal;
    if (extra) for (var k in extra) o[k] = extra[k];
    return o;
  }
  return fetch(base + '/gradio_api/call/predict', opts({ method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ data: [text, voiceCode, 1] }) }))
    .then(function (r) { if (!r.ok) throw new Error('voice http ' + r.status); return r.json(); })
    .then(function (j) {
      if (!j.event_id) throw new Error('voice no event');
      return fetch(base + '/gradio_api/call/predict/' + j.event_id, opts());
    })
    .then(function (r) { if (!r.ok) throw new Error('voice http ' + r.status); return r.text(); })
    .then(function (txt) {
      var m = txt.match(/"url":\s*"([^"]+)"/);
      if (!m) throw new Error('voice failed');
      return fetch(m[1], opts());
    })
    .then(function (r) { if (!r.ok) throw new Error('voice audio ' + r.status); return r.blob(); })
    .then(function (blob) {
      clearTimeout(timer);
      if (!blob || blob.size < 1000) throw new Error('voice empty');
      return URL.createObjectURL(blob);
    })
    .catch(function (e) { clearTimeout(timer); throw e; });
}
/* Urdu voice: Roman Urdu is first converted to Urdu script (correct
   pronunciation), then spoken by a natural Urdu voice service.
   The old backup voice service started returning "API key required"
   (verified live 2026-12-23), so it was replaced. */
var urduScriptCache = {};
function toUrduScript(text) {
  var clean = String(text || '').trim();
  if (!clean || /[\u0600-\u06FF]/.test(clean)) return Promise.resolve(clean);
  if (urduScriptCache[clean]) return Promise.resolve(urduScriptCache[clean]);
  var url = 'https://translate.googleapis.com/translate_a/single?client=gtx&sl=auto&tl=ur&dt=t&q=' +
    encodeURIComponent(clean);
  return fetchJSON(url, 6000).then(function (d) {
    var out = '';
    if (d && d[0]) d[0].forEach(function (seg) { if (seg && seg[0]) out += seg[0]; });
    out = out.trim();
    if (out && /[\u0600-\u06FF]/.test(out)) { urduScriptCache[clean] = out; return out; }
    return clean;
  }).catch(function () { return clean; });
}
/* Natural voice service: create audio, poll until ready, return MP3 URL.
   CORS is open (verified live with our origin); audio plays directly. */
function voiceServiceURL(text, voice) {
  var ctrl = (typeof AbortController !== 'undefined') ? new AbortController() : null;
  var timer = setTimeout(function () { if (ctrl) { try { ctrl.abort(); } catch (e) {} } }, 14000);
  function opts(extra) {
    var o = {}; if (ctrl) o.signal = ctrl.signal;
    if (extra) for (var k in extra) o[k] = extra[k];
    return o;
  }
  function poll(id, tries) {
    return fetch('https://api.soundoftext.com/sounds/' + id, opts())
      .then(function (r) { if (!r.ok) throw new Error('voice http ' + r.status); return r.json(); })
      .then(function (d) {
        if (d && d.status === 'Done' && d.location) return d.location;
        if (d && d.status === 'Error') throw new Error('voice failed');
        if (tries <= 0) throw new Error('voice timeout');
        return new Promise(function (res) { setTimeout(res, 350); })
          .then(function () { return poll(id, tries - 1); });
      });
  }
  return fetch('https://api.soundoftext.com/sounds', opts({ method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ engine: 'Google', data: { text: text, voice: voice } }) }))
    .then(function (r) { if (!r.ok) throw new Error('voice http ' + r.status); return r.json(); })
    .then(function (d) {
      if (!d || !d.id) throw new Error('voice failed');
      return poll(d.id, 24);
    })
    .then(function (url) { clearTimeout(timer); return url; })
    .catch(function (e) { clearTimeout(timer); throw e; });
}
function urduVoiceURL(text) {
  return toUrduScript(text).then(function (script) {
    return voiceServiceURL(script, 'ur');
  });
}
function playAudioURL(url, token) {
  return new Promise(function (resolve, reject) {
    if (token !== voiceState.token) { resolve(false); return; }
    if (!voiceState.audio) unlockAudio();
    var audio = voiceState.audio || new Audio();
    voiceState.audio = audio;
    var done = false;
    var safety = null;
    function cleanup() {
      audio.onended = null; audio.onerror = null;
      if (safety) clearTimeout(safety);
      if (url && url.indexOf('blob:') === 0) { try { URL.revokeObjectURL(url); } catch (e) {} }
    }
    function finish(ok) { if (!done) { done = true; cleanup(); resolve(ok); } }
    function fail(e) { if (!done) { done = true; cleanup(); reject(e || new Error('audio error')); } }
    audio.onended = function () { finish(true); };
    audio.onerror = function () { fail(new Error('audio error')); };
    try { audio.pause(); } catch (e) {}
    audio.src = url;
    audio.volume = 1;
    var p;
    try { p = audio.play(); } catch (e) { fail(e); return; }
    if (p && p.catch) p.catch(fail);
    safety = setTimeout(function () { finish(true); }, 90000);
  });
}
function stopAIVoice() {
  voiceState.token++;
  voiceState.speaking = false;
  if (voiceState.audio) {
    try { voiceState.audio.pause(); voiceState.audio.removeAttribute('src'); voiceState.audio.load(); } catch (e) {}
  }
  if (window.speechSynthesis) window.speechSynthesis.cancel();
}
/* Speak with real AI voice. Always talks: AI voice -> backup voice -> browser voice.
   onFallback (optional) is called once if a backup had to be used. */
function aiSpeak(text, lang, done, onFallback) {
  var token = ++voiceState.token;
  var finished = false, fallbackNoted = false;
  voiceState.lastFallback = false;
  function finish() {
    if (finished) return; finished = true;
    if (token === voiceState.token) voiceState.speaking = false;
    if (done) done();
  }
  function noteFallback() {
    voiceState.lastFallback = true;
    if (!fallbackNoted) { fallbackNoted = true; if (onFallback) try { onFallback(); } catch (e) {} }
  }
  var urdu = wantsUrduVoice(text, lang);
  /* First chunk short so speaking starts fast; rest prefetched while playing. */
  var chunks = speechChunks(text, urdu ? 150 : 220);
  if (!chunks.length) { finish(); return; }
  voiceState.speaking = true;
  var voiceCode = (AI_VOICES[state.data.settings.voice] || AI_VOICES.warm).code;
  var prepared = {};
  function prepare(i) {
    if (i >= chunks.length || prepared[i]) return prepared[i];
    var chunk = chunks[i];
    var promise;
    if (urdu) {
      promise = urduVoiceURL(chunk).catch(function () { return null; });
    } else {
      promise = neuralVoiceBlobURL(chunk, voiceCode === 'ur' ? 'af_heart' : voiceCode)
        .catch(function () {
          noteFallback();
          return voiceServiceURL(chunk, state.data.settings.voice === 'british' ? 'en-GB' : 'en-US')
            .catch(function () { return null; });
        });
    }
    prepared[i] = promise;
    return promise;
  }
  function speakChunk(i) {
    if (token !== voiceState.token || i >= chunks.length) { finish(); return; }
    prepare(i); prepare(i + 1); /* prefetch next while this one plays */
    prepared[i].then(function (url) {
      if (token !== voiceState.token) { finish(); return; }
      if (!url) {
        noteFallback();
        browserSpeak(chunks[i], urdu ? 'ur-PK' : 'en-US', function () { speakChunk(i + 1); });
        return;
      }
      playAudioURL(url, token).then(function () { speakChunk(i + 1); })
        .catch(function () {
          if (token !== voiceState.token) { finish(); return; }
          noteFallback();
          browserSpeak(chunks[i], urdu ? 'ur-PK' : 'en-US', function () { speakChunk(i + 1); });
        });
    });
  }
  speakChunk(0);
}
function testVoice(lang, done) {
  unlockAudio();
  var urdu = lang === 'ur-PK' || (state.data.settings.voice === 'urdu');
  var sample = urdu
    ? 'السلام علیکم! میں محب اے آئی ہوں۔ یہ میری آواز ہے، میں بات کرنے کے لیے تیار ہوں۔'
    : 'Hello! I am Muhib AI. This is my voice. I am ready to talk with you.';
  aiSpeak(sample, urdu ? 'ur-PK' : 'en-US', done || function () {});
}
function browserSpeak(text, lang, done) {
  if (!window.speechSynthesis) { if (done) done(); return; }
  var u = new SpeechSynthesisUtterance(text);
  u.lang = lang || 'en-US';
  var voice = pickVoice(u.lang);
  if (voice) u.voice = voice;
  u.rate = 1.02;
  var finished = false;
  function finish() { if (!finished) { finished = true; if (done) done(); } }
  u.onend = finish; u.onerror = finish;
  try { window.speechSynthesis.cancel(); window.speechSynthesis.resume(); } catch (e) {}
  window.speechSynthesis.speak(u);
  setTimeout(finish, Math.min(30000, 3000 + text.length * 95));
}

function callSpeak(text, done) {
  var finished = false;
  function finish() {
    if (finished) return; finished = true;
    callState.speaking = false;
    if (done) done();
  }
  if (!callState.active) { finish(); return; }
  if (!callState.speaker) { finish(); return; }
  stopRecognition();
  callState.speaking = true;
  callStatus('Speaking… tap Interrupt to talk', 'speaking');
  aiSpeak(text, callState.lang, finish, function () {
    var note = $('callVoiceNote');
    if (note) { note.textContent = 'AI voice was busy, so a backup voice is speaking this reply.'; note.classList.remove('hidden'); }
  });
}
function interruptCall() {
  if (!callState.active) return;
  stopAIVoice();
  callState.speaking = false;
  if (!callState.muted && !callState.busy) callListen();
}
function stopRecognition() {
  clearTimeout(callState.silenceTimer);
  callState.wantListen = false;
  if (callState.recog) {
    try { callState.recog.stop(); } catch (e) {}
  }
  callState.listening = false;
}
function showCallFallback(message) {
  callStatus(message, '');
  $('callRetryBtn').classList.remove('hidden');
  $('callTypeForm').classList.remove('hidden');
}
function hideCallFallback() {
  $('callRetryBtn').classList.add('hidden');
  $('callTypeForm').classList.add('hidden');
}
/* One recognition object for the whole call, continuous mode.
   Restarting a brand-new recognizer after every sentence is what made
   Android Chrome ask for microphone permission again and again. */
function ensureRecognition() {
  var SR = window.SpeechRecognition || window.webkitSpeechRecognition;
  if (!SR) return null;
  if (callState.recog) return callState.recog;
  var recog = new SR();
  callState.recog = recog;
  recog.interimResults = true;
  recog.continuous = true;
  recog.maxAlternatives = 1;
  recog.onresult = function (ev) {
    if (!callState.active || !callState.wantListen) return;
    callState.noSpeechCount = 0;
    var interim = '';
    for (var i = ev.resultIndex; i < ev.results.length; i++) {
      if (ev.results[i].isFinal) callState.finalText += ev.results[i][0].transcript + ' ';
      else interim += ev.results[i][0].transcript;
    }
    var shown = (callState.finalText + interim).trim();
    if (shown) { callInterim(shown); callStatus('Listening…', 'listening'); }
    clearTimeout(callState.silenceTimer);
    if (callState.finalText.trim()) {
      /* Send after a short pause in speech — fast turn-taking. */
      callState.silenceTimer = setTimeout(submitUtterance, interim ? 1200 : 750);
    }
  };
  recog.onerror = function (ev) {
    callState.listening = false;
    if (!callState.active) return;
    var err = ev && ev.error;
    if (err === 'not-allowed' || err === 'service-not-allowed') {
      callState.micState = 'denied'; callState.wantListen = false;
      callTranscript('ai', 'Microphone permission is needed once. Tap Retry microphone and choose Allow. If it still fails, open browser site settings and allow the microphone for this site.');
      showCallFallback('Microphone blocked. Allow microphone permission once, then tap Retry.');
      return;
    }
    if (err === 'audio-capture') {
      callState.wantListen = false;
      showCallFallback('No microphone was found on this device. Type below to talk.');
      return;
    }
    if (err === 'network') {
      showCallFallback('Voice listening needs internet and could not connect. Tap Retry or type below.');
      return;
    }
    if (err === 'no-speech') {
      callState.noSpeechCount++;
      if (callState.noSpeechCount >= 5) {
        callStatus('I cannot hear you. Speak a little louder, or type below.', 'listening');
        $('callTypeForm').classList.remove('hidden');
      }
    }
    /* aborted / no-speech: onend will restart if we still want to listen */
  };
  recog.onend = function () {
    callState.listening = false;
    if (!callState.active || !callState.wantListen) return;
    if (callState.finalText && callState.finalText.trim()) { submitUtterance(); return; }
    if (!callState.busy && !callState.speaking && !callState.muted) {
      setTimeout(function () { startRecognition(); }, 250);
    }
  };
  return recog;
}
function startRecognition() {
  if (!callState.active || !callState.wantListen || callState.listening) return;
  var recog = ensureRecognition();
  if (!recog) {
    showCallFallback('Voice listening is not supported in this browser. Type below to talk.');
    return;
  }
  recog.lang = callState.lang;
  try {
    recog.start();
    callState.listening = true;
    hideCallFallback();
    callStatus('Listening… speak now', 'listening');
  } catch (e) {
    /* already started — that is fine, keep listening */
    callState.listening = true;
  }
}
function submitUtterance() {
  var text = String(callState.finalText || '').trim();
  callState.finalText = '';
  clearTimeout(callState.silenceTimer);
  clearCallInterim();
  if (!text || !callState.active) return;
  callState.wantListen = false;
  if (callState.recog) { try { callState.recog.stop(); } catch (e) {} }
  callState.listening = false;
  callHandleUser(text);
}
function callListen() {
  if (!callState.active || callState.muted || callState.busy || callState.speaking) return;
  callState.finalText = '';
  callState.wantListen = true;
  startRecognition();
}
function callHandleUser(text) {
  var chat = activeChat() || createChat(false);
  callTranscript('user', text);
  var userMsg = { id: uid(), role: 'user', content: text, ts: Date.now() };
  chat.messages.push(userMsg); chat.updatedAt = Date.now(); autoTitle(chat);
  saveDataNow(); renderChatList(); appendRow(userMsg);
  var instant = creatorAnswer(text);
  if (instant) { callReply(chat, instant); return; }
  if (detectImageRequest(text)) { callReply(chat, imageRefusal(text)); return; }
  var cmd = parseCommand(text);
  if (cmd) {
    callStatus('Opening ' + cmd.siteName + '…', 'thinking');
    var opened = openCommandTab(cmd);
    var reply = commandReplyText(cmd, opened, replyLang(text));
    var msg = { id: uid(), role: 'assistant', content: reply, ts: Date.now(),
      steps: ['Understanding your request', 'Opening ' + cmd.siteName, 'Done'],
      linkCard: { title: cmd.title, url: cmd.url } };
    chat.messages.push(msg); chat.updatedAt = Date.now();
    saveDataNow(); renderChatList(); appendRow(msg);
    callTranscript('ai', reply);
    callSpeak(reply, function () {
      if (callState.active && !callState.muted) callListen();
    });
    return;
  }
  if (!agentOn() && needsSearch(text)) {
    callReply(chat, replyLang(text) === 'en'
      ? 'That needs a web search, and Agent mode is off. Please turn on Agent mode from the menu, then ask me again.'
      : 'Boss, is ke liye web search chahiye aur Agent mode band hai. Menu se Agent mode on karke phir poochein.');
    return;
  }
  if (agentOn()) {
    var local = localAgentIntent(text);
    if (local) { callReply(chat, local.text.replace(/\n/g, '. ')); return; }
  }
  callState.busy = true;
  callStatus('Thinking…', 'thinking');
  var extra = 'VOICE CALL: You are talking live with the user. Reply like a real conversation: short, natural, 1 to 2 sentences maximum, answer immediately without long thinking. If the user speaks Urdu or Roman Urdu, reply in Urdu script (not Roman Urdu) so the voice pronounces it correctly. No markdown, no lists, no code unless the user clearly asks for code. Same language as the user (English or Roman Urdu).';
  var pipeline = Promise.resolve();
  if (agentOn() && needsSearch(text)) {
    callStatus('Searching…', 'thinking');
    pipeline = webSearch(text).then(function (found) { extra += '\n' + searchContext(found); });
  }
  pipeline.then(function () {
    var msgs = buildApiMessages(chat, extra);
    return callAI(chat, function (ctrl) { state.abort = ctrl; }, msgs,
      { big: false, maxTokens: 350, rounds: 2 });
  }).then(function (result) {
    callState.busy = false;
    if (callState.active) callReply(chat, result.text);
  }).catch(function () {
    callState.busy = false;
    if (callState.active) callReply(chat, 'Sorry, I could not reply just now. Please say that again.');
  });
}
function callReply(chat, reply) {
  var msg = { id: uid(), role: 'assistant', content: reply, ts: Date.now() };
  chat.messages.push(msg); chat.updatedAt = Date.now();
  saveDataNow(); renderChatList(); appendRow(msg);
  callTranscript('ai', reply.replace(/[#>*`]/g, '').slice(0, 300));
  callSpeak(reply, function () {
    if (!callState.active) return;
    if (!callState.muted) callListen();
    else callStatus('Muted — tap Unmute to speak again', '');
  });
}
function startCallTimer() {
  callState.startedAt = Date.now();
  var el = $('callTimer');
  function tick() {
    if (!callState.active) return;
    var sec = Math.floor((Date.now() - callState.startedAt) / 1000);
    var mm = String(Math.floor(sec / 60)).padStart(2, '0');
    var ss = String(sec % 60).padStart(2, '0');
    if (el) el.textContent = mm + ':' + ss;
  }
  tick();
  clearInterval(callState.timer);
  callState.timer = setInterval(tick, 1000);
}
function beginCallConversation() {
  var greet = callState.lang === 'ur-PK'
    ? 'السلام علیکم! میں محب اے آئی ہوں۔ آپ بولیے، میں سن رہا ہوں۔'
    : 'Hello! I am Muhib AI. Go ahead, I am listening.';
  callTranscript('ai', greet);
  callStatus('Speaking…', 'speaking');
  callSpeak(greet, function () {
    callState.greeted = true;
    if (!callState.active || callState.muted) return;
    if (callState.micState === 'denied') {
      showCallFallback('Microphone permission needed. Tap Retry and choose Allow, or type below.');
    } else if (callState.micState === 'ok' || callState.micState === 'unknown') {
      callListen();
    } else {
      callStatus('Waiting for microphone permission… tap Allow', 'thinking');
    }
  });
}
function requestMic(session, after) {
  function ok() {
    callState.micState = 'ok';
    if (after) after(true);
    else if (callState.active && callState.greeted && !callState.muted && !callState.busy && !callState.speaking) callListen();
  }
  function denied() {
    callState.micState = 'denied';
    if (after) after(false);
    else if (callState.active && callState.greeted) {
      callTranscript('ai', 'Microphone permission was not allowed. Tap Retry microphone and choose Allow once, or type below to talk.');
      showCallFallback('Microphone permission needed once. Tap Allow when asked.');
    }
  }
  if (callState.micStream && callState.micStream.active) { ok(); return; }
  function ask() {
    if (!(navigator.mediaDevices && navigator.mediaDevices.getUserMedia)) {
      callState.micState = 'unknown'; if (after) after(true); return;
    }
    callState.micAsked = true;
    navigator.mediaDevices.getUserMedia({ audio: { echoCancellation: true, noiseSuppression: true } })
      .then(function (stream) {
        /* Keep the stream alive for the whole call: asking again and again
           is what made the permission prompt repeat. */
        callState.micStream = stream;
        if (session !== callState.session) return;
        ok();
      }).catch(function () {
        if (session !== callState.session) return;
        denied();
      });
  }
  /* If permission is already granted, never prompt again. */
  if (navigator.permissions && navigator.permissions.query) {
    navigator.permissions.query({ name: 'microphone' }).then(function (st) {
      if (session !== callState.session) return;
      if (st.state === 'granted') { callState.micState = 'ok'; ok(); }
      else if (st.state === 'denied') denied();
      else ask();
    }).catch(ask);
  } else ask();
}
function startCall() {
  unlockAudio(); /* inside the tap: unlocks AI-voice playback */
  var SR = window.SpeechRecognition || window.webkitSpeechRecognition;
  $('callOverlay').classList.remove('hidden');
  $('callTranscript').innerHTML = '';
  var note = $('callVoiceNote'); if (note) { note.textContent = ''; note.classList.add('hidden'); }
  callState.session++;
  callState.active = true; callState.muted = false; callState.speaker = true;
  callState.busy = false; callState.speaking = false; callState.noSpeechCount = 0;
  callState.micState = 'pending'; callState.greeted = false;
  hideCallFallback();
  updateCallButtons();
  startCallTimer();
  var session = callState.session;
  /* Greeting speaks immediately; microphone permission is asked in parallel. */
  beginCallConversation();
  if (!SR) {
    callState.micState = 'unsupported';
    setTimeout(function () {
      if (!callState.active || session !== callState.session) return;
      callTranscript('ai', 'Voice listening needs a browser with speech recognition, like Chrome on Android. You can type below to talk instead. Tap Test voice to hear my voice.');
      $('callTypeForm').classList.remove('hidden');
    }, 600);
    return;
  }
  requestMic(session);
}
function endCall() {
  callState.active = false; callState.busy = false; callState.speaking = false;
  callState.wantListen = false; callState.finalText = '';
  if (callState.micStream) {
    try { callState.micStream.getTracks().forEach(function (t) { t.stop(); }); } catch (e) {}
    callState.micStream = null;
  }
  callState.session++;
  clearInterval(callState.timer);
  clearCallInterim();
  stopRecognition();
  stopAIVoice();
  $('callOverlay').classList.add('hidden');
  toast('Call ended.');
}
function updateCallButtons() {
  var mute = $('callMuteBtn'), spk = $('callSpeakerBtn');
  if (mute) { mute.classList.toggle('off', callState.muted); mute.querySelector('span').textContent = callState.muted ? 'Unmute' : 'Mute'; }
  if (spk) { spk.classList.toggle('off', !callState.speaker); spk.querySelector('span').textContent = callState.speaker ? 'Speaker' : 'Muted'; }
  $('callLangEn').classList.toggle('active', callState.lang === 'en-US');
  $('callLangUr').classList.toggle('active', callState.lang === 'ur-PK');
}

/* ---------- Export / backup / account ---------- */
function chatToMarkdown(chat) {
  var out = '# ' + chat.title + '\n\nExported from Muhib AI · ' + new Date().toLocaleString() + '\n';
  chat.messages.forEach(function (m) {
    out += '\n## ' + (m.role === 'user' ? 'You' : 'Muhib AI') + ' — ' + new Date(m.ts).toLocaleString() + '\n\n' + m.content + (m.image ? '\n\n[Image generation has been removed from Muhib AI]' : '') + '\n';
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
        memory: Array.isArray(data.memory) ? data.memory : [], tasks: Array.isArray(data.tasks) ? data.tasks : [],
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
  if (cloud.user && cloud.client) {
    if (next.length < 6) { $('accountMsg').textContent = 'New password must be at least 6 characters.'; return; }
    var verify = cur && cloud.user.email
      ? cloud.client.auth.signInWithPassword({ email: cloud.user.email, password: cur })
      : Promise.resolve({ error: null });
    verify.then(function (res) {
      if (res && res.error) { $('accountMsg').textContent = 'Current password is wrong.'; return null; }
      return cloud.client.auth.updateUser({ password: next });
    }).then(function (res) {
      if (!res) return;
      if (res.error) { $('accountMsg').textContent = cloudErrorText(res.error); return; }
      $('currentPassword').value = ''; $('newPassword').value = '';
      $('accountMsg').textContent = 'Password changed successfully.';
      toast('Password changed.');
    }).catch(function (err) { $('accountMsg').textContent = cloudErrorText(err); });
    return;
  }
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
    text: cloud.user
      ? 'Your synced chats, memory and tasks will be deleted from your account and this device, and you will be signed out. This cannot be undone.'
      : 'Your account and all chats saved in this browser will be deleted permanently. This cannot be undone.',
    onConfirm: function () {
      var finishDelete = function () {
        var users = loadUsers(); delete users[state.user.toLowerCase()];
        saveJSON(USERS_KEY, users);
        try { localStorage.removeItem(dataKey()); localStorage.removeItem(SESSION_KEY); } catch (e) {}
        $('settingsModal').classList.add('hidden');
        cloud.user = null; cloud.lastUserId = null;
        state.user = null; state.data = defaultData();
        $('appScreen').classList.add('hidden'); $('authScreen').classList.remove('hidden');
        updateCloudUI();
        toast('Account data deleted.');
      };
      if (cloud.user && cloud.client) {
        cloud.client.from('user_data').delete().eq('user_id', cloud.user.id)
          .then(function () { return cloud.client.auth.signOut(); })
          .then(finishDelete, finishDelete);
      } else finishDelete();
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
  unlockAudio();
  toast('Playing in Muhib AI voice…');
  aiSpeak(text, replyLang(text) === 'en' ? 'en-US' : 'ur-PK', function () {});
}

/* ---------- Composer / misc UI ---------- */
function autoGrow() {
  var ta = $('composer'); ta.style.height = 'auto';
  ta.style.height = Math.min(ta.scrollHeight, 170) + 'px';
}
function updateCharCount() { $('charCount').textContent = $('composer').value.length + ' / 8000'; }
function submitComposer() {
  if (state.generating) { toast('Please wait — Muhib AI is still replying.'); return; }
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
  if ($('googleBtn')) $('googleBtn').addEventListener('click', continueWithGoogle);
  $('guestBtn').addEventListener('click', function () { enterApp(null, true); toast('You are chatting as Guest.'); });
  $('logoutBtn').addEventListener('click', logout);
  $('newChatBtn').addEventListener('click', function () { createChat(true); });
  $('chatSearch').addEventListener('input', debounce(renderChatList, 120));
  $('openSidebarBtn').addEventListener('click', openSidebar);
  $('closeSidebarBtn').addEventListener('click', closeSidebar);
  $('sidebarOverlay').addEventListener('click', closeSidebar);
  $('sendBtn').addEventListener('click', submitComposer);
  $('callBtn').addEventListener('click', startCall);
  $('callEndBtn').addEventListener('click', endCall);
  $('callMuteBtn').addEventListener('click', function () {
    callState.muted = !callState.muted; updateCallButtons();
    if (callState.muted) {
      stopRecognition(); clearCallInterim();
      callStatus('Muted — tap Unmute to speak', '');
    } else if (callState.active && !callState.busy && !callState.speaking) callListen();
  });
  $('callRetryBtn').addEventListener('click', function () {
    unlockAudio();
    hideCallFallback();
    callStatus('Connecting… allow microphone if asked', 'thinking');
    requestMic(callState.session, function (ok) {
      if (!callState.active) return;
      if (ok) callListen();
      else showCallFallback('Microphone still blocked. Allow it in browser site settings, then tap Retry.');
    });
  });
  $('callTypeForm').addEventListener('submit', function (ev) {
    ev.preventDefault();
    var text = $('callTypeInput').value.trim();
    if (!text || callState.busy) return;
    $('callTypeInput').value = '';
    stopRecognition();
    callHandleUser(text);
  });
  $('callSpeakerBtn').addEventListener('click', function () {
    callState.speaker = !callState.speaker; updateCallButtons();
    if (!callState.speaker) {
      stopAIVoice();
      callState.speaking = false;
      if (callState.active && !callState.muted && !callState.busy) callListen();
    }
    toast(callState.speaker ? 'Speaker on.' : 'Speaker off — replies will show as text.');
  });
  $('callLangEn').addEventListener('click', function () { callState.lang = 'en-US'; updateCallButtons(); stopRecognition(); if (callState.active && !callState.busy && !callState.muted && !callState.speaking) callListen(); });
  $('callLangUr').addEventListener('click', function () { callState.lang = 'ur-PK'; updateCallButtons(); stopRecognition(); if (callState.active && !callState.busy && !callState.muted && !callState.speaking) callListen(); });
  $('stopBtn').addEventListener('click', stopGeneration);
  /* Enter makes a new line. Message sends only with the Send button. */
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
    if (handleArtifactClick(ev)) return;
    var codeBtn = ev.target.closest ? ev.target.closest('.code-copy,.code-download,.code-wrap-btn') : null;
    if (codeBtn) {
      var block = codeBtn.closest('.code-block');
      var pre = block ? block.querySelector('.code-pre') : null;
      var codeText = pre ? pre.textContent : '';
      if (codeBtn.classList.contains('code-copy')) copyText(codeText, 'Code copied!');
      else if (codeBtn.classList.contains('code-wrap-btn')) block.classList.toggle('wrap');
      else {
        var card2 = codeBtn.closest('.artifact-card');
        var cur2 = card2 ? activeArtifact(card2) : null;
        var lang = block ? block.getAttribute('data-lang') : 'code';
        downloadFile(cur2 && cur2.art ? cur2.art.filename : 'muhib-ai-code.' + (CODE_EXT[lang] || 'txt'), codeText, 'text/plain;charset=utf-8');
        toast('Code file downloaded.');
      }
      return;
    }
    var btn = ev.target.closest ? ev.target.closest('[data-msg-action]') : null;
    if (!btn || btn.disabled) return;
    var row = btn.closest('.msg-row'); if (!row) return;
    var found = findMsg(row.getAttribute('data-msg-id')); if (!found) return;
    var action = btn.getAttribute('data-msg-action');
    if (action === 'turn-agent-on') {
      state.data.settings.agentMode = true; updateAgentToggle(); saveDataNow();
      toast('Agent mode on. Searching now…');
      if (found.msg.pendingText && !state.generating) sendMessage(found.msg.pendingText);
    }
    else if (action === 'copy') copyText(found.msg.content, 'Message copied!');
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
  $('artifactClose').addEventListener('click', function () { $('artifactModal').classList.add('hidden'); });
  $('artifactModal').addEventListener('click', function (ev) {
    if (ev.target === this) { this.classList.add('hidden'); return; }
    if (handleArtifactClick(ev)) return;
    var codeBtn = ev.target.closest ? ev.target.closest('.code-copy,.code-download,.code-wrap-btn') : null;
    if (codeBtn) {
      var block = codeBtn.closest('.code-block');
      var pre = block ? block.querySelector('.code-pre') : null;
      var codeText = pre ? pre.textContent : '';
      var card = codeBtn.closest('.artifact-card');
      var cur = card ? activeArtifact(card) : null;
      if (codeBtn.classList.contains('code-copy')) copyText(codeText, 'Code copied!');
      else if (codeBtn.classList.contains('code-wrap-btn')) block.classList.toggle('wrap');
      else downloadFile(cur && cur.art ? cur.art.filename : 'code.txt', codeText, 'text/plain;charset=utf-8');
    }
  });
  function settingChanged() {
    state.data.settings.provider = $('providerSelect').value;
    renderProviderOptions();
    state.data.settings.temperature = Number($('tempRange').value);
    $('tempValue').textContent = Number($('tempRange').value).toFixed(1);
    state.data.settings.personality = $('personalitySelect').value;
    state.data.settings.theme = $('themeSelect').value;
    state.data.settings.fontSize = $('fontSelect').value;
    if ($('voiceSelect')) state.data.settings.voice = $('voiceSelect').value;
    if ($('agentModeSelect')) state.data.settings.agentMode = $('agentModeSelect').value !== 'off';
    updateAgentToggle();
    document.body.setAttribute('data-theme', state.data.settings.theme);
    document.body.setAttribute('data-font', state.data.settings.fontSize);
    saveData();
  }
  ['providerSelect', 'tempRange', 'personalitySelect', 'themeSelect', 'fontSelect', 'voiceSelect', 'agentModeSelect'].forEach(function (id) {
    if (!$(id)) return;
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

  /* Agent UI */
  if ($('agentToggleBtn')) $('agentToggleBtn').addEventListener('click', function () {
    state.data.settings.agentMode = !agentOn();
    updateAgentToggle(); saveData();
    toast(agentOn() ? 'Agent mode on. Muhib AI will plan, search and use tools.' : 'Agent mode off. Simple chat.');
  });
  if ($('agentPanelBtn')) $('agentPanelBtn').addEventListener('click', function () {
    renderAgentPanel(); $('agentModal').classList.remove('hidden');
  });
  if ($('agentModal')) $('agentModal').addEventListener('click', function (ev) {
    if (ev.target === this) { this.classList.add('hidden'); return; }
    var td = ev.target.closest ? ev.target.closest('[data-task-delete]') : null;
    var md = ev.target.closest ? ev.target.closest('[data-memory-delete]') : null;
    if (td) { state.data.tasks = (state.data.tasks || []).filter(function (t) { return t.id !== td.getAttribute('data-task-delete'); }); saveDataNow(); renderAgentPanel(); }
    if (md) deleteMemory(md.getAttribute('data-memory-delete'));
  });
  if ($('agentModal')) $('agentModal').addEventListener('change', function (ev) {
    var tg = ev.target.closest ? ev.target.closest('[data-task-toggle]') : null;
    if (tg) {
      (state.data.tasks || []).forEach(function (t) { if (t.id === tg.getAttribute('data-task-toggle')) t.done = tg.checked; });
      saveDataNow(); renderAgentPanel();
    }
  });
  if ($('addTaskBtn')) $('addTaskBtn').addEventListener('click', function () {
    var v = $('newTaskInput').value.trim(); if (!v) return;
    $('newTaskInput').value = ''; addTask(v); toast('Task added.');
  });
  if ($('callInterruptBtn')) $('callInterruptBtn').addEventListener('click', interruptCall);
  if ($('callAvatar')) $('callAvatar').addEventListener('click', function () { if (callState.speaking) interruptCall(); });
  if ($('callVoiceSelect')) $('callVoiceSelect').addEventListener('change', function () {
    state.data.settings.voice = this.value; saveData();
    if ($('voiceSelect')) $('voiceSelect').value = this.value;
    toast('Voice changed.');
  });
  if ($('callTestVoiceBtn')) $('callTestVoiceBtn').addEventListener('click', function () {
    unlockAudio();
    callStatus('Playing test voice…', 'speaking');
    testVoice(callState.lang, function () {
      if (callState.active && !callState.busy && !callState.muted) callListen();
      else if (callState.active) callStatus('Test voice done.', '');
    });
  });
  if ($('testVoiceBtn')) $('testVoiceBtn').addEventListener('click', function () {
    unlockAudio();
    if ($('voiceSelect')) state.data.settings.voice = $('voiceSelect').value;
    var msg = $('testVoiceMsg'); if (msg) msg.textContent = 'Playing…';
    testVoice(state.data.settings.voice === 'urdu' ? 'ur-PK' : 'en-US', function () {
      if (msg) msg.textContent = voiceState.lastFallback ? 'Played with backup voice.' : 'Voice is working.';
    });
  });

  window.addEventListener('online', function () { updateOffline(); toast('Back online.'); });
  window.addEventListener('offline', updateOffline);
  document.addEventListener('visibilitychange', function () { if (document.hidden) saveDataNow(); });
}

/* ---------- Init ---------- */
function init() {
  bindEvents(); setupVoice(); setAuthMode('login'); updateOffline(); updateCharCount();
  initCloud();
  var session = loadJSON(SESSION_KEY, null);
  if (session && session.guest) enterApp(null, true);
  else if (session && session.username)
    enterApp(session.username, false);
}
if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
else init();

/* Small public surface (also used by automated tests). */
window.MuhibAI = {
  providers: PROVIDERS,
  callAI: callAI,
  attemptList: attemptList,
  buildApiMessages: buildApiMessages,
  creatorAnswer: creatorAnswer,
  renderMarkdown: renderMarkdown,
  flushSave: saveDataNow,
  getState: function () { return state; },
  detectImageRequest: detectImageRequest,
  imageRefusal: imageRefusal,
  extractArtifacts: extractArtifacts,
  looksTruncated: looksTruncated,
  stitchContinuation: stitchContinuation,
  previewDocument: previewDocument,
  highlightCode: highlightCode,
  callState: callState,
  localAgentIntent: localAgentIntent,
  needsSearch: needsSearch,
  webSearch: webSearch,
  safeCalc: safeCalc,
  unitConvert: unitConvert,
  saveMemory: saveMemory,
  addTask: addTask,
  aiSpeak: aiSpeak,
  stopAIVoice: stopAIVoice,
  speechChunks: speechChunks,
  wantsUrduVoice: wantsUrduVoice,
  neuralVoiceBlobURL: neuralVoiceBlobURL,
  urduVoiceURL: urduVoiceURL,
  toUrduScript: toUrduScript,
  voiceServiceURL: voiceServiceURL,
  parseCommand: parseCommand,
  cloudConfigured: cloudConfigured,
  continueWithGoogle: continueWithGoogle,
  mergeCloudData: mergeCloudData,
  cloudErrorText: cloudErrorText,
  getCloud: function () { return cloud; },
  testVoice: testVoice,
  unlockAudio: unlockAudio,
  renderAgentPanel: renderAgentPanel,
  startCall: startCall,
  endCall: endCall
};
})();

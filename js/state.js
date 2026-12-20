/* ===== 春城杂谈 · 全局状态管理 ===== */
const GameState = {
  started: false,
  forumUnlocked: false,      // 论坛是否已解锁（密码 findme）
  forumLoggedIn: false,      // 是否登录了林晓账号
  privateUnlocked: false,    // 私信锁定内容是否解锁
  viewedPosts: [],
  foundClues: [],
  seenRoster: false,
  seenReceipt: false,
  seenOrgans: false,
  caseDecoded: false,
  receiptCheckFail: 0,
  zhangChatStage: 0,
  zhangTalk: '',
  zhangTalk2: '',
  zhangChatRev: 0,
  adminCheckDone: false,
  adminCheckStep: 0,
  adminCheckFail: 0,
  adminCheckRevision: 0,
  ending: null,
  endingsSeen: [],
  lightFull: false,
  startTime: null
};

function loadGame() {
  try {
    const saved = localStorage.getItem('springcity_save');
    if (saved) { Object.assign(GameState, JSON.parse(saved)); return true; }
  } catch(e) {}
  return false;
}
function saveGame() {
  try { localStorage.setItem('springcity_save', JSON.stringify(GameState)); return true; }
  catch(e) { return false; }
}
function clearSave() { localStorage.removeItem('springcity_save'); }
function hasSave() {
  try { return localStorage.getItem('springcity_save') !== null; } catch(e) { return false; }
}
function markPostViewed(id) {
  if (!GameState.viewedPosts.includes(id)) { GameState.viewedPosts.push(id); saveGame(); }
}
function addClue(id) {
  if (!GameState.foundClues.includes(id)) { GameState.foundClues.push(id); saveGame(); return true; }
  return false;
}
function hasClue(id) { return GameState.foundClues.includes(id); }

if (!GameState.started && hasSave()) { loadGame(); }

function getPlayTime() {
  if (!GameState.startTime) return '--';
  const mins = Math.floor((Date.now() - GameState.startTime) / 60000);
  if (mins < 60) return mins + ' 分钟';
  return Math.floor(mins/60) + ' 小时 ' + (mins%60) + ' 分钟';
}

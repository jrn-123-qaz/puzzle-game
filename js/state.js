/* ===== 春城往事 · 全局状态管理 ===== */
const GameState = {
  // 进度标记
  started: false,
  computerOpened: false,
  
  // 博客进度
  blogDraftsUnlocked: false,
  blogPrivateUnlocked: false,
  blogAdminUnlocked: false,
  viewedPosts: [],
  
  // 相册进度
  albumLockedUnlocked: false,
  albumDeletedFound: false,
  
  // 论坛进度
  forumChunchengVisited: false,
  forumBoneUnlocked: false,
  forumDeathUnlocked: false,
  
  // 消息
  messagesRead: false,
  draftEmailFound: false,
  
  // 结局标记
  endingReached: null, // 'a' | 'b' | 'c' | 'd'
  
  // 发现的线索
  foundClues: [],
  
  // 已解锁的密码
  unlockedPasswords: {},
  
  // 已触发的恐怖事件
  triggeredScares: [],
  
  // 游戏开始时间
  startTime: null,
  
  // 当前日期（游戏内）
  gameDate: '2024-10-15'
};

// 初始化/读取存档
function loadGame() {
  try {
    const saved = localStorage.getItem('springcity_save');
    if (saved) {
      const data = JSON.parse(saved);
      Object.assign(GameState, data);
      return true;
    }
  } catch(e) {}
  return false;
}

// 保存游戏
function saveGame() {
  try {
    localStorage.setItem('springcity_save', JSON.stringify(GameState));
    return true;
  } catch(e) { return false; }
}

// 清除存档
function clearSave() {
  localStorage.removeItem('springcity_save');
}

// 检查是否有存档
function hasSave() {
  try { return localStorage.getItem('springcity_save') !== null; }
  catch(e) { return false; }
}

// 更新状态并自动保存
function updateState(key, value) {
  GameState[key] = value;
  saveGame();
}

// 添加到已查看列表
function markPostViewed(postId) {
  if (!GameState.viewedPosts.includes(postId)) {
    GameState.viewedPosts.push(postId);
    saveGame();
  }
}

// 添加发现的线索
function addClue(clueId) {
  if (!GameState.foundClues.includes(clueId)) {
    GameState.foundClues.push(clueId);
    saveGame();
    return true;
  }
  return false;
}

// 检查线索
function hasClue(clueId) {
  return GameState.foundClues.includes(clueId);
}

// 初始化游戏
if (GameState.started && !GameState.startTime) {
  GameState.startTime = Date.now();
}

// 页面加载时读取
if (!GameState.started && hasSave()) {
  loadGame();
}

// 获取游戏已进行时间
function getPlayTime() {
  if (!GameState.startTime) return '--';
  const mins = Math.floor((Date.now() - GameState.startTime) / 60000);
  if (mins < 60) return mins + ' 分钟';
  const h = Math.floor(mins / 60);
  const m = mins % 60;
  return h + ' 小时 ' + m + ' 分钟';
}
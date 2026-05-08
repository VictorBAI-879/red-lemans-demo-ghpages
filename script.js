const CITY_AREAS = {
  上海: [
    { id: "lujiazui", name: "陆家嘴", feature: "现代金融中心", tags: ["modern", "night", "coffee", "dining"] },
    { id: "xintiandi", name: "新天地", feature: "会址旁红色氛围", tags: ["human", "culture", "coffee", "dining"] },
    { id: "suzhouhe", name: "苏州河", feature: "历史文化漫步", tags: ["water", "human", "walk", "coffee"] },
    { id: "jingansi", name: "静安寺", feature: "香火中的安宁", tags: ["quiet", "culture", "dining"] },
    { id: "wukang", name: "武康路", feature: "梧桐街拍", tags: ["walk", "human", "coffee"] },
    { id: "xuhui", name: "徐家汇", feature: "商业与校园交织", tags: ["modern", "dining", "coffee"] },
    { id: "beiwaitan", name: "北外滩", feature: "滨水夜景天际线", tags: ["water", "night", "modern"] },
    { id: "yuyuan", name: "豫园", feature: "古色与烟火", tags: ["heritage", "human", "dining"] },
    { id: "qiantan", name: "前滩", feature: "新兴品质商圈", tags: ["modern", "dining", "coffee"] },
    { id: "zhongshan", name: "中山公园", feature: "公园生活圈", tags: ["green", "family", "coffee"] },
    { id: "hongqiao", name: "虹桥古北", feature: "国际化社区", tags: ["global", "dining", "coffee"] },
    { id: "laoximen", name: "老西门", feature: "市井老街巷", tags: ["heritage", "human", "dining"] },
  ],
  深圳: [
    { id: "nanshan", name: "南山", feature: "科技园与海风", tags: ["modern", "water", "coffee", "dining"] },
    { id: "futian", name: "福田", feature: "中轴商务节奏", tags: ["modern", "dining"] },
    { id: "ohuachuang", name: "华侨城", feature: "创意园与展览", tags: ["culture", "walk", "coffee"] },
    { id: "shekou", name: "蛇口", feature: "港湾慢生活", tags: ["water", "quiet", "dining"] },
    { id: "shenzhenwan", name: "深圳湾", feature: "海滨夜跑", tags: ["water", "night", "walk"] },
    { id: "luohu", name: "罗湖", feature: "老城烟火", tags: ["human", "dining", "heritage"] },
    { id: "longhua", name: "龙华", feature: "社区新消费", tags: ["modern", "dining"] },
    { id: "baoan", name: "宝安", feature: "空港活力", tags: ["modern", "global"] },
  ],
  鄂尔多斯: [
    { id: "kangbashi", name: "康巴什", feature: "城市新中心", tags: ["modern", "dining"] },
    { id: "dongsheng", name: "东胜", feature: "在地生活圈", tags: ["human", "dining", "coffee"] },
    { id: "xiangshawan", name: "响沙湾", feature: "沙漠地貌体验", tags: ["nature", "walk", "sight"] },
    { id: "etoke", name: "伊金霍洛", feature: "草原与人文", tags: ["nature", "culture"] },
    { id: "dalate", name: "达拉特", feature: "黄河沿线", tags: ["water", "nature"] },
    { id: "zhungeer", name: "准格尔", feature: "峡谷风光", tags: ["nature", "walk"] },
  ],
  吉隆坡: [
    { id: "bangsar", name: "Bangsar", feature: "咖啡与生活方式", tags: ["coffee", "modern"] },
    { id: "bukit", name: "Bukit Bintang", feature: "夜间烟火气", tags: ["night", "dining", "modern"] },
    { id: "klcc", name: "KLCC", feature: "地标天际线", tags: ["modern", "night", "sight"] },
    { id: "chinatown", name: "Petaling Street", feature: "老街文化", tags: ["heritage", "human", "dining"] },
    { id: "ttdi", name: "TTDI", feature: "社区慢节奏", tags: ["quiet", "coffee"] },
    { id: "montkiara", name: "Mont Kiara", feature: "国际社区", tags: ["global", "dining", "coffee"] },
  ],
};

const SCENE_CATALOG = [
  { id: "lake", label: "湖泊溪流", tags: ["nature", "water", "quiet"] },
  { id: "park", label: "绿地公园", tags: ["nature", "green", "family"] },
  { id: "riverwalk", label: "滨水步道", tags: ["water", "walk", "night"] },
  { id: "oldstreet", label: "古色老街", tags: ["heritage", "human", "culture"] },
  { id: "market", label: "市井烟火巷", tags: ["human", "dining", "culture"] },
  { id: "mall", label: "现代商圈", tags: ["modern", "dining", "coffee"] },
  { id: "bookstreet", label: "书店文创街区", tags: ["culture", "quiet", "coffee"] },
  { id: "gallery", label: "艺术展陈区", tags: ["culture", "modern"] },
  { id: "nightline", label: "天际线夜景", tags: ["night", "modern", "water"] },
  { id: "temple", label: "古寺静心线", tags: ["quiet", "culture", "heritage"] },
  { id: "campus", label: "校园生活圈", tags: ["human", "coffee", "quiet"] },
  { id: "industrial", label: "工业更新街区", tags: ["modern", "walk", "culture"] },
  { id: "harbor", label: "港湾海风线", tags: ["water", "nature", "night"] },
  { id: "community", label: "社区慢节奏", tags: ["quiet", "human", "coffee"] },
  { id: "square", label: "广场活动区", tags: ["modern", "human", "night"] },
  { id: "greenway", label: "城市绿道", tags: ["nature", "walk", "quiet"] },
];

const VIBE_CATALOG = [
  { id: "peace", label: "清净安宁", tags: ["quiet", "nature", "culture"] },
  { id: "firework", label: "市井烟火", tags: ["human", "dining"] },
  { id: "chat", label: "自在聊天", tags: ["coffee", "human"] },
  { id: "history", label: "文史底蕴", tags: ["culture", "heritage"] },
  { id: "nightcool", label: "夜色松弛", tags: ["night", "modern"] },
  { id: "romantic", label: "浪漫约会", tags: ["night", "coffee"] },
  { id: "lively", label: "热闹社交", tags: ["human", "dining", "modern"] },
  { id: "focus", label: "专注工作", tags: ["quiet", "coffee", "modern"] },
  { id: "photo", label: "出片感强", tags: ["modern", "culture", "walk"] },
  { id: "casual", label: "轻松随意", tags: ["human", "coffee"] },
  { id: "festival", label: "节日氛围", tags: ["night", "human"] },
  { id: "naturefree", label: "自然治愈", tags: ["nature", "green", "quiet"] },
  { id: "explore", label: "探索新鲜感", tags: ["modern", "walk", "culture"] },
  { id: "ritual", label: "仪式感", tags: ["coffee", "culture", "modern"] },
];

const FOOD_FEATURES = [
  { id: "photofriendly", label: "适合拍照出片", tags: ["modern", "photo", "coffee"] },
  { id: "dessert", label: "有甜品加分", tags: ["coffee", "food"] },
  { id: "pet", label: "宠物友好", tags: ["human", "casual"] },
  { id: "window", label: "最好靠窗有景", tags: ["quiet", "photo", "water"] },
  { id: "terrace", label: "想要露台座位", tags: ["nature", "chat"] },
  { id: "work", label: "可久坐办公", tags: ["quiet", "coffee", "focus"] },
  { id: "dating", label: "更适合约会", tags: ["night", "romantic"] },
  { id: "group", label: "更适合多人聊天", tags: ["human", "chat", "dining"] },
  { id: "signature", label: "招牌风味明显", tags: ["culture", "food"] },
  { id: "quietcorner", label: "角落安静不打扰", tags: ["quiet", "focus"] },
];

const SPOT_FEATURES = [
  { id: "photo", label: "画面感优先", tags: ["photo", "modern", "walk"] },
  { id: "history", label: "历史人文优先", tags: ["culture", "heritage"] },
  { id: "nature", label: "自然治愈优先", tags: ["nature", "green", "water"] },
  { id: "night", label: "夜景优先", tags: ["night", "water", "modern"] },
  { id: "citywalk", label: "想走路串联路线", tags: ["walk", "human"] },
  { id: "museum", label: "展陈密度更高", tags: ["culture", "modern"] },
  { id: "couple", label: "情侣友好", tags: ["romantic", "quiet"] },
  { id: "family", label: "亲子友好", tags: ["family", "nature"] },
  { id: "foodlink", label: "顺路可安排吃喝", tags: ["dining", "human"] },
  { id: "hidden", label: "想挖掘小众路线", tags: ["quiet", "explore"] },
];

const FOOD_CONSTRAINTS = [
  { id: "price50", label: "人均￥50-80", tags: ["budget", "food"] },
  { id: "price120", label: "人均￥80-120", tags: ["budget", "food"] },
  { id: "price250", label: "人均￥120-250", tags: ["budget", "food"] },
  { id: "fast15", label: "15分钟内出餐", tags: ["speed", "food"] },
  { id: "normal30", label: "30分钟左右", tags: ["speed", "food"] },
  { id: "slow", label: "可以慢慢来", tags: ["speed", "food"] },
  { id: "solo", label: "单人安静吧台", tags: ["social", "food", "quiet"] },
  { id: "group", label: "可多人聊天", tags: ["social", "food", "human"] },
  { id: "laptop", label: "可带电脑办公", tags: ["coffee", "quiet"] },
  { id: "dessert", label: "甜点表现强", tags: ["coffee", "food"] },
  { id: "signature", label: "招牌风味明显", tags: ["food", "culture"] },
  { id: "transit", label: "地铁直达", tags: ["mobility"] },
  { id: "walkable", label: "步行10分钟内", tags: ["mobility"] },
  { id: "queue", label: "不想排队", tags: ["crowd", "quiet"] },
];

const SPOT_CONSTRAINTS = [
  { id: "short", label: "2小时快逛", tags: ["duration", "sight"] },
  { id: "half", label: "半天路线", tags: ["duration", "sight"] },
  { id: "full", label: "全天慢游", tags: ["duration", "sight"] },
  { id: "avoidcrowd", label: "尽量避开人潮", tags: ["crowd", "quiet"] },
  { id: "hotspot", label: "热门打卡也可", tags: ["crowd", "human"] },
  { id: "walk", label: "步行为主", tags: ["mobility", "walk"] },
  { id: "metro", label: "地铁30分钟内", tags: ["mobility"] },
  { id: "taxi", label: "打车可接受", tags: ["mobility"] },
  { id: "photo", label: "拍照优先", tags: ["modern", "culture"] },
  { id: "culture", label: "人文优先", tags: ["culture", "heritage"] },
  { id: "nature", label: "自然优先", tags: ["nature", "green"] },
  { id: "night", label: "夜景优先", tags: ["night", "water"] },
];

const POIS = [
  { city: "上海", type: "food", name: "淮海路 Atelier Roast", zone: "黄浦区", distanceKm: 1.2, price: 62, crowd: "medium", desc: "手冲稳定，适合聊天与出片。", tags: ["coffee", "modern", "chat", "photo"] },
  { city: "上海", type: "food", name: "静安 蒸汽食堂", zone: "静安区", distanceKm: 2.8, price: 96, crowd: "low", desc: "工作日晚餐效率高，翻台快。", tags: ["dining", "quiet", "fast"] },
  { city: "上海", type: "food", name: "徐汇 夜航酒馆", zone: "徐汇区", distanceKm: 4.5, price: 168, crowd: "high", desc: "夜间氛围强，适合社交。", tags: ["dining", "night", "human"] },
  { city: "上海", type: "spot", name: "武康路-安福路 Citywalk", zone: "徐汇区", distanceKm: 2.2, crowd: "high", desc: "梧桐街区密度高，街拍出片率高。", tags: ["walk", "culture", "modern", "photo"] },
  { city: "上海", type: "spot", name: "滨江绿地夕阳步道", zone: "浦东新区", distanceKm: 5.0, crowd: "low", desc: "开阔江景，适合回避人流。", tags: ["water", "nature", "quiet"] },
  { city: "上海", type: "spot", name: "苏州河艺术岸线", zone: "普陀区", distanceKm: 3.4, crowd: "medium", desc: "半天串联多个展陈点，效率高。", tags: ["culture", "walk", "human"] },
  { city: "深圳", type: "food", name: "南山 云朵咖啡研究所", zone: "南山区", distanceKm: 2.1, price: 58, crowd: "medium", desc: "豆单更新快，适合轻聊天。", tags: ["coffee", "chat", "modern"] },
  { city: "深圳", type: "spot", name: "深圳湾海滨栈道", zone: "南山区", distanceKm: 3.2, crowd: "medium", desc: "海景连续，周末轻出行首选。", tags: ["water", "nature", "walk"] },
  { city: "鄂尔多斯", type: "food", name: "康巴什 草原烤肉院", zone: "康巴什区", distanceKm: 2.0, price: 88, crowd: "medium", desc: "本地特色鲜明，适合多人。", tags: ["dining", "human", "culture"] },
  { city: "鄂尔多斯", type: "spot", name: "响沙湾观景线", zone: "达拉特旗", distanceKm: 6.5, crowd: "medium", desc: "地貌稀缺，建议整天安排。", tags: ["nature", "walk", "sight"] },
  { city: "吉隆坡", type: "food", name: "Bangsar Bean & Brew", zone: "Bangsar", distanceKm: 1.8, price: 70, crowd: "medium", desc: "跨语种评价多，稳定度高。", tags: ["coffee", "global", "chat"] },
  { city: "吉隆坡", type: "spot", name: "KL Forest Eco Park", zone: "City Centre", distanceKm: 3.0, crowd: "low", desc: "市中心快速切换自然场景。", tags: ["nature", "green", "walk"] },
];

const DIRECT_SEARCH_WORDS = ["攻略", "测评", "评价", "怎么", "为什么", "意思", "教程", "避坑", "推荐榜", "排名", "穿搭", "文案", "拍照姿势"];
const RESULT_COVER_IMAGES = ["cover-1.jpg", "cover-2.jpg", "cover-3.jpg"];

const dom = {
  homeView: document.getElementById("homeView"),
  guideView: document.getElementById("guideView"),
  openGuideBtn: document.getElementById("openGuideBtn"),
  openGuideSearchBtn: document.getElementById("openGuideSearchBtn"),
  entryGuideBtn: document.getElementById("entryGuideBtn"),
  homeGuideInput: document.getElementById("homeGuideInput"),
  distanceOptions: document.querySelectorAll(".distance-option"),
  distanceTitle: document.querySelector(".distance-row h3"),
  backBtn: document.getElementById("backBtn"),
  stepText: document.getElementById("stepText"),
  landingQuery: document.getElementById("landingQuery"),
  currentQuestion: document.getElementById("currentQuestion"),
  selectedChips: document.getElementById("selectedChips"),
  customAnswerInput: document.getElementById("customAnswerInput"),
  nextStepBtn: document.getElementById("nextStepBtn"),
  cloudArea: document.getElementById("cloudArea"),
  resultArea: document.getElementById("resultArea"),
  feedbackSheetMask: document.getElementById("feedbackSheetMask"),
  feedbackSheet: document.getElementById("feedbackSheet"),
  feedbackCloseBtn: document.getElementById("feedbackCloseBtn"),
  feedbackReasonList: document.getElementById("feedbackReasonList"),
  feedbackSubmitBtn: document.getElementById("feedbackSubmitBtn"),
  toast: document.getElementById("toast"),
};

const state = {
  city: "上海",
  distance: "all",
  query: "",
  mode: "guide",
  entities: null,
  answers: {},
  finished: false,
  finalQuery: "",
  stepOptionsById: {},
  feedbackOpen: false,
  feedbackReasons: [],
};

const bubbleEngine = {
  running: false,
  rafId: null,
  lastTs: 0,
  active: [],
  settled: [],
  occupied: [],
  queue: [],
  areaW: 0,
  areaH: 0,
  padding: 10,
  gap: 5,
  spawnInterval: 180,
  spawnAcc: 0,
  maxActive: 5,
  noSpaceStreak: 0,
  onPick: null,
};

function clamp(value, min, max) {
  return Math.min(max, Math.max(min, value));
}

function shuffle(items) {
  const arr = [...items];
  for (let i = arr.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

function showToast(message) {
  dom.toast.textContent = message;
  dom.toast.classList.remove("hidden");
  window.clearTimeout(showToast.timer);
  showToast.timer = window.setTimeout(() => {
    dom.toast.classList.add("hidden");
  }, 1200);
}

function syncFeedbackSubmitState() {
  if (!dom.feedbackSubmitBtn) return;
  dom.feedbackSubmitBtn.disabled = state.feedbackReasons.length === 0;
}

function clearFeedbackSelection() {
  state.feedbackReasons = [];
  if (!dom.feedbackReasonList) return;
  dom.feedbackReasonList.querySelectorAll(".feedback-reason").forEach((button) => {
    button.classList.remove("active");
  });
  syncFeedbackSubmitState();
}

function openFeedbackSheet() {
  if (state.feedbackOpen || !dom.feedbackSheet || !dom.feedbackSheetMask) return;
  state.feedbackOpen = true;
  clearFeedbackSelection();

  dom.feedbackSheetMask.classList.remove("hidden");
  dom.feedbackSheet.classList.remove("hidden");

  requestAnimationFrame(() => {
    dom.feedbackSheetMask.classList.add("open");
    dom.feedbackSheet.classList.add("open");
  });
}

function closeFeedbackSheet() {
  if (!state.feedbackOpen || !dom.feedbackSheet || !dom.feedbackSheetMask) return;
  state.feedbackOpen = false;
  dom.feedbackSheetMask.classList.remove("open");
  dom.feedbackSheet.classList.remove("open");

  window.setTimeout(() => {
    dom.feedbackSheetMask.classList.add("hidden");
    dom.feedbackSheet.classList.add("hidden");
  }, 240);
}

function toggleFeedbackReason(button) {
  const reason = button.dataset.reason;
  if (!reason) return;
  const index = state.feedbackReasons.indexOf(reason);

  if (index >= 0) {
    state.feedbackReasons.splice(index, 1);
    button.classList.remove("active");
  } else {
    state.feedbackReasons.push(reason);
    button.classList.add("active");
  }

  syncFeedbackSubmitState();
}

function includesAny(text, words) {
  return words.some((w) => text.includes(w));
}

function unique(items) {
  return Array.from(new Set(items));
}

function escapeHtml(input) {
  const map = {
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#39;",
  };
  return String(input).replace(/[&<>"']/g, (ch) => map[ch]);
}

function getPseudoRating(seedText) {
  let seed = 0;
  for (let i = 0; i < seedText.length; i += 1) {
    seed += seedText.charCodeAt(i);
  }
  return 4.5 + (seed % 5) * 0.1;
}

function getResultCoverMeta(index) {
  const fallbackClass = `style-${(index % 4) + 1}`;
  if (!RESULT_COVER_IMAGES.length) {
    return { className: fallbackClass, styleAttr: "" };
  }
  const cover = RESULT_COVER_IMAGES[index % RESULT_COVER_IMAGES.length];
  const safeUrl = encodeURI(cover);
  return {
    className: fallbackClass,
    styleAttr: ` style="background-image:url('${safeUrl}')"`,
  };
}

function inferCityFromQuery(query, fallbackCity) {
  const names = Object.keys(CITY_AREAS);
  for (const name of names) {
    if (query.includes(name)) return name;
  }
  if (query.includes("香港")) return "上海";
  return fallbackCity;
}

function parseCoreEntities(rawQuery) {
  const query = rawQuery.trim();
  const lower = query.toLowerCase();
  const city = inferCityFromQuery(query, state.city);

  const coffee = includesAny(lower, ["coffee", "咖啡", "咖啡馆", "下午茶"]);
  const dining = includesAny(query, ["晚餐", "就餐", "吃饭", "聚餐", "简餐", "餐厅", "夜宵", "小吃", "美食", "好吃", "火锅", "烧烤", "brunch"]);
  const sight = includesAny(lower, ["citywalk", "景点", "打卡", "出行", "旅游", "散步", "夜景", "路线", "博物馆", "展览", "公园", "步道"]);
  const locateHint = includesAny(query, ["附近", "周边", "哪里", "哪儿", "商圈", "同城", "地铁", "公里", "km", "区", "路"]);
  const placeSignal = includesAny(query, ["店", "馆", "咖啡", "餐", "景", "公园", "路线", "打卡", "citywalk"]);

  let intentType = "other";
  if (coffee && dining) intentType = "mixed";
  else if (coffee) intentType = "coffee";
  else if (dining) intentType = "dining";
  else if (sight) intentType = "sight";
  else if (locateHint && placeSignal) intentType = "mixed";

  const moodTags = [];
  if (includesAny(query, ["安静", "清净", "人少", "松弛"])) moodTags.push("quiet");
  if (includesAny(query, ["热闹", "烟火", "社交", "热烈"])) moodTags.push("human");
  if (includesAny(query, ["出片", "拍照", "好看"])) moodTags.push("photo", "modern");
  if (includesAny(query, ["自然", "绿", "风景", "治愈"])) moodTags.push("nature");
  if (includesAny(query, ["人文", "历史", "文化", "复古"])) moodTags.push("culture", "heritage");
  if (includesAny(lower, ["night", "夜", "晚"])) moodTags.push("night");

  const directSearchSignal = includesAny(query, DIRECT_SEARCH_WORDS);
  const intentGroup = intentType === "sight" ? "spot" : intentType === "other" ? "unknown" : "food";
  const shouldGuide = intentGroup !== "unknown" && !directSearchSignal;

  const copyMap = {
    coffee: { actionText: "喝咖啡", placeNoun: "咖啡馆" },
    dining: { actionText: "就餐", placeNoun: "餐厅" },
    sight: { actionText: "开始逛", placeNoun: "路线" },
    mixed: { actionText: "停留", placeNoun: "地点" },
    other: { actionText: "搜索", placeNoun: "地点" },
  };

  return {
    city,
    intentType,
    intentGroup,
    shouldGuide,
    moodTags: unique(moodTags),
    actionText: copyMap[intentType].actionText,
    placeNoun: copyMap[intentType].placeNoun,
    raw: query,
    reason: shouldGuide ? "" : "识别为非寻址类意图，直接关键词检索",
  };
}

function scoreByTags(sourceTags, targetTags) {
  let score = 0;
  sourceTags.forEach((tag) => {
    if (targetTags.includes(tag)) score += 1;
  });
  return score;
}

function findOptionByValue(options, value) {
  return options.find((item) => item.value === value);
}

function rankCatalog(catalog, seedTags, booster) {
  return catalog
    .map((item) => {
      let score = scoreByTags(seedTags, item.tags || []);
      if (booster) score += booster(item);
      return { ...item, score };
    })
    .sort((a, b) => b.score - a.score);
}

function getAreaOptions(entities) {
  const areaPool = CITY_AREAS[entities.city] || CITY_AREAS["上海"];
  const intentTag = entities.intentType === "sight" ? "walk" : entities.intentType;
  const scored = rankCatalog(areaPool, [intentTag, ...entities.moodTags], (area) => {
    if (entities.intentType === "mixed") return 1;
    if (entities.intentType === "coffee" && area.tags.includes("coffee")) return 2;
    if (entities.intentType === "dining" && area.tags.includes("dining")) return 2;
    return 0;
  });

  return scored.slice(0, 12).map((area) => ({
    value: area.id,
    label: `${area.name}｜${area.feature}`,
    tags: area.tags,
    name: area.name,
  }));
}

function getSceneOptions(selectedAreaOption, entities) {
  const areaTags = selectedAreaOption?.tags || [];
  const intentTag = entities.intentType === "sight" ? "walk" : entities.intentType;

  const scored = rankCatalog(SCENE_CATALOG, [...areaTags, ...entities.moodTags, intentTag], (scene) => {
    if (entities.intentType === "coffee" && scene.tags.includes("coffee")) return 2;
    if (entities.intentType === "dining" && scene.tags.includes("dining")) return 2;
    if (entities.intentType === "sight" && (scene.tags.includes("nature") || scene.tags.includes("walk"))) return 2;
    return 0;
  });

  return scored.slice(0, 12).map((scene) => ({
    value: scene.id,
    label: scene.label,
    tags: scene.tags,
  }));
}

function getVibeOptions(selectedSceneOption, entities, selectedAreaOption) {
  const seedTags = [...(selectedSceneOption?.tags || []), ...(selectedAreaOption?.tags || []), ...entities.moodTags];

  const scored = rankCatalog(VIBE_CATALOG, seedTags, (vibe) => {
    if (entities.intentType === "coffee" && vibe.tags.includes("coffee")) return 2;
    if (entities.intentType === "sight" && vibe.tags.includes("nature")) return 1;
    return 0;
  });

  return scored.slice(0, 12).map((vibe) => ({
    value: vibe.id,
    label: vibe.label,
    tags: vibe.tags,
  }));
}

function getPreferenceOptions(entities, selectedSceneOption, selectedVibeOption) {
  const pool = entities.intentGroup === "food" ? FOOD_FEATURES : SPOT_FEATURES;
  const seedTags = [...(selectedSceneOption?.tags || []), ...(selectedVibeOption?.tags || []), ...entities.moodTags];

  const scored = rankCatalog(pool, seedTags, (item) => {
    if (entities.intentType === "coffee" && item.tags.includes("coffee")) return 2;
    if (entities.intentType === "dining" && item.tags.includes("dining")) return 2;
    if (entities.intentType === "sight" && item.tags.includes("walk")) return 1;
    return 0;
  });

  return scored.slice(0, 10).map((item) => ({
    value: item.id,
    label: item.label,
    tags: item.tags,
  }));
}

function getConstraintOptions(entities, selectedPreferenceOption) {
  const pool = entities.intentGroup === "food" ? FOOD_CONSTRAINTS : SPOT_CONSTRAINTS;
  const seedTags = [...(selectedPreferenceOption?.tags || []), ...entities.moodTags];

  const scored = rankCatalog(pool, seedTags, () => 0);

  return scored.slice(0, 10).map((item) => ({
    value: item.id,
    label: item.label,
    tags: item.tags,
  }));
}

function buildStepDefinitions() {
  const entities = state.entities;
  const areaOptions = getAreaOptions(entities);
  const selectedArea = findOptionByValue(areaOptions, state.answers.area);

  const sceneOptions = getSceneOptions(selectedArea, entities);
  const selectedScene = findOptionByValue(sceneOptions, state.answers.scene);

  const vibeOptions = getVibeOptions(selectedScene, entities, selectedArea);
  const selectedVibe = findOptionByValue(vibeOptions, state.answers.vibe);

  const preferenceOptions = getPreferenceOptions(entities, selectedScene, selectedVibe);
  const selectedPreference = findOptionByValue(preferenceOptions, state.answers.preference);

  const constraintOptions = getConstraintOptions(entities, selectedPreference);

  const steps = [
    {
      id: "area",
      title: `你希望在${entities.city}哪里${entities.actionText}？`,
      options: areaOptions,
    },
    {
      id: "scene",
      title: selectedArea ? `在${selectedArea.name}，你更想要什么场景？` : "自然与人文，你更青睐哪个场景？",
      options: sceneOptions,
    },
    {
      id: "vibe",
      title: selectedScene ? `围绕「${selectedScene.label}」，你心仪哪种氛围？` : "你心仪的氛围感是什么？",
      options: vibeOptions,
    },
    {
      id: "preference",
      title:
        entities.intentGroup === "food"
          ? "这次更看重哪类店内特征？"
          : "这次更看重哪类路线特征？",
      options: preferenceOptions,
    },
    {
      id: "constraint",
      title:
        entities.intentGroup === "food"
          ? "最后补一个到店硬条件，帮你收口"
          : "最后补一个出行硬条件，帮你收口",
      options: constraintOptions,
    },
  ];

  const optionMap = {};
  steps.forEach((step) => {
    optionMap[step.id] = step.options;
  });
  state.stepOptionsById = optionMap;

  return steps;
}

function getAnswerLabel(step, value) {
  if (!value || value === "skip") return "";
  const match = step.options.find((opt) => opt.value === value);
  return match ? match.label : value;
}

function getResolvedAnswer(stepId) {
  const value = state.answers[stepId];
  if (!value || value === "skip") return "";
  const options = state.stepOptionsById[stepId] || [];
  const option = options.find((item) => item.value === value);
  return option ? option.label : value;
}

function getNextStep() {
  const steps = buildStepDefinitions();
  const answeredCount = steps.filter((step) => Boolean(state.answers[step.id])).length;
  const current = steps.find((step) => !state.answers[step.id]) || null;
  return { steps, answeredCount, current };
}

function renderSelectedChips(steps) {
  const chips = [];
  for (const step of steps) {
    const label = getAnswerLabel(step, state.answers[step.id]);
    if (!label) continue;
    chips.push(label);
  }

  if (!chips.length) {
    dom.selectedChips.innerHTML = "";
    dom.selectedChips.style.display = "none";
    return;
  }

  dom.selectedChips.style.display = "flex";
  dom.selectedChips.innerHTML = chips
    .slice(0, 5)
    .map((text) => `<span class="selected-chip">${escapeHtml(text)}</span>`)
    .join("");
}

function stopBubbleEngine() {
  bubbleEngine.running = false;
  if (bubbleEngine.rafId) {
    cancelAnimationFrame(bubbleEngine.rafId);
    bubbleEngine.rafId = null;
  }
  bubbleEngine.active = [];
  bubbleEngine.settled = [];
  bubbleEngine.occupied = [];
  bubbleEngine.queue = [];
  bubbleEngine.spawnAcc = 0;
  bubbleEngine.lastTs = 0;
  bubbleEngine.noSpaceStreak = 0;
}

function formatBubbleLabel(text) {
  return text.replace("｜", "<br />");
}

function randomCloudRadius() {
  return [
    "49% 51% 54% 46% / 58% 44% 56% 42%",
    "56% 44% 50% 50% / 48% 62% 38% 52%",
    "46% 54% 52% 48% / 52% 42% 58% 48%",
    "52% 48% 45% 55% / 46% 58% 42% 54%",
    "48% 52% 55% 45% / 54% 46% 60% 40%",
    "54% 46% 57% 43% / 47% 56% 44% 53%",
  ][Math.floor(Math.random() * 6)];
}

function intersectsAABB(a, b, gap = bubbleEngine.gap) {
  return !(
    a.x + a.w + gap <= b.x ||
    b.x + b.w + gap <= a.x ||
    a.y + a.h + gap <= b.y ||
    b.y + b.h + gap <= a.y
  );
}

function computeStopYForBox(x, w, h) {
  let target = bubbleEngine.padding;

  for (const reserved of bubbleEngine.occupied) {
    const overlapX = !(x + w + bubbleEngine.gap <= reserved.x || reserved.x + reserved.w + bubbleEngine.gap <= x);
    if (!overlapX) continue;
    target = Math.max(target, reserved.y + reserved.h + bubbleEngine.gap);
  }

  return target;
}

function spawnBubble(onPick) {
  if (!bubbleEngine.queue.length) return;
  if (bubbleEngine.active.length >= bubbleEngine.maxActive) return;

  const option = bubbleEngine.queue.shift();
  const pureLabel = option.label.replace("｜", "");
  const columnCount = bubbleEngine.areaW < 360 ? 2 : 3;
  const laneCap =
    Math.floor(
      (bubbleEngine.areaW - bubbleEngine.padding * 2 - bubbleEngine.gap * (columnCount - 1)) /
        columnCount,
    ) - 4;
  const maxBubbleWidth = Math.max(96, laneCap);
  const estimatedWidth = clamp(52 + pureLabel.length * 4.8, 88, maxBubbleWidth);
  const lines = Math.max(option.label.includes("｜") ? 2 : 1, Math.ceil(pureLabel.length / (estimatedWidth < 126 ? 7 : 10)));
  const width = estimatedWidth;
  const height = clamp(46 + lines * 14 + Math.floor(Math.random() * 8), 58, 90);

  const minX = bubbleEngine.padding;
  const maxX = bubbleEngine.areaW - bubbleEngine.padding - width;
  if (maxX <= minX) {
    // 临时放不下时回队列，后续重试，避免选项被吞掉。
    bubbleEngine.noSpaceStreak += 1;
    bubbleEngine.queue.push(option);
    return;
  }

  const tries = 220;
  const candidates = [];
  for (let i = 0; i < tries; i += 1) {
    const x = minX + Math.random() * (maxX - minX);
    const stopY = computeStopYForBox(x, width, height);
    const rect = { x, y: stopY, w: width, h: height };
    if (stopY + height > bubbleEngine.areaH - bubbleEngine.padding) continue;

    // 同一时刻的上浮气泡不占用相同竖向通道，避免路途中重叠。
    const overlapsActiveLane = bubbleEngine.active.some((active) => {
      return !(x + width + bubbleEngine.gap <= active.x || active.x + active.w + bubbleEngine.gap <= x);
    });
    if (overlapsActiveLane) continue;
    candidates.push(rect);
  }

  if (!candidates.length) {
    bubbleEngine.noSpaceStreak += 1;
    const retryBudget = Math.max(12, bubbleEngine.queue.length * 3);
    // 多给几轮重试机会，避免瞬时冲突导致只剩极少气泡。
    if (bubbleEngine.active.length || bubbleEngine.noSpaceStreak < retryBudget) {
      bubbleEngine.queue.push(option);
    }
    return;
  }
  bubbleEngine.noSpaceStreak = 0;

  candidates.sort((a, b) => a.y - b.y);
  const pickFromTopN = Math.min(10, candidates.length);
  const picked = candidates[Math.floor(Math.random() * pickFromTopN)];

  const startY = bubbleEngine.areaH + Math.random() * 70 + 22;

  const node = document.createElement("button");
  node.className = "bubble-node";
  node.style.width = `${Math.round(width)}px`;
  node.style.height = `${Math.round(height)}px`;
  node.style.borderRadius = randomCloudRadius();
  node.style.transform = `translate(${picked.x}px, ${startY}px)`;
  node.innerHTML = formatBubbleLabel(option.label);

  node.addEventListener("click", () => {
    onPick(option);
  });

  dom.cloudArea.appendChild(node);

  // 生成时锁定最终占位；后到气泡只能避让，不会反向挤压先到气泡。
  bubbleEngine.occupied.push({
    x: picked.x,
    y: picked.y,
    w: width,
    h: height,
  });

  bubbleEngine.active.push({
    option,
    node,
    x: picked.x,
    y: startY,
    w: width,
    h: height,
    stopY: picked.y,
    speed: 0.25 + Math.random() * 0.09,
  });
}

function settleBubble(bubble) {
  bubble.y = bubble.stopY;
  bubble.node.style.transform = `translate(${bubble.x}px, ${bubble.y}px)`;
  bubbleEngine.settled.push({
    x: bubble.x,
    y: bubble.y,
    w: bubble.w,
    h: bubble.h,
  });
}

function tickBubble(ts) {
  if (!bubbleEngine.running) return;
  if (!bubbleEngine.lastTs) bubbleEngine.lastTs = ts;

  const delta = ts - bubbleEngine.lastTs;
  bubbleEngine.lastTs = ts;
  bubbleEngine.spawnAcc += delta;

  while (bubbleEngine.spawnAcc >= bubbleEngine.spawnInterval) {
    bubbleEngine.spawnAcc -= bubbleEngine.spawnInterval;
    spawnBubble(bubbleEngine.onPick);
    if (!bubbleEngine.queue.length) break;
  }

  for (let i = bubbleEngine.active.length - 1; i >= 0; i -= 1) {
    const bubble = bubbleEngine.active[i];
    bubble.y -= bubble.speed * delta;

    if (bubble.y <= bubble.stopY) {
      settleBubble(bubble);
      bubbleEngine.active.splice(i, 1);
      spawnBubble(bubbleEngine.onPick);
      continue;
    }

    bubble.node.style.transform = `translate(${bubble.x}px, ${bubble.y}px)`;
  }

  bubbleEngine.rafId = requestAnimationFrame(tickBubble);
}

function startBubbleEngine(step, onPick) {
  stopBubbleEngine();
  dom.cloudArea.innerHTML = "";

  bubbleEngine.areaW = dom.cloudArea.clientWidth;
  bubbleEngine.areaH = dom.cloudArea.clientHeight;
  bubbleEngine.onPick = onPick;
  bubbleEngine.queue = shuffle(step.options);
  bubbleEngine.running = true;
  bubbleEngine.spawnInterval = bubbleEngine.areaW < 340 ? 170 : 140;

  for (let i = 0; i < bubbleEngine.maxActive; i += 1) {
    spawnBubble(onPick);
  }

  bubbleEngine.rafId = requestAnimationFrame(tickBubble);
}

function scoreDistance(distance, km) {
  if (distance === "all") return 0;
  const limit = Number(distance);
  if (Number.isNaN(limit)) return 0;
  if (km <= limit) return 2;
  if (km <= limit + 1.5) return 1;
  return -1;
}

function lookupTagsFromAnswers() {
  const tags = [];
  ["area", "scene", "vibe", "preference", "constraint"].forEach((stepId) => {
    const value = state.answers[stepId];
    if (!value) return;
    const options = state.stepOptionsById[stepId] || [];
    const option = options.find((item) => item.value === value);
    if (option?.tags) tags.push(...option.tags);
  });
  return unique(tags);
}

function buildFinalQuery() {
  const areaOption = findOptionByValue(state.stepOptionsById.area || [], state.answers.area);
  const scene = getResolvedAnswer("scene");
  const vibe = getResolvedAnswer("vibe");
  const preference = getResolvedAnswer("preference");
  const constraint = getResolvedAnswer("constraint");

  const bits = [
    state.entities.city,
    areaOption?.name || "",
    scene,
    vibe,
    preference,
    constraint,
    state.entities.placeNoun,
  ].filter(Boolean);

  return unique(bits).join(" ");
}

function runSearchResults() {
  const tags = lookupTagsFromAnswers();
  const group = state.entities.intentGroup;
  const targetType = group === "spot" ? "spot" : "food";

  const options = state.stepOptionsById.area || [];
  const areaOption = options.find((opt) => opt.value === state.answers.area);
  const areaName = areaOption?.name || "";

  const pool = POIS.filter((item) => item.city === state.entities.city && item.type === targetType);

  const scored = pool
    .map((item) => {
      let score = 1;
      score += scoreDistance(state.distance, item.distanceKm);
      score += scoreByTags(tags, item.tags);
      if (areaName && item.zone.includes(areaName.slice(0, 2))) score += 2;
      if (state.entities.intentType === "coffee" && item.tags.includes("coffee")) score += 2;
      if (state.entities.intentType === "dining" && item.tags.includes("dining")) score += 2;
      if (state.entities.intentType === "sight" && (item.tags.includes("nature") || item.tags.includes("walk"))) score += 2;
      return { ...item, score };
    })
    .sort((a, b) => b.score - a.score);

  return scored.slice(0, 4);
}

function runKeywordSearch() {
  const query = state.query;
  const entities = state.entities;
  const seedTags = [...entities.moodTags];

  if (entities.intentType === "coffee") seedTags.push("coffee");
  if (entities.intentType === "dining") seedTags.push("dining");
  if (entities.intentType === "sight") seedTags.push("walk", "nature");

  const pool = POIS.filter((item) => item.city === entities.city);

  const scored = pool
    .map((item) => {
      let score = scoreDistance(state.distance, item.distanceKm);
      score += scoreByTags(seedTags, item.tags);
      if (query.includes(item.zone.slice(0, 2))) score += 2;
      if (query.includes(item.name.slice(0, 2))) score += 1;
      if (entities.intentType === "other") score += 1;
      return { ...item, score };
    })
    .sort((a, b) => b.score - a.score);

  return scored.slice(0, 4);
}

function renderResults(results, context = {}) {
  dom.resultArea.classList.remove("hidden");
  const renderedQuery = escapeHtml(context.finalQuery || state.finalQuery || state.query);
  const strategy = escapeHtml(context.strategy || "基于多步收敛结果推荐");

  if (!results.length) {
    dom.resultArea.innerHTML = `
      <p class="result-head">推荐结果（0）</p>
      <p class="result-query">搜索Query：${renderedQuery}</p>
      <p class="result-strategy">${strategy}</p>
      <article class="result-item">
        <div class="result-thumb style-1"></div>
        <div class="result-main">
          <div class="result-title-row">
            <p class="result-title">暂无匹配</p>
            <span class="result-rate">★★★★☆ 4.6</span>
          </div>
          <p class="result-sub">📍 建议放宽条件</p>
          <p class="result-desc">当前条件过窄，建议回退一步放宽选择。</p>
        </div>
      </article>
    `;
    return;
  }

  dom.resultArea.innerHTML = `
    <p class="result-head">推荐结果（${results.length}）</p>
    <p class="result-query">搜索Query：${renderedQuery}</p>
    <p class="result-strategy">${strategy}</p>
    ${results
      .map((item, index) => {
        const rating = Number(item.rating) || getPseudoRating(item.name);
        const coverMeta = getResultCoverMeta(index);
        const chips = [
          `#${item.zone}`,
          `${item.distanceKm}km`,
          item.price ? `人均￥${item.price}` : "",
          item.crowd === "low" ? "人流低" : item.crowd === "high" ? "热门" : "人流中等",
        ].filter(Boolean);

        return `
          <article class="result-item">
            <div class="result-thumb ${coverMeta.className}"${coverMeta.styleAttr}></div>
            <div class="result-main">
              <div class="result-title-row">
                <p class="result-title">${escapeHtml(item.name)}</p>
                <span class="result-rate">★★★★★ ${rating.toFixed(1)}</span>
              </div>
              <p class="result-sub">📍 ${item.distanceKm}km ${item.price ? `| ${item.price}元/人` : ""}</p>
              <p class="result-desc">${escapeHtml(item.desc)}</p>
              <div class="result-meta">${chips.map((tag) => `<span class="meta-chip">${escapeHtml(tag)}</span>`).join("")}</div>
            </div>
          </article>
        `;
      })
      .join("")}
  `;
}

function launchFireworks() {
  const sparks = 24;
  const centerX = dom.cloudArea.clientWidth * 0.5;
  const centerY = dom.cloudArea.clientHeight * 0.45;

  for (let i = 0; i < sparks; i += 1) {
    const spark = document.createElement("span");
    spark.className = "firework";

    const radius = 35 + Math.random() * 80;
    const angle = (Math.PI * 2 * i) / sparks;
    const dx = Math.cos(angle) * radius;
    const dy = Math.sin(angle) * radius;

    spark.style.left = `${centerX}px`;
    spark.style.top = `${centerY}px`;
    spark.style.setProperty("--dx", `${dx}px`);
    spark.style.setProperty("--dy", `${dy}px`);
    spark.style.background = ["#ffe357", "#ffd1df", "#9ee6ff", "#a8f6c9"][i % 4];

    dom.cloudArea.appendChild(spark);
    window.setTimeout(() => spark.remove(), 860);
  }
}

function finalizeFlow(steps) {
  state.finished = true;
  stopBubbleEngine();
  state.finalQuery = buildFinalQuery();
  dom.nextStepBtn.textContent = "😫 不喜欢";
  dom.nextStepBtn.classList.add("is-dislike");

  dom.currentQuestion.textContent = "条件收敛完成，正在生成结果";
  dom.customAnswerInput.value = "";
  dom.customAnswerInput.placeholder = "已收敛完成，可返回修改条件";

  dom.cloudArea.innerHTML = '<div class="cloud-finished">条件已收敛，<br />正在生成结果</div>';
  launchFireworks();

  window.setTimeout(() => {
    dom.cloudArea.classList.add("collapsing");
  }, 980);

  window.setTimeout(() => {
    renderResults(runSearchResults(), {
      finalQuery: state.finalQuery,
      strategy: "AI已按区域→场景→氛围→偏好→约束完成收口",
    });
  }, 1450);

  dom.stepText.textContent = `第${steps.length}步/共${steps.length}步`;
}

function renderDirectSearchMode() {
  state.finished = true;
  state.mode = "keyword";
  state.finalQuery = state.query;
  dom.nextStepBtn.textContent = "😫 不喜欢";
  dom.nextStepBtn.classList.add("is-dislike");

  stopBubbleEngine();
  dom.stepText.textContent = "关键词直搜";
  dom.currentQuestion.textContent = "当前query不是典型寻址意图，已直接执行关键词搜索";
  dom.selectedChips.style.display = "flex";
  dom.selectedChips.innerHTML = `<span class="selected-chip">${escapeHtml(state.entities.reason)}</span>`;
  dom.customAnswerInput.value = "";
  dom.customAnswerInput.placeholder = "可返回首页调整 query 再试";
  dom.cloudArea.innerHTML = "";
  dom.cloudArea.classList.add("collapsing");

  renderResults(runKeywordSearch(), {
    finalQuery: state.finalQuery,
    strategy: "未进入多步引导，直接执行关键词搜索",
  });
}

function renderGuideStep() {
  const { steps, answeredCount, current } = getNextStep();

  dom.landingQuery.textContent = `「${state.query}」`;
  renderSelectedChips(steps);

  if (!current) {
    finalizeFlow(steps);
    return;
  }

  state.finished = false;
  state.mode = "guide";
  dom.nextStepBtn.textContent = "→";
  dom.nextStepBtn.classList.remove("is-dislike");
  dom.resultArea.classList.add("hidden");
  dom.cloudArea.classList.remove("collapsing");

  dom.stepText.textContent = `第${answeredCount + 1}步/共${steps.length}步`;
  dom.currentQuestion.textContent = current.title;
  dom.customAnswerInput.placeholder = `都不是我想要的：${current.title}`;

  startBubbleEngine(current, (pickedOption) => {
    state.answers[current.id] = pickedOption.value;
    dom.customAnswerInput.value = "";
    showToast(`已选择：${pickedOption.label}`);
    renderGuideStep();
  });
}

function openGuideView() {
  const query = dom.homeGuideInput.value.trim() || "上海氛围咖啡馆";
  closeFeedbackSheet();
  state.query = query;
  state.entities = parseCoreEntities(query);
  state.answers = {};
  state.finished = false;
  state.finalQuery = "";

  dom.homeView.classList.add("hidden");
  dom.guideView.classList.remove("hidden");
  dom.resultArea.classList.add("hidden");
  dom.cloudArea.classList.remove("collapsing");

  if (state.entities.shouldGuide) {
    renderGuideStep();
  } else {
    renderDirectSearchMode();
  }
}

function closeGuideView() {
  stopBubbleEngine();
  closeFeedbackSheet();
  dom.guideView.classList.add("hidden");
  dom.homeView.classList.remove("hidden");
  dom.resultArea.classList.add("hidden");
  dom.cloudArea.classList.remove("collapsing");
}

function bootstrap() {
  dom.distanceOptions.forEach((button) => {
    button.addEventListener("click", () => {
      state.distance = button.dataset.distance;
      dom.distanceOptions.forEach((node) => node.classList.remove("active"));
      button.classList.add("active");
    });
  });

  dom.openGuideBtn.addEventListener("click", openGuideView);
  if (dom.openGuideSearchBtn) {
    dom.openGuideSearchBtn.addEventListener("click", openGuideView);
  }
  dom.entryGuideBtn.addEventListener("click", openGuideView);
  dom.distanceTitle.addEventListener("click", openGuideView);

  dom.backBtn.addEventListener("click", closeGuideView);

  if (dom.feedbackSheetMask) {
    dom.feedbackSheetMask.addEventListener("click", closeFeedbackSheet);
  }
  if (dom.feedbackCloseBtn) {
    dom.feedbackCloseBtn.addEventListener("click", closeFeedbackSheet);
  }
  if (dom.feedbackReasonList) {
    dom.feedbackReasonList.querySelectorAll(".feedback-reason").forEach((button) => {
      button.addEventListener("click", () => toggleFeedbackReason(button));
    });
  }
  if (dom.feedbackSubmitBtn) {
    syncFeedbackSubmitState();
    dom.feedbackSubmitBtn.addEventListener("click", () => {
      if (!state.feedbackReasons.length) return;
      const reasons = state.feedbackReasons.join("、");
      closeFeedbackSheet();
      showToast(`感谢反馈：${reasons}`);
    });
  }

  dom.nextStepBtn.addEventListener("click", () => {
    if (state.finished || state.mode === "keyword") {
      openFeedbackSheet();
      return;
    }

    const { current } = getNextStep();
    if (!current) {
      showToast("已到最后一步");
      return;
    }

    const custom = dom.customAnswerInput.value.trim();
    if (custom) {
      state.answers[current.id] = custom;
    } else if (!state.answers[current.id]) {
      state.answers[current.id] = "skip";
    }

    dom.customAnswerInput.value = "";
    renderGuideStep();
  });
}

bootstrap();

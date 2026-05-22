const dimensions = {
  LM: {
    left: { code: "L", name: "剧情沉浸" },
    right: { code: "M", name: "强度计算" },
    label: "剧情党 / 强度党",
  },
  XP: {
    left: { code: "X", name: "XP驱动" },
    right: { code: "P", name: "资源规划" },
    label: "XP抽卡 / 规划抽卡",
  },
  AR: {
    left: { code: "A", name: "作业复现" },
    right: { code: "R", name: "凹图研究" },
    label: "作业党 / 凹图党",
  },
  BC: {
    left: { code: "B", name: "基建秩序" },
    right: { code: "C", name: "长草随缘" },
    label: "基建狂魔 / 长草咸鱼",
  },
};

const questions = [
  q("主线新章开放，你的第一反应是？", "LM", "把剧情、档案和台词全看完，先搞懂这次刀在哪里", "先看新机制和关卡强度，奖励拿稳后再补剧情"),
  q("你评价一个六星干员时最先看什么？", "LM", "角色设定、语音、立绘和剧情位置", "技能倍率、模组收益、就业面和高难表现"),
  q("活动商店快毕业了，你会优先换？", "LM", "家具、信物、剧情相关收藏和纪念感强的东西", "材料效率最高、未来精二专三最缺的东西"),
  q("看到玩家争论某个角色强不强，你更容易加入哪边？", "LM", "先说这个角色为什么有人喜欢，强度不是唯一价值", "直接拆技能轴、对比竞品和实战场景"),

  q("限定池来了，但你攒的玉只够 60 抽。你会？", "XP", "喜欢就抽，博士的心动不等复刻", "看未来卡池和井数，不符合计划就忍住"),
  q("一个强力干员你没有特别喜欢，但社区评价很高。你会？", "XP", "没有感觉就跳过，仓库不是招聘会", "泛用性足够高就抽，后续关卡会感谢现在的自己"),
  q("皮肤上架时你的判断标准是？", "XP", "对味就买，哪怕干员一年只上场两次", "常用、性价比和源石预算都过线才买"),
  q("朋友劝你抽一个未来会很有用的干员，你心里想的是？", "XP", "未来很远，但我现在就想看 TA 在首页值班", "把未来池子排一下，能塞进预算就拿下"),

  q("危机合约或高难复刻第一天，你通常会？", "AR", "先找稳定作业，把奖励拿完再说", "自己进图试机制，阵线崩了也要知道为什么"),
  q("抄作业时发现少一个核心干员，你会？", "AR", "继续找低配替代作业，稳定最重要", "把轴拆开，试着用自己的box改打法"),
  q("关卡连续失败十几次，你更可能？", "AR", "换一份攻略，节省理智和时间", "继续微调部署顺序，差一点就能过"),
  q("你最享受的通关瞬间是？", "AR", "跟着作业一次成型，全自动代理稳得像流水线", "最后一秒卡费放下关键干员，靠自己排出来"),

  q("早上醒来看到基建满仓，你会？", "BC", "立刻上线换班，制造站不能停", "想起来再说，赤金不会因为我晚点就离家出走"),
  q("你的日常理智管理更像？", "BC", "有计划刷材料，活动、剿灭、芯片按表走", "有空就清，没空溢出也不焦虑"),
  q("肉鸽月度任务刷新后，你通常？", "BC", "尽快打完，顺手刷收藏和结局", "等有兴致再进，可能月底才想起来"),
  q("公开招募标签刷出高级资深干员，你会？", "BC", "截图、查组合、锁标签，流程严谨", "先激动，确认没点错就行"),

  q("新机制说明很长，你会怎么读？", "LM", "认真读文本和敌方设定，机制也是世界观的一部分", "抓关键词：减伤、阻挡、眩晕、真伤，能打就行"),
  q("资源只够精二一个干员，你倾向于？", "XP", "精二最喜欢的角色，让 TA 先拥有完整形态", "精二当前收益最高的核心位"),
  q("自动代理突然翻车，你会？", "AR", "找一份更稳的代理打法替换", "复盘帧数和信赖变化，把轴修回来"),
  q("连续几天没上线后，你的状态是？", "BC", "补排班、补周常、补剿灭，尽量把缺口追回来", "回岛看看大家，今天能清多少算多少"),
];

const typeTitles = {
  LXAB: "档案馆值班的满勤博士",
  LXAC: "跟着心走的剧情巡礼者",
  LXRB: "会为本命凹轴的考据派",
  LXRC: "随缘但很会沉浸的泰拉旅人",
  LPAB: "预算清楚的剧情收藏家",
  LPAC: "温和规划型云端博士",
  LPRB: "考据排轴两手抓的学术博士",
  LPRC: "慢热长线型罗德岛观察员",
  MXAB: "强度XP双修的满勤执行官",
  MXAC: "凭感觉抽卡的效率派",
  MXRB: "高难实验室里的爆肝博士",
  MXRC: "灵感型战术玩家",
  MPAB: "标准答案式资源管理者",
  MPAC: "轻量规划型养老博士",
  MPRB: "罗德岛精算战术官",
  MPRC: "冷静佛系的后勤顾问",
};

const axisProfiles = {
  L: ["你会把剧情、台词和人物关系当成游玩体验的核心资产。", "你适合慢慢补档案和支线，别让社区节奏替你决定角色价值。"],
  M: ["你擅长从机制、倍率和就业环境里判断一个干员的实际价值。", "你适合提前建立养成优先级，避免材料被临时热度打乱。"],
  X: ["你的抽卡更听从审美和情绪反馈，首页助理通常很有个人风格。", "建议保留一条最低安全线，避免喜欢的限定突然出现时弹尽粮绝。"],
  P: ["你对资源曲线和卡池顺序敏感，能把合成玉用在确定收益上。", "可以给纯爱抽卡留一个小预算，规划也需要一点呼吸空间。"],
  A: ["你重视稳定、高效和可复现，拿奖励的路径通常很干净。", "遇到喜欢的关卡可以先自己试十分钟，再决定是否查攻略。"],
  R: ["你享受拆机制和调部署轴，失败记录也是你的战术素材。", "注意给自己设置止损线，别让一次通关消耗整晚心力。"],
  B: ["你对日常、基建和周期任务有秩序感，账号成长非常稳。", "偶尔允许低收益选择，游戏不必每天都像排班表。"],
  C: ["你把明日方舟当作可随时回来的据点，不容易被日常绑架。", "建议固定一个低负担上线动作，避免错过真正想要的活动资源。"],
};

const state = {
  index: 0,
  answers: [],
};

const introScreen = document.querySelector("#intro-screen");
const dimensionDock = document.querySelector("#dimension-dock");
const testScreen = document.querySelector("#test-screen");
const resultScreen = document.querySelector("#result-screen");
const questionIndex = document.querySelector("#question-index");
const questionTitle = document.querySelector("#question-title");
const answersEl = document.querySelector("#answers");
const progressBar = document.querySelector("#progress-bar");
const progressText = document.querySelector("#progress-text");
const progressRing = document.querySelector(".progress-ring");

document.querySelector("#start-btn").addEventListener("click", startTest);
document.querySelector("#preview-btn").addEventListener("click", () => dimensionDock.scrollIntoView({ behavior: "smooth" }));
document.querySelector("#back-btn").addEventListener("click", goBack);
document.querySelector("#reset-btn").addEventListener("click", resetTest);
document.querySelector("#retake-btn").addEventListener("click", resetTest);
document.querySelector("#share-btn").addEventListener("click", copyResult);

function q(title, dimension, left, right) {
  return {
    title,
    dimension,
    options: [
      { text: left, value: -2 },
      { text: "更接近前者，但偶尔也会看情况", value: -1 },
      { text: "更接近后者，但不会完全固定", value: 1 },
      { text: right, value: 2 },
    ],
  };
}

function startTest() {
  introScreen.classList.add("hidden");
  dimensionDock.classList.add("hidden");
  resultScreen.classList.add("hidden");
  testScreen.classList.remove("hidden");
  state.index = 0;
  state.answers = [];
  renderQuestion();
}

function renderQuestion() {
  const current = questions[state.index];
  const pct = Math.round((state.index / questions.length) * 100);

  questionIndex.textContent = String(state.index + 1).padStart(2, "0");
  questionTitle.textContent = current.title;
  progressBar.style.width = `${pct}%`;
  progressRing.style.setProperty("--pct", `${pct}%`);
  progressText.textContent = `${pct}%`;
  answersEl.innerHTML = "";

  current.options.forEach((option, optionIndex) => {
    const btn = document.createElement("button");
    btn.className = "answer-btn";
    btn.type = "button";
    btn.innerHTML = `<span class="answer-key">${String.fromCharCode(65 + optionIndex)}</span><span>${option.text}</span>`;
    btn.addEventListener("click", () => chooseAnswer(option.value));
    answersEl.appendChild(btn);
  });

  document.querySelector("#back-btn").disabled = state.index === 0;
}

function chooseAnswer(value) {
  state.answers[state.index] = value;

  if (state.index < questions.length - 1) {
    state.index += 1;
    renderQuestion();
    return;
  }

  showResult();
}

function goBack() {
  if (state.index === 0) return;
  state.index -= 1;
  renderQuestion();
}

function resetTest() {
  state.index = 0;
  state.answers = [];
  testScreen.classList.add("hidden");
  resultScreen.classList.add("hidden");
  introScreen.classList.remove("hidden");
  dimensionDock.classList.remove("hidden");
  window.scrollTo({ top: 0, behavior: "smooth" });
}

function calculateScores() {
  const scores = { LM: 0, XP: 0, AR: 0, BC: 0 };
  questions.forEach((question, index) => {
    scores[question.dimension] += state.answers[index] || 0;
  });
  return scores;
}

function showResult() {
  const scores = calculateScores();
  const code = Object.entries(scores)
    .map(([key, value]) => (value <= 0 ? dimensions[key].left.code : dimensions[key].right.code))
    .join("");

  testScreen.classList.add("hidden");
  resultScreen.classList.remove("hidden");
  progressBar.style.width = "100%";
  progressRing.style.setProperty("--pct", "100%");
  progressText.textContent = "100%";

  document.querySelector("#result-code").textContent = code;
  document.querySelector("#result-title").textContent = typeTitles[code] || "罗德岛复合型博士";
  document.querySelector("#result-summary").textContent = buildSummary(code, scores);
  renderTags(code);
  renderBars(scores);
  renderInsights(code);
  resultScreen.scrollIntoView({ behavior: "smooth" });
}

function buildSummary(code, scores) {
  const dominant = Object.entries(scores)
    .map(([key, value]) => {
      const side = value <= 0 ? dimensions[key].left.name : dimensions[key].right.name;
      return { side, strength: Math.min(100, Math.round((Math.abs(value) / 10) * 100)) };
    })
    .sort((a, b) => b.strength - a.strength)
    .slice(0, 2)
    .map((item) => item.side)
    .join("、");

  return `你的粥PTI 类型是 ${code}。核心倾向集中在 ${dominant}：这意味着你在罗德岛的决策不是单点偏好，而是由内容消费、资源管理和通关方式共同塑形。`;
}

function renderTags(code) {
  const tagRow = document.querySelector("#result-tags");
  tagRow.innerHTML = "";
  [...code].forEach((letter) => {
    const tag = document.createElement("span");
    tag.textContent = findAxisName(letter);
    tagRow.appendChild(tag);
  });
}

function renderBars(scores) {
  const scoreBars = document.querySelector("#score-bars");
  scoreBars.innerHTML = "";

  Object.entries(scores).forEach(([key, value]) => {
    const dim = dimensions[key];
    const leftPct = Math.round(((10 - value) / 20) * 100);
    const activeName = value <= 0 ? dim.left.name : dim.right.name;
    const confidence = Math.min(99, 50 + Math.round((Math.abs(value) / 10) * 49));
    const block = document.createElement("div");
    block.className = "bar-block";
    block.innerHTML = `
      <div class="bar-head">
        <span>${dim.left.code} ${dim.left.name}</span>
        <span>${dim.right.name} ${dim.right.code}</span>
      </div>
      <div class="bar-track"><div class="bar-fill" style="width:${leftPct}%"></div></div>
      <div class="bar-head">
        <span>${activeName}</span>
        <span>置信 ${confidence}%</span>
      </div>
    `;
    scoreBars.appendChild(block);
  });
}

function renderInsights(code) {
  const profileList = document.querySelector("#profile-list");
  const adviceList = document.querySelector("#advice-list");
  profileList.innerHTML = "";
  adviceList.innerHTML = "";

  [...code].forEach((letter) => {
    const [profile, advice] = axisProfiles[letter];
    const profileItem = document.createElement("li");
    const adviceItem = document.createElement("li");
    profileItem.textContent = profile;
    adviceItem.textContent = advice;
    profileList.appendChild(profileItem);
    adviceList.appendChild(adviceItem);
  });
}

function findAxisName(letter) {
  for (const dim of Object.values(dimensions)) {
    if (dim.left.code === letter) return dim.left.name;
    if (dim.right.code === letter) return dim.right.name;
  }
  return letter;
}

async function copyResult() {
  const code = document.querySelector("#result-code").textContent;
  const title = document.querySelector("#result-title").textContent;
  const text = `我的粥PTI 是 ${code}：${title}。来测测你的罗德岛博士人格。`;

  try {
    await navigator.clipboard.writeText(text);
    document.querySelector("#share-btn").textContent = "已复制";
    setTimeout(() => (document.querySelector("#share-btn").textContent = "复制结果"), 1400);
  } catch {
    alert(text);
  }
}

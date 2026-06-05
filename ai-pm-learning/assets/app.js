const TOTAL_DAYS = 84;

const dailyTasks = [
  { day: 1, title: "定位 AI 产品经理方向", module: "转型定位", output: "完成个人能力盘点表" },
  { day: 2, title: "拆解目标岗位 JD", module: "转型定位", output: "提炼 10 个高频能力词" },
  { day: 3, title: "建立 12 周学习仪表盘", module: "转型定位", output: "确定每日学习时间和作品集方向" },
  { day: 4, title: "理解 AI / ML / DL / GenAI", module: "AI 基础", output: "画出概念关系图" },
  { day: 5, title: "理解 Token、上下文窗口、温度", module: "AI 基础", output: "写出 5 个产品影响点" },
  { day: 6, title: "理解大模型训练和推理", module: "AI 基础", output: "解释预训练、微调、对齐" },
  { day: 7, title: "复盘第一周", module: "AI 基础", output: "完成 AI 概念卡 10 张" },
  { day: 8, title: "理解模型生态", module: "AI 基础", output: "闭源/开源模型对比表" },
  { day: 9, title: "理解多模态模型", module: "AI 基础", output: "列 5 个多模态产品场景" },
  { day: 10, title: "理解模型能力边界", module: "AI 基础", output: "能力边界清单" },
  { day: 11, title: "学习幻觉产生原因", module: "AI 基础", output: "幻觉风险案例库" },
  { day: 12, title: "理解模型选择", module: "AI 基础", output: "模型选择评分表" },
  { day: 13, title: "做一次模型体验评测", module: "AI 基础", output: "3 个模型横评记录" },
  { day: 14, title: "复盘第二周", module: "AI 基础", output: "AI 能/不能做判断表" },
  { day: 15, title: "传统产品与 AI 产品差异", module: "AI 产品范式", output: "概率系统产品笔记" },
  { day: 16, title: "学习 Copilot 产品形态", module: "AI 产品范式", output: "Copilot 场景拆解" },
  { day: 17, title: "学习 Chatbot 与知识助手", module: "AI 产品范式", output: "问答类产品流程图" },
  { day: 18, title: "学习 Agent 产品形态", module: "AI 产品范式", output: "Agent 场景判断表" },
  { day: 19, title: "学习 AI 工作流产品", module: "AI 产品范式", output: "自动化流程拆解" },
  { day: 20, title: "筛选 AI 产品机会", module: "AI 产品范式", output: "机会评分矩阵" },
  { day: 21, title: "复盘第三周", module: "AI 产品范式", output: "确定 3 个作品集候选" },
  { day: 22, title: "Prompt 基础结构", module: "Prompt 与 AI UX", output: "通用 Prompt 模板" },
  { day: 23, title: "结构化输出设计", module: "Prompt 与 AI UX", output: "JSON/表格输出模板" },
  { day: 24, title: "示例驱动与约束设计", module: "Prompt 与 AI UX", output: "Few-shot 模板" },
  { day: 25, title: "自检、改写、分步执行", module: "Prompt 与 AI UX", output: "复杂任务 Prompt" },
  { day: 26, title: "AI 交互状态设计", module: "Prompt 与 AI UX", output: "等待、失败、追问、纠错状态" },
  { day: 27, title: "AI 信任体验设计", module: "Prompt 与 AI UX", output: "引用、置信度、人工确认方案" },
  { day: 28, title: "复盘第四周", module: "Prompt 与 AI UX", output: "Prompt 模板库 v1" },
  { day: 29, title: "理解 API 调用与成本", module: "AI 技术架构", output: "Token 成本估算表" },
  { day: 30, title: "理解 Embedding", module: "AI 技术架构", output: "Embedding 产品解释稿" },
  { day: 31, title: "理解 RAG 基本流程", module: "AI 技术架构", output: "RAG 架构图" },
  { day: 32, title: "学习文档切分和索引", module: "AI 技术架构", output: "知识库处理方案" },
  { day: 33, title: "学习检索、重排与引用", module: "AI 技术架构", output: "答案可追溯设计" },
  { day: 34, title: "RAG 失败案例分析", module: "AI 技术架构", output: "RAG 风险清单" },
  { day: 35, title: "复盘第五周", module: "AI 技术架构", output: "知识助手方案 v1" },
  { day: 36, title: "理解 Tool Use", module: "AI 技术架构", output: "工具调用流程图" },
  { day: 37, title: "设计工具参数", module: "AI 技术架构", output: "工具 schema 草稿" },
  { day: 38, title: "理解 Agent 规划与执行", module: "AI 技术架构", output: "Agent 执行链路" },
  { day: 39, title: "Agent 记忆与权限", module: "AI 技术架构", output: "记忆/权限边界表" },
  { day: 40, title: "人工确认与中断机制", module: "AI 技术架构", output: "高风险动作确认方案" },
  { day: 41, title: "Prompt/RAG/微调/Agent 选型", module: "AI 技术架构", output: "方案选择决策树" },
  { day: 42, title: "复盘第六周", module: "AI 技术架构", output: "AI 架构一页纸" },
  { day: 43, title: "AI PRD 的独特性", module: "AI PRD", output: "PRD 目录结构" },
  { day: 44, title: "定义用户任务与 AI 能力", module: "AI PRD", output: "用户任务地图" },
  { day: 45, title: "定义输入输出与边界", module: "AI PRD", output: "I/O 规格表" },
  { day: 46, title: "设计人机协同流程", module: "AI PRD", output: "核心流程图" },
  { day: 47, title: "设计异常与兜底", module: "AI PRD", output: "失败处理清单" },
  { day: 48, title: "定义技术协作需求", module: "AI PRD", output: "算法/后端/数据问题清单" },
  { day: 49, title: "复盘第七周", module: "AI PRD", output: "完整 AI PRD v1" },
  { day: 50, title: "理解 AI 指标体系", module: "评测与安全", output: "指标字典" },
  { day: 51, title: "设计评测集", module: "评测与安全", output: "20 条测试样本" },
  { day: 52, title: "设计人工评分 Rubric", module: "评测与安全", output: "评分规则表" },
  { day: 53, title: "学习在线反馈闭环", module: "评测与安全", output: "反馈采集方案" },
  { day: 54, title: "学习日志与可观测性", module: "评测与安全", output: "日志字段清单" },
  { day: 55, title: "上线验收设计", module: "评测与安全", output: "验收门槛表" },
  { day: 56, title: "复盘第八周", module: "评测与安全", output: "Eval 表 v1" },
  { day: 57, title: "理解 AI 风险类型", module: "评测与安全", output: "风险分类表" },
  { day: 58, title: "学习 Prompt Injection", module: "评测与安全", output: "攻击样例 10 条" },
  { day: 59, title: "隐私与数据安全", module: "评测与安全", output: "数据分级表" },
  { day: 60, title: "权限与工具调用风险", module: "评测与安全", output: "权限控制方案" },
  { day: 61, title: "内容安全与合规", module: "评测与安全", output: "安全策略清单" },
  { day: 62, title: "灰度、回滚、人工接管", module: "评测与安全", output: "上线预案" },
  { day: 63, title: "复盘第九周", module: "评测与安全", output: "上线前检查表" },
  { day: 64, title: "理解 AI 成本结构", module: "商业化与战略", output: "成本拆解表" },
  { day: 65, title: "学习定价模式", module: "商业化与战略", output: "订阅/按量/席位对比" },
  { day: 66, title: "分析 AI 产品壁垒", module: "商业化与战略", output: "壁垒分析" },
  { day: 67, title: "分析 AI 商业案例", module: "商业化与战略", output: "案例拆解" },
  { day: 68, title: "做竞品分析框架", module: "商业化与战略", output: "竞品分析模板" },
  { day: 69, title: "完成一份竞品分析", module: "商业化与战略", output: "3 款产品对比" },
  { day: 70, title: "复盘第十周", module: "商业化与战略", output: "商业化一页纸" },
  { day: 71, title: "确定作品集项目 1", module: "作品集", output: "RAG 项目 Brief" },
  { day: 72, title: "完成用户与场景分析", module: "作品集", output: "用户画像和痛点" },
  { day: 73, title: "设计知识库架构", module: "作品集", output: "数据来源与检索方案" },
  { day: 74, title: "设计核心原型", module: "作品集", output: "页面流程草图" },
  { day: 75, title: "设计评测方案", module: "作品集", output: "RAG Eval 表" },
  { day: 76, title: "完成项目故事线", module: "作品集", output: "作品集叙事稿" },
  { day: 77, title: "复盘第十一周", module: "作品集", output: "RAG 作品集 v1" },
  { day: 78, title: "确定 Agent 项目", module: "作品集", output: "Agent 项目 Brief" },
  { day: 79, title: "设计任务流程", module: "作品集", output: "Agent 任务树" },
  { day: 80, title: "设计工具与权限", module: "作品集", output: "工具调用方案" },
  { day: 81, title: "完成垂直 AI 产品方案", module: "作品集", output: "行业场景方案" },
  { day: 82, title: "打磨求职表达", module: "作品集", output: "面试讲述稿" },
  { day: 83, title: "整理作品集首页", module: "作品集", output: "作品集导航页" },
  { day: 84, title: "最终复盘与下一步", module: "作品集", output: "转型路线复盘" }
];

const storageKey = (id) => `aipm:${id}`;

function completedCount() {
  return dailyTasks.filter((task) => localStorage.getItem(storageKey(`day-${task.day}`)) === "1").length;
}

function updateProgress() {
  const done = completedCount();
  const percent = Math.round((done / TOTAL_DAYS) * 100);
  document.querySelectorAll("[data-progress-bar]").forEach((bar) => {
    bar.style.width = `${percent}%`;
  });
  document.querySelectorAll("[data-progress-text]").forEach((el) => {
    el.textContent = `${done}/${TOTAL_DAYS} 天 · ${percent}%`;
  });
}

function setCheckState(wrapper, checked) {
  if (!wrapper) return;
  wrapper.classList.toggle("done", checked);
}

function bindChecks() {
  document.querySelectorAll("input[type='checkbox'][data-task]").forEach((input) => {
    const key = storageKey(input.dataset.task);
    input.checked = localStorage.getItem(key) === "1";
    setCheckState(input.closest(".daily-card, .check-item"), input.checked);
    input.addEventListener("change", () => {
      localStorage.setItem(key, input.checked ? "1" : "0");
      setCheckState(input.closest(".daily-card, .check-item"), input.checked);
      updateProgress();
    });
  });
}

function bindNotes() {
  document.querySelectorAll("[data-note]").forEach((field) => {
    const key = storageKey(`note-${field.dataset.note}`);
    field.value = localStorage.getItem(key) || "";
    field.addEventListener("input", () => localStorage.setItem(key, field.value));
  });
}

function dayCard(task) {
  const checked = localStorage.getItem(storageKey(`day-${task.day}`)) === "1" ? "checked" : "";
  return `
    <label class="daily-card">
      <input type="checkbox" data-task="day-${task.day}" ${checked}>
      <div>
        <span class="day-num">Day ${task.day}</span>
        <h3>${task.title}</h3>
        <p>${task.module} · 产出：${task.output}</p>
      </div>
    </label>
  `;
}

function renderDailyGrid(filter = "all") {
  const grid = document.querySelector("[data-daily-grid]");
  if (!grid) return;
  const items = dailyTasks.filter((task) => {
    const isDone = localStorage.getItem(storageKey(`day-${task.day}`)) === "1";
    if (filter === "done") return isDone;
    if (filter === "todo") return !isDone;
    return true;
  });
  grid.innerHTML = items.map(dayCard).join("");
  bindChecks();
}

function renderTodayTask() {
  const box = document.querySelector("[data-today-task]");
  const dateInput = document.querySelector("[data-start-date]");
  if (!box || !dateInput) return;

  const saved = localStorage.getItem(storageKey("start-date"));
  if (saved) dateInput.value = saved;
  if (!dateInput.value) {
    const today = new Date();
    dateInput.value = today.toISOString().slice(0, 10);
    localStorage.setItem(storageKey("start-date"), dateInput.value);
  }

  function update() {
    localStorage.setItem(storageKey("start-date"), dateInput.value);
    const start = new Date(`${dateInput.value}T00:00:00`);
    const now = new Date();
    const diff = Math.floor((now - start) / 86400000) + 1;
    const day = Math.min(Math.max(diff, 1), TOTAL_DAYS);
    const task = dailyTasks[day - 1];
    box.innerHTML = `
      <div class="task-card">
        <span class="badge important">今日建议</span>
        <h3>Day ${task.day} · ${task.title}</h3>
        <p>${task.module} · 今天完成后应产出：<strong>${task.output}</strong></p>
        <label class="check-item">
          <input type="checkbox" data-task="day-${task.day}">
          <span>我已完成今天的学习和产出</span>
        </label>
      </div>
    `;
    bindChecks();
  }

  dateInput.addEventListener("change", update);
  update();
}

function bindSegments() {
  document.querySelectorAll("[data-filter]").forEach((button) => {
    button.addEventListener("click", () => {
      document.querySelectorAll("[data-filter]").forEach((btn) => btn.classList.remove("active"));
      button.classList.add("active");
      renderDailyGrid(button.dataset.filter);
    });
  });
}

function bindCopyButtons() {
  document.querySelectorAll("[data-copy-target]").forEach((button) => {
    button.addEventListener("click", async () => {
      const target = document.querySelector(button.dataset.copyTarget);
      if (!target) return;
      await navigator.clipboard.writeText(target.innerText);
      const original = button.textContent;
      button.textContent = "已复制";
      setTimeout(() => (button.textContent = original), 1200);
    });
  });
}

document.addEventListener("DOMContentLoaded", () => {
  renderTodayTask();
  renderDailyGrid("all");
  bindChecks();
  bindNotes();
  bindSegments();
  bindCopyButtons();
  updateProgress();
});

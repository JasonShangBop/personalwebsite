export type ProjectImage = {
  src: string;
  alt: string;
  width: number;
  height: number;
  caption: string;
};

export type ProjectDetailSection = (
  | {
      type: "text";
      title: string;
      body: string[];
    }
  | {
      type: "list";
      title: string;
      intro?: string;
      items: string[];
    }
) & { image?: ProjectImage };

export type ProjectDetail = {
  slug: string;
  title: string;
  shortTitle: string;
  summary: string;
  cardSummary: string;
  period: string;
  role: string;
  category: string;
  cover: string;
  flow: string[];
  visible?: boolean;
  heroImage?: ProjectImage;
  tags: string[];
  links?: { label: string; href: string }[];
  sections: ProjectDetailSection[];
};

const allProjects: ProjectDetail[] = [
  {
    slug: "smart-logistics",
    title: "牛速通 AI 浏览器与牛小福 AI 对话",
    shortTitle: "智慧物流与 AI 助手",
    category: "企业应用",
    period: "2025.06 — 2025.09",
    role: "前端开发实习生",
    cover: "truck",
    tags: ["Vue 3", "Electron", "SSE", "Dify"],
    cardSummary:
      "我参与开发牛速通的运单采集功能，独立完成牛小福对话页，让用户能沿用上文连续追问。",
    summary:
      "在牛卡福实习期间，我参与了牛运宝、牛速通和牛小福三个产品的迭代。工作从运单表格延伸到浏览器里的采集工具，再到支持多轮问答的 AI 助手。",
    flow: ["网页采集", "运单导入", "动态校验", "核对详情"],
    sections: [
      {
        type: "text",
        title: "运单表格的联动校验",
        body: [
          "在运单导入页，用户可以连续增加或删除多行配置。某个选项被一行占用后，其他行就不该再选到它。删除该行时，这个选项又需要回到候选列表里。",
          "我在 nf-form 和 nf-table 上封装了联动校验和选项去重，把字段规则与增删行的交互放到一起处理。智能录单配置、导入和详情页因此可以复用同一套表单行为。",
        ],
      },
      {
        type: "text",
        title: "等待异步加载，再采集运单",
        body: [
          "在牛速通浏览器中，我参与开发了可拖拽的悬浮采集组件。通过 VueUse 处理拖动，用 CSS 位移更新位置，让浮窗可以避开正在阅读的内容。",
          "京东物流的运单列表会异步加载。我参与了 Electron 浏览器的 WebView 通信桥开发，并完善了注入脚本。没有检测到列表时，脚本提示用户先查询。列表加载后，再逐单采集详情。为减少过早读取导致的漏采，我还调整了详情弹窗的等待时间。",
        ],
      },
      {
        type: "text",
        title: "流式回答与多轮追问",
        body: [
          "我用 Vue 3 独立开发了牛小福对话页，接入 Dify 业务智能体。收到 SSE 消息后，先缓冲数据，再逐行解析，分段显示回复。每段对话都保存并复用自己的 Dify 会话 ID，用户追问时就不用重复交代业务背景。",
        ],
      },
    ],
  },
  {
    slug: "forest-watch",
    title: "大黑山火灾检测平台",
    shortTitle: "大黑山火灾检测平台",
    category: "计算机视觉",
    period: "2024.08 — 2024.11",
    role: "Web 开发与模型设计",
    cover: "forest",
    tags: ["YOLOv8", "ASFF", "JWT"],
    cardSummary:
      "巡检人员上传照片后，可以对照原图查看火点。我参与了检测模型的设计和预警页面的开发。",
    summary:
      "大连大学附近的大黑山林木密集。围绕巡检中的山火识别需求，我参与了从检测模型设计到 Web 预警界面的开发。",
    flow: ["上传图片", "模型检测", "标记风险", "可视化预警"],
    sections: [
      {
        type: "text",
        title: "巡检照片与预警",
        body: [
          "我把上传、模型检测与可视化预警接在同一个 Web 平台里，让巡检人员能对照原图查看模型给出的判断。",
        ],
      },
      {
        type: "text",
        title: "远处的火点与近处的火焰",
        body: [
          "不同拍摄距离下，火焰在图像里占据的面积差别很大。我在 YOLOv8s 的基础上结合 DBB 和 TA 模块，引入 ASFF 检测头，在不同尺度的特征之间进行自适应融合。",
          "项目测试中，ADT-YOLOv8s 的检测准确率为 86.8%。这一数字来自项目测试集，实际巡检仍需结合现场情况判断。",
        ],
      },
      {
        type: "list",
        title: "三种角色的操作范围",
        intro: "不同用户进入同一个平台时，需要看到不同的菜单和操作。",
        items: [
          "通过 JWT 识别登录状态，使用路由守卫控制页面访问。",
          "根据管理员、巡检人员和访客的角色动态生成菜单。",
          "将操作权限细化到按钮，减少无权限用户误触。",
        ],
      },
    ],
  },
  {
    slug: "sim2real-fire",
    title: "Sim2Real-Fire 野火仿真数据集",
    shortTitle: "Sim2Real-Fire",
    category: "科研项目",
    period: "2024.02 — 2024.07",
    role: "仿真数据与对比实验",
    cover: "sim",
    links: [{ label: "GitHub · Sim2Real-Fire", href: "https://github.com/TJU-IDVLab/Sim2Real-Fire" }],
    tags: ["Python", "FARSITE", "ArcGIS Pro", "NeurIPS 2024"],
    cardSummary:
      "我参与构建了近 100 万场野火的仿真数据集。通过批量处理气象数据和多机调度，数据生成效率提升了 75%。",
    summary:
      "在应急管理部天津消防研究所的项目中，我参与了 Sim2Real-Fire 数据集和 S2R-FireTr 火灾扩散模型的研究，重点负责仿真输入准备、任务批处理和模型对比实验。该项工作收录于 NeurIPS 2024 Datasets and Benchmarks Track。",
    flow: ["地理数据", "气象预处理", "批量仿真", "模型对比"],
    sections: [
      {
        type: "text",
        title: "准备可重复的仿真输入",
        body: [
          "即使起火点相同，风向和地表可燃物的变化也会改变火线走向。我基于 LANDFIRE 数据整理了 200 和 400 平方英里两种范围的可燃物库，并用 Python 批量处理了超过 90 天的气象数据。",
        ],
      },
      {
        type: "text",
        title: "批量生成起火点并运行仿真",
        body: [
          "我在 QGIS 和 ArcGIS Pro 中整理地理数据，用 ArcPy 自动生成起火点文件，再由 Python 调用 FARSITE，在多台服务器上批量执行仿真。",
          "数据生成效率提升了 75%，累计生成近 100 万场火灾仿真数据。仿真完成后，脚本将输出转成统一格式。这样同一批结果既能拿回地图里查看，也能用于后续的预测实验。",
        ],
      },
      {
        type: "text",
        title: "用同一批样本比较模型",
        body: [
          "我参与了 Rainformer、Earthformer 等模型的对比实验。统一的数据处理流程让我们可以在相同的气象与地理条件下比较不同模型预测的火势变化。",
        ],
      },
    ],
  },
];
// Hidden projects stay in source but are excluded from cards, navigation, and routes.
export const projects = allProjects.filter(
  (project) => project.visible !== false,
);

export function getProjectBySlug(slug: string) {
  return projects.find((project) => project.slug === slug);
}

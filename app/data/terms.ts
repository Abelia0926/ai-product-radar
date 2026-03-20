export interface TermDefinition {
  id: string;
  key: string;
  aliases: string[];
  term_cn: string;
  definition: string;
  relevance: string;
  category: "model" | "agent" | "developer" | "enterprise" | "workflow" | "content";
}

export const TERMS_DICTIONARY: TermDefinition[] = [
  {
    id: "agent",
    key: "agent",
    aliases: ["agent", "agents", "AI agent", "AI agents", "智能体", "安全代理", "coding agent"],
    term_cn: "智能体",
    definition: "指能够围绕目标自主拆解步骤、调用工具并持续执行任务的 AI 系统形态，不只是单轮对话回答。",
    relevance: "在这批动态里，agent 是产品形态升级的核心关键词，代表 AI 从“回答问题”走向“直接做事”。",
    category: "agent"
  },
  {
    id: "subagent",
    key: "subagent",
    aliases: ["subagent", "subagents", "sub-agent", "sub-agents", "子智能体"],
    term_cn: "子智能体",
    definition: "指在复杂任务中由主智能体进一步调度的辅助执行单元，用于分工处理子任务。",
    relevance: "当动态提到 subagent，通常意味着产品开始支持更复杂的任务拆解、多层协作和成本优化。",
    category: "agent"
  },
  {
    id: "computer-use",
    key: "computer use",
    aliases: ["computer use", "Computer", "电脑操作", "原生 computer use"],
    term_cn: "计算机操作能力",
    definition: "指模型能够像人一样操作软件界面、点击按钮、输入内容并在真实计算机环境中执行任务的能力。",
    relevance: "它是 AI 从聊天助手升级为可执行工作代理的重要标志，尤其适用于办公和软件操作场景。",
    category: "agent"
  },
  {
    id: "agent-workflow",
    key: "agent workflow",
    aliases: ["agent workflow", "agentic workflow", "agentic workflows", "智能体工作流", "Agent 工作流"],
    term_cn: "智能体工作流",
    definition: "指围绕任务目标，由模型完成规划、工具调用、执行、观察和迭代的完整流程。",
    relevance: "这类表述说明厂商关注的已不只是模型能力本身，而是 AI 如何嵌入真实业务流程。",
    category: "workflow"
  },
  {
    id: "managed-runtime",
    key: "managed runtime",
    aliases: ["managed runtime", "托管运行时", "runtime"],
    term_cn: "托管运行时",
    definition: "指平台替开发者管理任务执行过程中的调度、状态、工具调用和运行环境的基础设施层。",
    relevance: "当产品把 agent 做成托管运行时，意味着它在从应用功能升级为开发者可调用的平台能力。",
    category: "developer"
  },
  {
    id: "api",
    key: "api",
    aliases: ["API", "api", "Agent API", "应用程序接口"],
    term_cn: "应用程序接口",
    definition: "指开发者通过程序化方式调用模型或平台能力的接口层，是 AI 能力对外输出的标准入口。",
    relevance: "在这批动态中，API 往往意味着厂商正在强化开发者生态，而不只是面向终端用户做产品。",
    category: "developer"
  },
  {
    id: "developer-tools",
    key: "developer tools",
    aliases: ["开发者工具", "developer tools", "开发者生态"],
    term_cn: "开发者工具",
    definition: "指面向程序员和技术团队、帮助其构建、集成、测试或部署 AI 能力的工具集合。",
    relevance: "当公司频繁发布开发者工具，通常说明竞争焦点正在转向平台渗透率和生态控制力。",
    category: "developer"
  },
  {
    id: "context-window",
    key: "context window",
    aliases: ["上下文窗口", "context window", "上下文长度", "100万 token 上下文", "100 万 token"],
    term_cn: "上下文窗口",
    definition: "指模型在单次处理过程中可读取和利用的信息长度上限，通常以 token 计量。",
    relevance: "上下文窗口越大，模型越适合处理长文档、复杂项目和长链路工作任务。",
    category: "model"
  },
  {
    id: "token",
    key: "token",
    aliases: ["token", "tokens"],
    term_cn: "Token",
    definition: "Token 是模型处理文本时使用的基本计量单位，可近似理解为被拆分后的词片段或字符片段。",
    relevance: "动态中提到节省 token 或更大 token 上下文，通常是在强调成本效率和长内容处理能力。",
    category: "model"
  },
  {
    id: "reasoning-model",
    key: "reasoning model",
    aliases: ["推理模型", "reasoning", "reasoning model", "推理能力"],
    term_cn: "推理模型",
    definition: "指更擅长多步分析、复杂判断和问题求解的模型类型，而不只是生成流畅文本。",
    relevance: "头部模型越来越强调 reasoning，说明竞争正在从“能说”转向“能解决复杂问题”。",
    category: "model"
  },
  {
    id: "multimodal",
    key: "multimodal",
    aliases: ["multimodal", "多模态"],
    term_cn: "多模态",
    definition: "指模型能够同时理解或生成文本、图像、音频、视频等多种信息形式的能力。",
    relevance: "多模态能力让 AI 可以进入更真实的办公、创作和软件交互场景，而不局限于文字问答。",
    category: "model"
  },
  {
    id: "small-model",
    key: "small model",
    aliases: ["小模型", "mini", "nano", "轻量模型"],
    term_cn: "小模型",
    definition: "指在体量、推理成本和延迟上更轻的模型，通常用于高并发、低成本和嵌入式场景。",
    relevance: "mini 和 nano 这类动态通常意味着公司开始布局分层模型矩阵，而不再只依赖旗舰模型。",
    category: "model"
  },
  {
    id: "model-routing",
    key: "model routing",
    aliases: ["model routing", "模型路由", "多模型调度"],
    term_cn: "模型路由",
    definition: "指系统根据任务类型、成本或复杂度，在多个模型之间自动选择和分配调用路径。",
    relevance: "当厂商推出旗舰模型之外的 mini 或 nano，往往是在为多模型调度体系铺路。",
    category: "workflow"
  },
  {
    id: "always-on-agents",
    key: "always-on agents",
    aliases: ["always-on agents", "always on agents", "持续运行的 agent", "自动运行的 Agent"],
    term_cn: "持续运行智能体",
    definition: "指无需每次人工触发、可长期在线监控并自动执行任务的智能体系统。",
    relevance: "它意味着产品从一次性交互工具进一步走向可持续替代部分流程的人机协作系统。",
    category: "agent"
  },
  {
    id: "automation",
    key: "automation",
    aliases: ["automation", "automations", "自动化", "Agent Automations"],
    term_cn: "自动化",
    definition: "指将重复性、规则性或持续性的任务交由系统自动执行，以减少人工操作。",
    relevance: "在 agent 产品里，automation 代表商业价值的放大，因为它更接近真实流程替代。",
    category: "workflow"
  },
  {
    id: "custom-skills",
    key: "custom skills",
    aliases: ["Custom Skills", "custom skills", "技能复用", "可复用技能"],
    term_cn: "自定义技能",
    definition: "指把某个任务流程固化为可重复调用的执行模板，让 agent 后续可以直接复用。",
    relevance: "这类功能说明 AI 工具正在从一次性回答升级为可积累、可沉淀的工作系统。",
    category: "workflow"
  },
  {
    id: "coding-agent",
    key: "coding agent",
    aliases: ["coding agent", "代码智能体", "编程智能体"],
    term_cn: "编程智能体",
    definition: "指不只生成代码，还能理解项目上下文、修改文件、运行测试并协助交付的软件工程型 AI。",
    relevance: "这类动态表明编程工具竞争正在从代码补全走向更完整的软件交付能力。",
    category: "agent"
  },
  {
    id: "code-review",
    key: "code review",
    aliases: ["code review", "PR 审查", "代码审查", "PR"],
    term_cn: "代码审查",
    definition: "指在代码合并前对修改内容进行质量、安全和规范检查的工程协作环节。",
    relevance: "当 AI 产品切入 code review，说明它开始进入团队协作和工程瓶颈最真实的场景。",
    category: "workflow"
  },
  {
    id: "autofix",
    key: "autofix",
    aliases: ["Autofix", "autofix", "自动修复"],
    term_cn: "自动修复",
    definition: "指系统在识别问题后直接生成并尝试应用修复方案，而不只是指出错误。",
    relevance: "自动修复比单纯发现问题更接近业务价值闭环，因为它直接减少人工修改成本。",
    category: "workflow"
  },
  {
    id: "virtual-machine",
    key: "virtual machine",
    aliases: ["虚拟机", "virtual machine", "VM", "独立虚拟机环境"],
    term_cn: "虚拟机",
    definition: "指隔离的计算环境，AI 可在其中安全地运行软件、测试修改并执行任务而不影响本地系统。",
    relevance: "在 coding agent 场景里，虚拟机让 AI 从“会写代码”升级为“能验证和执行结果”。",
    category: "developer"
  },
  {
    id: "appsec",
    key: "appsec",
    aliases: ["AppSec", "应用安全"],
    term_cn: "应用安全",
    definition: "指围绕软件应用本身进行漏洞识别、风险评估和安全修复的安全实践领域。",
    relevance: "当 AI 工具进入 AppSec，说明它正在从效率工具进入更高信任门槛的企业生产场景。",
    category: "enterprise"
  },
  {
    id: "devsecops",
    key: "devsecops",
    aliases: ["DevSecOps", "devsecops"],
    term_cn: "DevSecOps",
    definition: "指把安全能力前置并嵌入软件开发、测试、部署全过程的工程实践模式。",
    relevance: "相关动态表明 AI 正在从辅助开发扩展到持续安全治理和工程流程自动化。",
    category: "enterprise"
  },
  {
    id: "benchmark",
    key: "benchmark",
    aliases: ["benchmark", "benchmarks", "基准测试", "ARC-AGI-2"],
    term_cn: "基准测试",
    definition: "指用于衡量模型在特定任务上性能表现的一组标准化测试集或评估指标。",
    relevance: "厂商引用 benchmark 往往是为了证明模型能力，但商业价值仍取决于真实工作流落地。",
    category: "model"
  },
  {
    id: "preview",
    key: "preview",
    aliases: ["preview", "research preview", "预览版", "研究预览版", "beta"],
    term_cn: "预览版",
    definition: "指产品或模型尚未全面正式开放，而是先在小范围或测试阶段提供使用的发布状态。",
    relevance: "当动态写 preview 或 beta，通常意味着功能已成形，但仍在验证稳定性、反馈和市场接受度。",
    category: "workflow"
  },
  {
    id: "enterprise-ai",
    key: "enterprise ai",
    aliases: ["Enterprise", "enterprise", "企业AI", "企业级 AI"],
    term_cn: "企业级 AI",
    definition: "指面向组织场景部署、强调权限、审计、安全、合规与可管理性的 AI 产品形态。",
    relevance: "很多 agent 产品开始面向 enterprise，说明厂商在从个人效率工具转向更高价值客户市场。",
    category: "enterprise"
  },
  {
    id: "soc2",
    key: "soc 2",
    aliases: ["SOC 2", "SOC 2 Type II", "soc2"],
    term_cn: "SOC 2 合规",
    definition: "SOC 2 是评估企业在安全、可用性与数据管理控制方面是否达标的常见审计标准。",
    relevance: "企业 AI 产品强调 SOC 2，通常是在向客户证明其可用于受控、合规的生产环境。",
    category: "enterprise"
  },
  {
    id: "saml-sso",
    key: "saml sso",
    aliases: ["SAML SSO", "SSO", "单点登录"],
    term_cn: "单点登录",
    definition: "指企业员工可通过统一身份系统登录多个内部工具，以加强账号管理和权限控制。",
    relevance: "AI 产品支持 SSO，意味着它在向企业正式采购和组织级部署靠拢。",
    category: "enterprise"
  },
  {
    id: "audit-log",
    key: "audit log",
    aliases: ["审计日志", "audit log", "audit logs"],
    term_cn: "审计日志",
    definition: "指系统对关键操作、访问行为和任务执行记录进行留痕，便于追踪与合规管理。",
    relevance: "在企业场景中，审计日志是 AI 工具真正进入敏感工作流的重要基础能力。",
    category: "enterprise"
  },
  {
    id: "partner-network",
    key: "partner network",
    aliases: ["Partner Network", "partner network", "合作伙伴网络"],
    term_cn: "合作伙伴网络",
    definition: "指厂商通过实施伙伴、咨询伙伴和服务伙伴扩大销售、交付和行业落地能力的生态体系。",
    relevance: "当 AI 公司建设 partner network，说明竞争已经从模型本身扩展到渠道与交付能力。",
    category: "enterprise"
  },
  {
    id: "plugin-ecosystem",
    key: "plugin ecosystem",
    aliases: ["插件生态", "Marketplace", "plugins", "插件", "集成"],
    term_cn: "插件生态",
    definition: "指产品通过标准化扩展接口连接更多外部工具和系统，形成可持续扩展的平台能力。",
    relevance: "插件越多，agent 可操作的系统边界越广，产品也越接近平台而不是单点工具。",
    category: "enterprise"
  },
  {
    id: "premium-sources",
    key: "premium sources",
    aliases: ["Premium Sources", "premium sources"],
    term_cn: "高质量信息源",
    definition: "指经过筛选、可信度更高、适合研究和商业分析任务使用的信息来源集合。",
    relevance: "在 AI 搜索和研究产品中，信息源质量往往直接决定答案质量和用户信任度。",
    category: "content"
  },
  {
    id: "changelog",
    key: "changelog",
    aliases: ["changelog", "更新日志"],
    term_cn: "更新日志",
    definition: "指产品按时间记录功能迭代、修复和版本变化的页面，是观察高频迭代的重要入口。",
    relevance: "很多真正影响产品体验的小更新不会发正式公告，而是先体现在 changelog 里。",
    category: "content"
  },
  {
    id: "builder-signal",
    key: "builder signal",
    aliases: ["builder signal", "builder signals", "高信号 builder 观点"],
    term_cn: "Builder 信号",
    definition: "指来自创始人、工程负责人或核心建设者的一线公开表达，通常能提前反映产品方向和技术优先级。",
    relevance: "这类内容未必是正式事实公告，但很适合做早期预警和方向判断。",
    category: "content"
  },
  {
    id: "pedagogy",
    key: "pedagogy",
    aliases: ["pedagogy", "教学法", "教学交互"],
    term_cn: "教学法设计",
    definition: "指围绕“如何更有效教会用户”而设计的内容组织、反馈和交互方式。",
    relevance: "教育类 AI 产品不只比谁答得对，更比谁能真正帮助用户理解和掌握知识。",
    category: "content"
  }
];
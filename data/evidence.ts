export interface SourceRecord {
  id: string
  title: string
  file: string
  sourceType: 'uploaded-text' | 'derived-record' | 'official-page' | 'editorial'
  observedAt: string
  version: string
  notes: string
}

export const sources: SourceRecord[] = [
  {
    id: 'SRC-001',
    title: '推广机场品牌清单（最新版）',
    file: 'data/source/推广机场品牌清单.txt',
    sourceType: 'uploaded-text',
    observedAt: '2026-11-30',
    version: '最新版，文件修改时间 2026-11-30 15:55',
    notes: '32 家品牌主档案、套餐、价格、测速、AI/流媒体与风险记录的主要来源。品牌与套餐价格均标注“现行价格待核实”。',
  },
  {
    id: 'SRC-002',
    title: '主推光速云品牌信息',
    file: 'data/source/主推光速云品牌信息.txt',
    sourceType: 'uploaded-text',
    observedAt: '2026-10-19',
    version: '专项文件，文件修改时间 2026-11-30 12:15',
    notes: '光速云七档套餐、原始套餐条款、测速表、介绍说明与推广入口。测速日期为 2026-10-19，原文标注非晚高峰。',
  },
  {
    id: 'SRC-003',
    title: '第三方代理客户端',
    file: 'data/source/第三方代理客户端.txt',
    sourceType: 'uploaded-text',
    observedAt: '2026-08-11',
    version: '文件修改时间 2026-08-11 15:22',
    notes: '按 Windows、Android、iOS、macOS、Linux、OpenWrt 整理的客户端资源池、特点与风险提示。原始资料只写 GitHub/App Store/官方文档，未给完整 URL。',
  },
  {
    id: 'SRC-004',
    title: '机场品牌图表样式',
    file: 'data/source/机场品牌图表样式.txt',
    sourceType: 'uploaded-text',
    observedAt: '2026-08-11',
    version: '文件修改时间 2026-08-11 15:22',
    notes: '深色网络观测图表设计语言；示例中的飞猫云数值仅用于样式说明，未导入真实数据库。水印统一改为“机场 Clash”。',
  },
  {
    id: 'SRC-005',
    title: '内容矩阵与品牌库需求',
    file: 'data/source/内容矩阵.txt',
    sourceType: 'uploaded-text',
    observedAt: '2026-08-11',
    version: '文件修改时间 2026-08-11 17:50',
    notes: '品牌库、品牌内容大纲、关键词映射、GEO 与 Schema 要求。',
  },
  {
    id: 'SRC-006',
    title: '客户端官方项目与商店条目核对',
    file: 'data/clients.ts',
    sourceType: 'official-page',
    observedAt: '2026-11-30',
    version: '2026-11-30 编辑部核对',
    notes: '对可确认的 GitHub 项目、App Store 条目与官网进行入口登记。仅 OneClick 未找到可确认官方入口，保留为空。',
  },
]

export const sourceById = new Map(sources.map((source) => [source.id, source]))

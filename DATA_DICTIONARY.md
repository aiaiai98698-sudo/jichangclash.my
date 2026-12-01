# 数据字典

## 目录

```
data/
  brands/           32 家品牌，按 primary / database / historical 分文件
  types.ts          Brand / Plan / Client / Performance / Availability 类型
  clients.ts        24 个客户端实体
  reviews.ts        11 篇深度评测内容
  price-history.ts  当前、历史、冲突价格记录
  evidence.ts       来源文件与版本
  derived.ts        FAQ、SEO、套餐摘要等派生字段
  site.ts           站点配置与导航
```

## Brand

| 字段 | 说明 |
|---|---|
| id | 唯一实体 ID，如 `brand-guangsu` |
| slug | 唯一路由，如 `guangsu` |
| name / englishName | 中文名与编辑用英文检索名 |
| englishNameNote | 明确英文名是否为官方 |
| aliases | 别名 |
| tier | primary / key / database / historical |
| order | 商业展示顺序 1–32 |
| founded / foundedNote | 资料记载运营年份与备注 |
| accent / logo / logoType | 品牌色与站内文字识别图 |
| protocols / protocolNote | 协议资料 |
| lineTypes / lineNote | 线路资料 |
| regions | 资料记录地区 |
| devicePolicy | 设备政策 |
| payments | 支付方式 |
| coupon | 优惠码、说明、状态 |
| links | 官网、推广入口、状态、候选 |
| subscription | 第三方订阅状态、格式、说明 |
| compatibility | 7 个客户端维度的状态 |
| features | 品牌特征 |
| plans | 套餐记录 |
| entryNote | 无完整套餐表时的入门规格 |
| performance | 测速记录 |
| availability | AI / 流媒体状态 |
| risk | 风险等级、摘要、条目 |
| pros / cons | 优点与限制 |
| bestFor / notFor | 适合与不适合 |
| summary / editorial / verdict | 摘要、编辑判断、结论 |
| dataStatus / operatingStatus | 数据状态与运营状态 |
| sources / dates | 来源、发布、更新、核实 |

## Plan

| 字段 | 说明 |
|---|---|
| id | `{slug}-plan-{nnn}` |
| name | 原始套餐名 |
| billing | monthly / quarterly / semiannual / yearly / biennial / triennial / onetime |
| price | 记录价格（CNY） |
| trafficGB | 数值化流量；无法确定时为 null |
| trafficLabel | 原始流量文本 |
| trafficPeriod | monthly / total |
| status | current / historical |
| notes | 原始条款、限制、折扣、待核实说明 |
| discount | 仅记录资料明确给出的折扣，不推定 |

## 状态

| 状态 | 含义 |
|---|---|
| verified | 有直接、可复核的验证证据 |
| reported | 资料明确记载，未独立验证 |
| conditional | 满足条件时支持 |
| unknown | 资料不足 |
| conflicted | 资料冲突 |
| historical | 历史档案 |
| unsupported | 资料明确不支持 |

## 兼容性维度

`clash-verge-rev`、`flclash`、`shadowrocket`、`v2rayn`、`stash`、`sing-box`、`self`。

`self` 只表示品牌是否提供自研客户端，不代表第三方客户端可用。

## 归一化规则

- 同一品牌、同一套餐、同一计费周期、同一价格与流量，只保留一条。
- 不同周期、不同流量周期分别保存。
- TB 按 1000GB 记录；1.0TB = 1000GB，1.6TB = 1600GB；原文另有标注的除外。
- 年付“每月流量”与“全年总流量”分开；小明 Cloud 365 天 600GB 记为 total。
- 缺少实际年付金额时，不生成精确金额，只保留 `entryNote`。
- 历史价格不删除，`status: historical`，不进入当前排行。

## 价格计算

- 折合月均：`实际价格 ÷ 计费月数`。
- 月付每 GB：`月价 ÷ 月流量`。
- 年付每 GB：`折合月均 ÷ 月流量`。
- 一次性每 GB：`总价 ÷ 总流量`。
- 不同周期的每 GB 成本只在同周期内比较。

## 来源 ID

| ID | 文件 |
|---|---|
| SRC-001 | 推广机场品牌清单.txt |
| SRC-002 | 主推光速云品牌信息.txt |
| SRC-003 | 第三方代理客户端.txt |
| SRC-004 | 机场品牌图表样式.txt |
| SRC-005 | 内容矩阵.txt |
| SRC-006 | 客户端官方入口核对 |

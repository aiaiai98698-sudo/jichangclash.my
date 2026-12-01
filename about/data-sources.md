---
title: '数据来源与状态：品牌资料、测速与冲突记录'
description: '机场 Clash 的数据来源：推广机场品牌清单、光速云专项资料、第三方客户端、图表样式与内容矩阵。记录版本、日期、冲突与待核实字段。'
---

# 数据来源与状态

<div class="page-lede">
  本站的数据不是“从网上随便搜来的”。它主要来自五份上传资料，加上客户端官方项目核对。每份资料有版本、日期与适用范围；冲突不被隐藏。
</div>

## 五份主要资料

<div class="table-scroll">
<table class="source-table">
  <thead><tr><th>ID</th><th>文件</th><th>版本 / 日期</th><th>用途</th></tr></thead>
  <tbody>
    <tr><td>SRC-001</td><td>推广机场品牌清单.txt</td><td>2026-11-30 最新版</td><td>32 家品牌、套餐、测速、AI 与风险</td></tr>
    <tr><td>SRC-002</td><td>主推光速云品牌信息.txt</td><td>2026-10-19 记录</td><td>光速云七档套餐、条款、测速与入口</td></tr>
    <tr><td>SRC-003</td><td>第三方代理客户端.txt</td><td>2026-08-11</td><td>六大系统客户端资源池与风险提示</td></tr>
    <tr><td>SRC-004</td><td>机场品牌图表样式.txt</td><td>2026-08-11</td><td>深色网络实验室设计语言</td></tr>
    <tr><td>SRC-005</td><td>内容矩阵.txt</td><td>2026-08-11</td><td>品牌库、关键词、GEO 与 Schema 要求</td></tr>
  </tbody>
</table>
</div>

另外对可确认的 GitHub 项目、App Store 条目与官网进行了入口核对（SRC-006）。资料只写“GitHub”而未给完整 URL 的，本站不拼接猜测链接；OneClick 未找到可确认官方入口，保持为空。

## 已解决的历史冲突

**光速云与小明 Cloud 的测速重复事项：已解决（resolved）。** 采用最新版品牌清单中的不同测速数据，不再作为当前冲突展示，也不在品牌页重复过期说明。相关记录归档在价格历史与冲突档案中。

## 仍存在的资料差异

**微风网络。** 旧摘要“7 元/月、50GB”与详细表“137 元/年、100GB/月”不一致。采用详细表，旧摘要保留为冲突记录，不参与排名。

**隐形人。** 旧摘要 100GB/月与详细表 144GB/月不一致。采用详细表 144GB。

**灵猫网络。** 旧摘要 19 元/月与详细表 25 元/150GB 不一致。采用详细表。

**无忧链接。** 旧汇总称“订阅无需转换”，详细正文以专属客户端为主。第三方订阅状态标为资料冲突（conflicted），不当作 Clash 可用。

**Firefly。** 两个推广入口候选均未确认，当前不提供可点击购买按钮；2026-08-09 的 20 条套餐为历史记录，不作为当前在售价。

**云界线。** 两个推广代码候选均保留，未确认前不选择其中一个上线。

## 数据字段说明

每条关键记录包含：recordId、entityId、sourceId、observedAt、verifiedAt、updatedAt、verificationStatus、evidenceIds、originalValue、normalizedValue、unit、historicalVersion。前端页面读取统一数据，不手工维护多套价格。

## 为什么没有“独立实测”

本站当前没有可公开的独立机场性能测试。2026-10-19 的测速是用户提供的文字记录，无原始截图、无测试工具、无节点名称，因此标为资料记录 / 未验证（reported / unverified）。隐形人的测速表只有占位符，页面保持空状态。

## 相关

- [编辑原则](/about/editorial)
- [测试方法与证据](/lab/methodology)
- [历史价格数据库](/pricing/history)

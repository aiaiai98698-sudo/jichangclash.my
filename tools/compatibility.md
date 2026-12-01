---
title: '机场客户端兼容性查询：选择设备与客户端'
description: '选择操作系统与客户端，查询哪些机场品牌资料支持该客户端，并区分资料支持、条件支持、待核实与不支持。'
---

# 兼容性查询

<script setup>
import CompatibilityLookup from '../.vitepress/theme/components/CompatibilityLookup.vue'
</script>

<div class="page-lede">
  先选设备和客户端，再看品牌。不要反过来：一个品牌“支持 Clash”，不代表它支持你正在用的 Clash Verge Rev 版本，也不代表它支持你的路由器。
</div>

<CompatibilityLookup />

## 状态含义

**资料支持**：品牌资料明确写有第三方订阅或该客户端。可进入候选，但未逐版本验证。

**条件支持**：需要满足格式、版本或套餐条件。未满足前不能当作可用。

**待核实**：资料不足。不能因协议或节点数量推断兼容。

**不支持**：品牌明确采用专属客户端、不提供订阅。

**冲突**：资料之间说法相反，未解决前按未知处理。

## 为什么有些客户端查不到

现有品牌资料没有为 Quantumult X、Surge、Potatso 等客户端建立逐项兼容记录。工具不会用“应该可以”补一张表。你可以改用[客户端匹配器](/tools/client-matcher)，按订阅格式筛选可能兼容的客户端。

## 相关

- [兼容性中心](/clients/compatibility)
- [Clash 机场推荐](/recommend/clash)
- [订阅格式知识](/guides/subscription)

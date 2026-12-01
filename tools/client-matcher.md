---
title: '客户端匹配器：按系统、经验与订阅格式选择'
description: '选择操作系统、使用经验、机场订阅格式与价格偏好，匹配 Clash、sing-box、v2ray 与路由器客户端，并显示限制。'
---

# 客户端匹配器

<script setup>
import ClientMatcher from '../.vitepress/theme/components/ClientMatcher.vue'
</script>

<div class="page-lede">
  客户端选错，订阅再贵也导不进去。先明确你的机场给的是 <strong>Clash YAML、Base64 还是 sing-box JSON</strong>，再选客户端。
</div>

<ClientMatcher />

## 匹配逻辑

平台是硬条件：客户端必须支持你的系统。订阅格式是第二层：Clash YAML 不能直接导入 sing-box，sing-box JSON 也不能直接导入 Clash。经验与价格用于排序与提示，不改变“能不能用”的判断。

OpenWrt 客户端还依赖固件版本与 CPU 架构；iOS 客户端还受 App Store 地区与付费限制。这些条件不会在简单匹配里自动满足，页面会保留提示。

## 常见问题

**为什么 Karing 没有出现在 Clash YAML 的结果里？** Karing 是 sing-box 系客户端，Clash YAML 不是它的原生格式。它可能支持部分通用链接，但不能当作 Clash 客户端。

**为什么同一个客户端在不同系统上结果不同？** 平台支持、安装包格式与功能可能不同。匹配器按资料中的平台字段筛选。

**免费客户端是否足够？** 客户端免费不代表机场免费。大多数 Clash/sing-box 客户端开源免费，机场订阅仍需付费。

## 相关

- [客户端中心](/clients/)
- [兼容性查询](/tools/compatibility)
- [订阅格式知识](/guides/subscription)

---
title: 'Clash 故障诊断助手：按现象生成排查步骤'
description: '订阅失败、节点超时、连接后无网络、特定网站不可用或客户端闪退？按现象、系统与客户端生成排查顺序。'
---

# 故障诊断助手

<script setup>
import DiagnosisAssistant from '../.vitepress/theme/components/DiagnosisAssistant.vue'
</script>

<div class="page-lede">
  诊断的关键不是“把所有开关都试一遍”，而是<strong>一次只改一个变量</strong>，并记录改之前与改之后的结果。这个助手按现象给出顺序，不收集你的订阅或账号。
</div>

<DiagnosisAssistant />

## 诊断前先准备

记录客户端名称与版本、系统版本、错误原文、发生时间、节点名称、网络类型（家庭宽带 / 校园网 / 公司网 / 手机热点）。不要截图订阅链接、账号密码或包含密钥的二维码。

## 三条通用原则

**先分层，再定位。** 订阅、客户端、系统网络、DNS、线路、服务端是不同层。浏览器能否打开订阅链接，可以快速区分“链接问题”与“客户端问题”。

**先换网络，再换节点。** 手机热点可用而 Wi-Fi 不可用，问题更可能在本地网络；所有网络都不可用，问题更可能在订阅或服务端。

**不要执行来源不明的修复脚本。** 尤其是要求管理员权限、修改 hosts、安装证书或关闭安全软件的命令。

## 相关

- [完整故障诊断](/support/diagnosis)
- [订阅更新失败](/support/subscription-failure)
- [节点连接异常](/support/node-timeout)
- [DNS 与网络问题](/support/dns)

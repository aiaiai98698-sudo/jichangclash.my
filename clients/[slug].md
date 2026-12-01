---
title: 客户端档案
description: 客户端官方入口、支持平台、协议、订阅格式与限制。
layout: page
sidebar: false
aside: false
pageClass: brand-route
---

<script setup>
import { useData } from 'vitepress'
import ClientDetail from '../.vitepress/theme/components/ClientDetail.vue'
import { getClient } from '../data/clients'

const { params } = useData()
const client = getClient(params.value.slug)
</script>

<ClientDetail v-if="client" :client="client" />
<div v-else class="empty-state">未找到该客户端。</div>

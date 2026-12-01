---
title: 机场历史测速报告
description: 机场品牌历史测速、测试条件与数据状态记录。
layout: page
sidebar: false
aside: false
pageClass: brand-route
---

<script setup>
import { useData } from 'vitepress'
import ReportPage from '../../.vitepress/theme/components/ReportPage.vue'
import { getBrand } from '../../data/brands'

const { params } = useData()
const brand = getBrand(params.value.brand)
</script>

<ReportPage v-if="brand" :brand="brand" />
<div v-else class="empty-state">未找到该品牌的测速记录。</div>

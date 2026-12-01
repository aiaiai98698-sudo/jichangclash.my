---
title: 品牌档案
description: 机场品牌资料、套餐价格、客户端兼容性与风险记录。
layout: page
sidebar: false
aside: false
pageClass: brand-route
---

<script setup>
import { useData } from 'vitepress'
import BrandDetail from '../.vitepress/theme/components/BrandDetail.vue'
import { getBrand } from '../data/brands'

const { params } = useData()
const brand = getBrand(params.value.slug)
</script>

<BrandDetail v-if="brand" :brand="brand" />
<div v-else class="empty-state">未找到该品牌。</div>

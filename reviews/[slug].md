---
title: 品牌评测
description: 机场品牌深度评测与购买边界。
layout: page
sidebar: false
aside: false
pageClass: brand-route
---

<script setup>
import { useData } from 'vitepress'
import ReviewPage from '../.vitepress/theme/components/ReviewPage.vue'
import { getReview } from '../data/reviews'

const { params } = useData()
const review = getReview(params.value.slug)
</script>

<ReviewPage v-if="review" :review="review" />
<div v-else class="empty-state">未找到该评测。</div>

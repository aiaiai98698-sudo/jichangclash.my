<script setup lang="ts">
import { computed, ref } from 'vue'
import { brands } from '../../../data/brands'
import StatusBadge from './StatusBadge.vue'

const query = ref('')
const rows = computed(() => {
  const q = query.value.trim().toLowerCase()
  return brands
    .filter((brand) => brand.coupon?.code)
    .filter((brand) => !q || `${brand.name} ${brand.coupon?.code}`.toLowerCase().includes(q))
})
</script>

<template>
  <div class="coupon-table">
    <input v-model="query" type="search" placeholder="搜索品牌或优惠码…" />
    <div class="table-scroll">
      <table class="vp-doc-table">
        <thead>
          <tr><th>品牌</th><th>优惠码记录</th><th>资料说明</th><th>状态</th></tr>
        </thead>
        <tbody>
          <tr v-for="brand in rows" :key="brand.id">
            <td><a :href="`/brands/${brand.slug}/`">{{ brand.name }}</a></td>
            <td><code>{{ brand.coupon?.code }}</code></td>
            <td>{{ brand.coupon?.note }}</td>
            <td><StatusBadge :value="brand.coupon?.status ?? 'unknown'" /></td>
          </tr>
        </tbody>
      </table>
    </div>
    <p class="data-note">优惠码均来自上传资料，当前有效性、折扣比例、适用套餐与叠加规则未核实。本站不保证输入后一定生效，也不把优惠码当作实时活动。</p>
  </div>
</template>

<style scoped>
.coupon-table > input {
  width: 100%;
  height: 38px;
  margin-bottom: 10px;
  padding: 0 10px;
  border: 1px solid var(--jc-line);
  border-radius: 8px;
  background: var(--jc-surface);
  color: var(--jc-ink);
  font: 11px var(--jc-font);
}

.vp-doc-table {
  width: 100%;
  border-collapse: collapse;
  font-size: 11px;
  background: var(--jc-surface);
}

.vp-doc-table th,
.vp-doc-table td {
  padding: 9px 10px;
  border: 1px solid var(--jc-line);
  text-align: left;
  vertical-align: top;
}

.vp-doc-table th {
  background: var(--jc-surface-soft);
  color: var(--jc-muted);
  font-size: 8.5px;
  text-transform: uppercase;
}

.vp-doc-table td a {
  color: var(--jc-ink);
  font-weight: 650;
  text-decoration: none;
}
</style>

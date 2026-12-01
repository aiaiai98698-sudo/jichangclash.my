<script setup lang="ts">
import { computed, ref, watch } from 'vue'
import { clients, defaultClientFor, platformGroups } from '../../../data/clients'

const problem = ref('subscription')
const platform = ref('Windows')
const clientSlug = ref('clash-verge-rev')

const problems = [
  { value: 'subscription', label: '订阅更新失败 / 导入报错' },
  { value: 'nodes', label: '节点全部超时 / 无法连接' },
  { value: 'no-internet', label: '显示已连接，但网页打不开' },
  { value: 'specific-site', label: '只有某个网站或 AI 服务不可用' },
  { value: 'client-start', label: '客户端无法启动 / 闪退' },
  { value: 'slow', label: '能连接但很慢 / 晚高峰卡顿' },
]

const platformClients = computed(() => clients.filter((item) => item.platforms.includes(platform.value)))
const clientName = computed(() => clients.find((item) => item.slug === clientSlug.value)?.name ?? '当前客户端')

watch(platform, () => {
  if (platformClients.value.some((item) => item.slug === clientSlug.value)) return
  clientSlug.value = defaultClientFor(platform.value)?.slug ?? platformClients.value[0]?.slug ?? ''
})

const steps = computed(() => {
  const common = [
    { title: '先记录错误信息', detail: `在 ${clientName.value} 中打开日志或错误提示，记录完整报错、发生时间与节点名称。不要截图订阅链接或账号密钥。` },
    { title: '只改一个变量', detail: '每次只更换一个节点、一个 DNS 或一个开关，确认结果后再改下一个。同时修改多处会让问题无法定位。' },
  ]

  if (problem.value === 'subscription') {
    return [
      { title: '确认订阅地址是否可访问', detail: '在浏览器中打开订阅链接（注意不要公开分享），看是否返回配置文本而不是 404、403 或登录页。若浏览器也打不开，问题在链接或服务端。' },
      { title: '确认订阅格式', detail: 'Clash 客户端需要 Clash YAML。如果返回的是 Base64 节点列表或 sing-box JSON，Clash 不能直接识别，需要转换或更换客户端。' },
      { title: '检查机场是否要求专属客户端', detail: '部分品牌不提供第三方订阅。若订阅页只给客户端下载、没有订阅链接，Clash 无法使用。' },
      { title: '检查系统时间与证书', detail: '系统时间偏差过大会导致 TLS 失败；公司网络或校园网可能拦截订阅域名。切换手机热点测试。' },
      ...common,
    ]
  }

  if (problem.value === 'nodes') {
    return [
      { title: '测试所有节点，而不只看一个', detail: '如果全部超时，问题更可能在订阅、账户、系统网络或服务端；如果只有少数节点超时，换节点即可。' },
      { title: '切换网络验证', detail: '从 Wi-Fi 切换到手机热点。如果热点可用，问题在本地网络、路由器或校园网/公司网限制。' },
      { title: '检查账户状态与到期时间', detail: '登录服务商页面确认套餐未到期、流量未耗尽、账号未被限制。不要在第三方页面输入账号。' },
      { title: '检查协议与内核支持', detail: 'Hysteria 2、VLESS-Reality 等协议需要较新的内核。旧版客户端可能导入成功但无法连接。' },
      ...common,
    ]
  }

  if (problem.value === 'no-internet') {
    return [
      { title: '关闭 TUN，改用系统代理', detail: '如果系统代理可用、TUN 不可用，问题在 TUN 驱动、路由或 DNS。先确认订阅与节点本身正常。' },
      { title: '检查 DNS 设置', detail: '开启 TUN 后 DNS 可能被其他软件接管。尝试使用客户端默认 DNS，或改为可信的公共 DNS，观察是否恢复。' },
      { title: '检查规则模式', detail: '确认没有把目标域名误判为直连，也没有启用错误的规则集。临时切换到全局模式测试，若全局可用则是规则问题。' },
      { title: '关闭冲突软件', detail: '其他 VPN、加速器、防火墙、杀毒软件的网络防护可能同时接管流量，导致断网。' },
      ...common,
    ]
  }

  if (problem.value === 'specific-site') {
    return [
      { title: '换节点与地区', detail: 'AI 平台和流媒体会按 IP、地区与 ASN 判断。换到另一个地区节点测试，不要只重复同一个节点。' },
      { title: '检查 DNS 与规则命中', detail: '确认目标域名走了代理而不是直连。用客户端的连接日志查看实际命中的策略组。' },
      { title: '清理缓存与 Cookie', detail: '平台可能缓存了此前的地区或风控结果。使用无痕窗口测试，避免把缓存问题误判为节点问题。' },
      { title: '接受条件性可用', detail: 'AI 与流媒体可用性会变化。资料里的“支持”不等于永久可用，也不代表本站实测通过。' },
      ...common,
    ]
  }

  if (problem.value === 'client-start') {
    return [
      { title: '确认安装包与架构', detail: `当前选择 ${platform.value}。确认下载的是对应系统与 CPU 架构的版本；macOS 的 Intel/Apple Silicon、Linux 的 DEB/RPM/AppImage、OpenWrt 的固件版本都必须匹配。` },
      { title: '从官方入口重新下载', detail: '删除来源不明的“定制版”或“绿色版”。只从官方项目发布页或官方商店获取安装包。' },
      { title: '检查权限与安全软件', detail: 'Windows 的 SmartScreen、macOS 的 Gatekeeper、Linux 的权限与依赖都可能阻止启动。先看系统日志，不要盲目执行来源不明的修复脚本。' },
      ...common,
    ]
  }

  return [
    { title: '先做一次同条件对比', detail: '在同一时段、同一设备、同一节点上测试；换节点、换网络、换客户端分别记录结果。不要用不同条件的数据互相比较。' },
    { title: '区分本地瓶颈与节点瓶颈', detail: '测本地宽带速度，再测代理速度。如果本地也慢，先排查路由器、Wi-Fi 与运营商。' },
    { title: '检查倍率与限速条款', detail: '高倍率节点会更快耗尽流量；部分套餐达到阈值后限速。确认不是套餐规则导致。' },
    { title: '晚高峰单独记录', detail: '晚 8–11 点重复测试三天。单次非晚高峰数据不能证明晚高峰稳定，也不能证明不稳定。' },
    ...common,
  ]
})

const stopRules = [
  '任何页面要求你提供订阅密钥、账号密码、验证码或支付密码。',
  '客户端要求安装来源不明的根证书、描述文件或“安全组件”。',
  '网站提示“修复断网”并让你执行一段看不懂的 PowerShell / bash 命令。',
  '你需要把订阅链接发到公开群、论坛或给“客服”私人账号才能解决。',
]
</script>

<template>
  <div class="tool-shell">
    <div class="tool-shell__head">
      <h2>网络故障诊断助手</h2>
      <p>按现象给出排查顺序。工具不收集、不传输你的订阅链接、账号或配置内容，所有选择只在当前页面计算。</p>
    </div>
    <div class="tool-body">
      <div class="tool-form">
        <label class="field">
          <span>主要现象</span>
          <select v-model="problem">
            <option v-for="item in problems" :key="item.value" :value="item.value">{{ item.label }}</option>
          </select>
        </label>
        <label class="field">
          <span>操作系统</span>
          <select v-model="platform">
            <option v-for="item in platformGroups" :key="item.key" :value="item.key">{{ item.label }}</option>
          </select>
        </label>
        <label class="field">
          <span>客户端</span>
          <select v-model="clientSlug">
            <option v-for="item in platformClients" :key="item.slug" :value="item.slug">{{ item.name }}</option>
          </select>
        </label>
      </div>

      <div class="diagnosis-result">
        <div class="diagnosis-result__head">
          <span>DIAGNOSTIC PATH</span>
          <strong>{{ problems.find((item) => item.value === problem)?.label }} · {{ platform }} · {{ clientName }}</strong>
        </div>
        <ol class="step-list">
          <li v-for="(step, index) in steps" :key="step.title">
            <strong>{{ step.title }}</strong>
            <p>{{ step.detail }}</p>
          </li>
        </ol>
      </div>

      <div class="callout callout--bad">
        <h3>立即停止的情况</h3>
        <ul>
          <li v-for="rule in stopRules" :key="rule">{{ rule }}</li>
        </ul>
      </div>

      <div class="tool-actions">
        <a class="btn" href="/support/diagnosis/">完整故障诊断指南 →</a>
        <a class="btn btn-ghost" href="/support/subscription-failure/">订阅失败专题</a>
        <a class="btn btn-ghost" href="/support/node-timeout/">节点超时专题</a>
      </div>
    </div>
  </div>
</template>

<style scoped>
.diagnosis-result {
  margin-top: 20px;
  padding: 17px;
  border: 1px solid var(--jc-line);
  border-radius: 10px;
  background: var(--jc-bg);
}

.diagnosis-result__head {
  margin-bottom: 14px;
  padding-bottom: 8px;
  border-bottom: 1px solid var(--jc-line);
}

.diagnosis-result__head span {
  display: block;
  margin-bottom: 3px;
  color: var(--jc-blue);
  font: 600 8px var(--jc-mono);
  letter-spacing: 0.1em;
}

.diagnosis-result__head strong {
  color: var(--jc-ink);
  font-size: 12px;
}

.tool-shell .callout ul {
  margin: 6px 0 0;
  padding-left: 17px;
}

.tool-shell .callout li {
  color: var(--jc-muted);
  font-size: 11px;
  line-height: 1.7;
}
</style>

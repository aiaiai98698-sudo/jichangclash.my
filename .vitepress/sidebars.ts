import type { DefaultTheme } from 'vitepress'
import { reviews, reviewTier } from '../data/reviews'

const deepReviews = reviews.filter((review) => reviewTier(review) === 'deep')
const archiveReviews = reviews.filter((review) => reviewTier(review) === 'archive')

export const sidebars: DefaultTheme.SidebarMulti = {
  '/recommend/': [
    {
      text: '机场推荐中心',
      items: [
        { text: '推荐总览', link: '/recommend/' },
        { text: '综合机场推荐', link: '/recommend/best/' },
        { text: 'Clash 机场推荐', link: '/recommend/clash/' },
        { text: '性价比机场', link: '/recommend/value/' },
        { text: '稳定机场', link: '/recommend/stable/' },
        { text: '便宜机场', link: '/recommend/budget/' },
        { text: '专线机场', link: '/recommend/dedicated/' },
        { text: '新手机场', link: '/recommend/beginner/' },
        { text: '免费机场与风险', link: '/recommend/free/' },
      ],
    },
    {
      text: '继续决策',
      items: [
        { text: '品牌数据库', link: '/brands/' },
        { text: '套餐价格中心', link: '/pricing/' },
        { text: '客户端兼容性', link: '/clients/compatibility/' },
        { text: '套餐选择器', link: '/tools/plan-finder/' },
      ],
    },
  ],
  '/clients/': [
    {
      text: '客户端中心',
      items: [
        { text: '客户端总览', link: '/clients/' },
        { text: '兼容性中心', link: '/clients/compatibility/' },
      ],
    },
    {
      text: '常用客户端',
      items: [
        { text: 'Clash Verge Rev', link: '/clients/clash-verge-rev/' },
        { text: 'FlClash', link: '/clients/flclash/' },
        { text: 'Clash Mi', link: '/clients/clash-mi/' },
        { text: 'Clash Nyanpasu', link: '/clients/clash-nyanpasu/' },
        { text: 'v2rayN', link: '/clients/v2rayn/' },
        { text: 'Shadowrocket', link: '/clients/shadowrocket/' },
        { text: 'sing-box', link: '/clients/sing-box/' },
        { text: 'OpenClash', link: '/clients/openclash/' },
      ],
    },
    {
      text: '按操作系统',
      items: [
        { text: 'Windows', link: '/clients/windows/' },
        { text: 'Android', link: '/clients/android/' },
        { text: 'iPhone / iPad', link: '/clients/ios/' },
        { text: 'macOS', link: '/clients/macos/' },
        { text: 'Linux', link: '/clients/linux/' },
        { text: 'OpenWrt', link: '/clients/openwrt/' },
      ],
    },
    {
      text: '选择辅助',
      items: [
        { text: '客户端匹配器', link: '/tools/client-matcher/' },
        { text: '机场订阅知识', link: '/guides/subscription/' },
        { text: '兼容机场推荐', link: '/recommend/clash/' },
      ],
    },
  ],
  '/guides/': [
    {
      text: '机场与 Clash 教程',
      items: [
        { text: '教程总览', link: '/guides/' },
        { text: '机场新手入门', link: '/guides/beginner/' },
        { text: 'Clash 订阅管理', link: '/guides/subscription/' },
        { text: 'Clash YAML 配置', link: '/guides/yaml/' },
        { text: '规则与策略组', link: '/guides/rules/' },
        { text: '系统代理与 TUN', link: '/guides/tun/' },
        { text: 'DNS 知识', link: '/guides/dns/' },
        { text: 'AI 与流媒体指南', link: '/guides/ai-streaming/' },
        { text: 'VPN 与加速器', link: '/guides/vpn-accelerator/' },
        { text: '路由器与家庭网络', link: '/guides/router/' },
      ],
    },
    {
      text: '按系统安装',
      items: [
        { text: 'Windows 教程', link: '/clients/windows/' },
        { text: 'Android 教程', link: '/clients/android/' },
        { text: 'iPhone / iPad 教程', link: '/clients/ios/' },
        { text: 'macOS 教程', link: '/clients/macos/' },
        { text: 'Linux 教程', link: '/clients/linux/' },
        { text: 'OpenWrt 教程', link: '/clients/openwrt/' },
      ],
    },
    {
      text: '遇到问题',
      items: [
        { text: '故障诊断中心', link: '/support/diagnosis/' },
        { text: '订阅更新失败', link: '/support/subscription-failure/' },
        { text: 'TUN 模式说明', link: '/guides/tun/' },
        { text: 'DNS 排查', link: '/support/dns/' },
      ],
    },
  ],
  '/brands/': [
    {
      text: '机场品牌数据库',
      items: [
        { text: '全部品牌', link: '/brands/' },
        { text: '重点推荐品牌', link: '/brands/top/' },
        { text: 'Clash 兼容品牌', link: '/brands/clash/' },
        { text: '专属客户端品牌', link: '/brands/custom-client/' },
        { text: '品牌横向对比', link: '/brands/compare/' },
        { text: '历史档案', link: '/brands/history/' },
        { text: '资料待核实', link: '/brands/unverified/' },
      ],
    },
    {
      text: '重点品牌档案',
      items: [
        { text: '光速云', link: '/brands/guangsu/' },
        { text: '暮光加速', link: '/brands/twilight/' },
        { text: '飞猫云', link: '/brands/flycat/' },
        { text: '微风网络', link: '/brands/breezenet/' },
        { text: '小明 Cloud', link: '/brands/xiaoming-cloud/' },
        { text: '隐形人', link: '/brands/invisible/' },
      ],
    },
    {
      text: '数据与评测',
      items: [
        { text: '光速云深度评测', link: '/reviews/guangsu/' },
        { text: '品牌评测总览', link: '/reviews/' },
        { text: '性能观测中心', link: '/lab/performance/' },
        { text: '价格历史', link: '/pricing/history/' },
        { text: '数据冲突档案', link: '/about/data-sources/' },
      ],
    },
  ],
  '/pricing/': [
    {
      text: '套餐价格决策',
      items: [
        { text: '价格决策中心', link: '/pricing/' },
        { text: '月付排行榜', link: '/pricing/monthly/' },
        { text: '年付排行榜', link: '/pricing/yearly/' },
        { text: '一次性套餐榜', link: '/pricing/onetime/' },
        { text: '不限时机场', link: '/pricing/unlimited/' },
        { text: '大流量套餐', link: '/pricing/large/' },
        { text: '优惠码与活动', link: '/pricing/coupons/' },
        { text: '历史价格数据库', link: '/pricing/history/' },
      ],
    },
    {
      text: '工具',
      items: [
        { text: '套餐选择器', link: '/tools/plan-finder/' },
        { text: '预算选择器', link: '/tools/budget/' },
        { text: '年付成本计算', link: '/tools/annual-cost/' },
        { text: '流量计算器', link: '/tools/traffic-calculator/' },
      ],
    },
    {
      text: '相关',
      items: [
        { text: '品牌数据库', link: '/brands/' },
        { text: '综合机场推荐', link: '/recommend/best/' },
        { text: '价格说明与免责声明', link: '/about/editorial/' },
      ],
    },
  ],
  '/lab/': [
    {
      text: '网络实验室',
      items: [
        { text: '实验室总览', link: '/lab/' },
        { text: '性能观测中心', link: '/lab/performance/' },
        { text: 'AI 与流媒体可用性', link: '/lab/availability/' },
        { text: '线路与协议百科', link: '/lab/lines/' },
        { text: '测试方法与证据', link: '/lab/methodology/' },
      ],
    },
    {
      text: '品牌报告',
      items: [
        { text: '光速云测速报告', link: '/lab/reports/guangsu/' },
        { text: '暮光加速测速报告', link: '/lab/reports/twilight/' },
        { text: '飞猫云测速报告', link: '/lab/reports/flycat/' },
        { text: '小明 Cloud 测速报告', link: '/lab/reports/xiaoming-cloud/' },
      ],
    },
    {
      text: '相关',
      items: [
        { text: 'IEPL 与 IPLC', link: '/lab/lines/#iepl-iplc' },
        { text: '如何阅读测速报告', link: '/lab/methodology/' },
        { text: '品牌数据状态', link: '/about/data-sources/' },
      ],
    },
  ],
  '/support/': [
    {
      text: '支持中心',
      items: [
        { text: '支持总览', link: '/support/' },
        { text: 'Clash 故障诊断', link: '/support/diagnosis/' },
        { text: '订阅更新失败', link: '/support/subscription-failure/' },
        { text: '节点连接异常', link: '/support/node-timeout/' },
        { text: 'DNS 与网络问题', link: '/support/dns/' },
        { text: '机场运营风险', link: '/support/risk/' },
        { text: '退款与售后', link: '/support/refund/' },
        { text: '品牌替代方案', link: '/support/alternatives/' },
      ],
    },
    {
      text: '诊断工具',
      items: [
        { text: '故障诊断助手', link: '/tools/diagnosis/' },
        { text: '客户端匹配器', link: '/tools/client-matcher/' },
        { text: '兼容性查询', link: '/tools/compatibility/' },
      ],
    },
    {
      text: '知识',
      items: [
        { text: 'Clash 订阅管理', link: '/guides/subscription/' },
        { text: 'TUN 模式', link: '/guides/tun/' },
        { text: 'DNS 知识', link: '/guides/dns/' },
      ],
    },
  ],
  '/tools/': [
    {
      text: '消费决策工具箱',
      items: [
        { text: '工具箱总览', link: '/tools/' },
        { text: '套餐选择器', link: '/tools/plan-finder/' },
        { text: '客户端匹配器', link: '/tools/client-matcher/' },
        { text: '品牌比较工具', link: '/tools/brand-compare/' },
        { text: '流量计算器', link: '/tools/traffic-calculator/' },
        { text: '不限时成本工具', link: '/tools/unlimited-cost/' },
        { text: '年付成本计算器', link: '/tools/annual-cost/' },
        { text: '兼容性查询', link: '/tools/compatibility/' },
        { text: '预算选择器', link: '/tools/budget/' },
        { text: '故障诊断助手', link: '/tools/diagnosis/' },
      ],
    },
    {
      text: '计算依据',
      items: [
        { text: '测试方法与证据', link: '/lab/methodology/' },
        { text: '套餐数据说明', link: '/pricing/' },
        { text: '编辑原则', link: '/about/editorial/' },
      ],
    },
  ],
  '/reviews/': [
    {
      text: '深度评测（9,000 字+）',
      items: [
        { text: '评测总览', link: '/reviews/' },
        ...deepReviews.map((review) => ({ text: review.name, link: `/reviews/${review.slug}/` })),
      ],
    },
    {
      text: '档案型评测',
      items: archiveReviews.map((review) => ({ text: review.name, link: `/reviews/${review.slug}/` })),
    },
    {
      text: '相关',
      items: [
        { text: '品牌数据库', link: '/brands/' },
        { text: '套餐价格', link: '/pricing/' },
        { text: '客户端兼容性', link: '/clients/compatibility/' },
      ],
    },
  ],
  '/about/': [
    {
      text: '关于本站',
      items: [
        { text: '关于机场 Clash', link: '/about/' },
        { text: '编辑原则', link: '/about/editorial/' },
        { text: '数据来源与状态', link: '/about/data-sources/' },
        { text: '商业推广披露', link: '/about/affiliate/' },
        { text: '联系方式', link: '/about/contact/' },
        { text: '隐私说明', link: '/about/privacy/' },
      ],
    },
    {
      text: '站点',
      items: [
        { text: 'HTML 网站地图', link: '/sitemap/' },
        { text: '机场推荐', link: '/recommend/' },
        { text: '品牌数据库', link: '/brands/' },
      ],
    },
  ],
  '/sitemap/': [
    {
      text: '站点导航',
      items: [
        { text: 'HTML 网站地图', link: '/sitemap/' },
        { text: '机场推荐', link: '/recommend/' },
        { text: '品牌数据库', link: '/brands/' },
        { text: '客户端中心', link: '/clients/' },
        { text: '教程知识', link: '/guides/' },
        { text: '价格中心', link: '/pricing/' },
        { text: '网络实验室', link: '/lab/' },
        { text: '支持中心', link: '/support/' },
        { text: '工具箱', link: '/tools/' },
      ],
    },
  ],
}

---
title: 'Clash 客户端中心：24 个客户端入口、内核与订阅格式'
description: 'Clash Verge Rev、FlClash、Clash Mi、Shadowrocket、v2rayN、sing-box 与 OpenWrt 客户端知识库。按系统、内核、协议与订阅格式选择。'
---

# Clash 客户端中心

<script setup>
import ClientDirectory from '../.vitepress/theme/components/ClientDirectory.vue'
</script>

<div class="page-lede">
  这一页的顺序和常见的“客户端下载大全”相反：<strong>先确认你的系统与订阅格式，再看客户端清单</strong>。本站登记 24 个客户端实体、6 个系统分组；其中 20 个维护状态记为活跃，17 个价格字段写免费或免费开源，另外 7 个是商业软件或价格待核实。清单能说明谁支持什么，但不能替你验证机场那一端实际下发的格式。
</div>

## 快速结论：先定系统与订阅格式，再选客户端

大多数人打开客户端页面时，手上已经有一个订阅链接，或者已经决定了要装哪个软件。这两种顺序都会制造返工：先装软件的人，可能装完才发现订阅是 Base64；先买机场的人，可能买完才发现自己选的客户端不在服务商的兼容列表里。把顺序倒过来，判断成本最低。

先回答三个问题：你用的是什么系统，机场给你的链接长什么样，你需不需要规则分流。三个答案组合起来，候选客户端通常只剩两三个。剩下的工作不是继续比较功能，而是验证订阅能否导入、代理能否接管、日志里有没有报错。

| 你的起点 | 先确认什么 | 建议进入 |
|---|---|---|
| 已有订阅，链接以 `proxies:` 开头 | 客户端是否支持你的系统架构 | [Windows](/clients/windows) / [macOS](/clients/macos) / [Linux](/clients/linux) |
| 已有订阅，内容是一段 Base64 | 哪些客户端原生读取节点列表 | [v2rayN](/clients/v2rayn)、[v2rayNG](/clients/v2rayng)、[PassWall2](/clients/passwall2) |
| 还没买机场，只想先装工具 | 客户端支持的格式范围 | 下方订阅格式矩阵 |
| 想覆盖全家设备 | 路由器固件版本与插件依赖 | [OpenWrt 客户端](/clients/openwrt) |
| 需要在 iPhone 上做规则分流 | 是否接受付费应用与地区限制 | [iPhone / iPad 客户端](/clients/ios) |

### 结论一：订阅格式是硬约束，不是偏好

客户端可以换，订阅格式不能凭空改。Clash YAML、Base64 节点列表、sing-box JSON、单条分享链接是四种不同的数据形态，彼此之间没有无损互转的通道。把 Base64 转成 Clash YAML，通常只能保留节点本身，机场写好的策略组、规则集、地区分组会全部丢失；把 Clash YAML 改个扩展名当 sing-box 配置用，客户端会在启动阶段直接报错。

因此第一件事不是挑软件，而是看清链接返回的内容。用浏览器打开订阅链接，看首行是 `proxies:`、一段没有换行的 Base64、还是 `{` 开头的 JSON。这一步只需要十秒，却能排除后面一半的故障。

### 结论二：内核相同，结果不一定相同

Clash Verge Rev、FlClash、Clash Mi、Clash Nyanpasu 都使用 Mihomo 内核，但它们的界面逻辑、默认配置、覆写机制、订阅解析路径并不一致。同一份 YAML 在一个客户端里正常显示策略组，在另一个客户端里可能只列出节点，原因往往不是内核，而是 GUI 对扩展字段的处理方式。

反过来，内核不同也可能表现接近：v2rayN 与 sing-box 都能读多协议节点，但一个偏节点管理，一个偏原生配置。把“内核”当作唯一判断依据，会同时犯两种错：高估同内核客户端的可替换性，低估跨内核客户端的学习成本。

### 结论三：维护状态决定你要不要留退路

本站 24 个实体里，20 个标为活跃，1 个标为资源有限，3 个标为待核实。这个字段不影响软件能不能打开，但影响你能否在半年后找到更新、文档和同类问题的讨论。对一个要长期放在系统托盘或路由器里的工具来说，维护状态比多两个功能更重要。

处理方式很简单：维护状态待核实的客户端不作为唯一入口，资源有限的客户端不做主力。这几个条目的具体风险在后面单独列出。

## 内核、图形界面与“客户端”这三个词

这三个词在日常讨论里经常被混用，混用的直接后果是排错时找错地方。内核负责协议解析、加密传输、规则匹配与流量转发；图形界面负责订阅管理、开关、托盘菜单、日志展示；客户端是把两者打包在一起的发行物，有时还附带服务、驱动或系统扩展。

分层的实际意义有三点。

第一，更新内核不等于更新界面。部分客户端允许单独替换内核文件，替换后版本号会变，但界面仍显示旧的功能项。出现“设置项存在但行为不符”时，先核对内核版本，而不是反复重装界面。

第二，日志的位置不同。内核日志记录连接、DNS、规则命中；界面日志记录订阅拉取、配置加载、权限申请。导入失败要看界面日志，连接超时通常要看内核日志。只看其中一个，容易得出错误结论。

第三，配置的归属不同。订阅是机场下发的，本地覆写是你自己的，两者在客户端里分层存放。更新订阅会覆盖前者，通常不动后者，但不同客户端的覆写实现差异很大。理解这一点，才能解释“为什么更新订阅后我的规则还在，或者没了”。

还有两个登记细节容易忽略：SFA、SFI、SFM 与桌面版，在本站数据里算同一个 sing-box 实体的平台版本，不是四个独立软件；Karing 与 Clash Mi 出自同一项目组织，但前者是 sing-box 内核，后者是 Mihomo 内核，订阅格式不能互换。这类“同名不同物”的情况，比功能差异更容易导致误装。

## 四条生态路线：Mihomo、sing-box、Xray 与商业客户端

按内核与配置语法划分，客户端的差异比按系统划分更本质。四条路线的配置文件几乎不能直接互用，跨路线迁移的成本主要花在规则重写，而不是安装。

| 路线 | 内核 | 代表客户端 | 原生配置 | 适用场景 | 主要边界 |
|---|---|---|---|---|---|
| Mihomo / Clash 系 | Mihomo | Clash Verge Rev、FlClash、Clash Mi、Clash Nyanpasu、Clash Meta for Android、OpenClash、Nikki、Mihomo Party | Clash YAML | 规则分流、策略组、按域名或进程分流 | 扩展字段各家解析不一，YAML 写错会整体加载失败 |
| sing-box 系 | sing-box | sing-box、Hiddify、Karing、NekoBox、HomeProxy | sing-box JSON | 多协议、较新传输方式、原生出站路由 | 配置门槛高，移动端官方客户端功能相对精简 |
| Xray 系 | Xray、v2ray | v2rayN、v2rayNG、v2rayA、PassWall2 | Base64 节点列表、分享链接 | 节点管理、多协议、无桌面环境 | Clash YAML 不是原生格式，规则语法不同 |
| 商业客户端 | 各自实现 | Shadowrocket、Stash、Quantumult X、Surge、Streisand、Potatso、OneClick | 各自语法，部分兼容 Clash YAML | iOS 体验、重写与调试、流量分析 | 付费、地区上架、配置不能跨软件复用 |

四类路线里，Mihomo 与 sing-box 的文档最容易被互相套用。两者都支持 VLESS、Hysteria 2 等协议，于是常有人把 Clash YAML 里的节点段复制到 sing-box 配置里，结果启动失败。协议相同只说明服务端能对接，不说明配置文件结构相同。

商业客户端是另一个维度。它们卖的是平台体验与维护，不是格式兼容，配置语法各自独立，互相复制通常要重写大半。

## 订阅格式矩阵：一份链接能喂给哪些客户端

下表按“客户端原生能否直接读取”整理，不按“理论上转换后能否使用”。后者会掩盖字段丢失的问题。

| 格式 | 外观特征 | 原生支持的代表客户端 | 需要转换或条件支持 | 常见误判 |
|---|---|---|---|---|
| Clash YAML | 以 `proxies:`、`proxy-groups:`、`rules:` 为骨架 | Clash Verge Rev、FlClash、Clash Mi、Clash Nyanpasu、Clash Meta for Android、OpenClash、Nikki | Stash（风格接近）、Shadowrocket（部分兼容）、v2rayN（部分版本或经转换） | 把“支持 Clash”理解为支持全部 Mihomo 扩展字段 |
| Base64 节点列表 | 一整段无换行字符，解码后是多条 `ss://`、`vmess://`、`vless://` | v2rayN、v2rayNG、Shadowrocket、Quantumult X、Streisand、v2rayA、PassWall2 | Clash Verge Rev（需经转换） | 解码后看到节点，就以为同时有分流规则 |
| sing-box JSON | 以 `outbounds`、`inbounds`、`route` 为结构 | sing-box、Hiddify、Karing、NekoBox、HomeProxy | 缺少通用转换路径 | 把 Clash YAML 改扩展名当成 JSON |
| 分享链接 | 单条 `ss://`、`vmess://`、`vless://`、`trojan://` | v2rayN、v2rayNG、Shadowrocket、Quantumult X、Streisand、Potatso、v2rayA、PassWall2 | Hiddify、Karing（部分通用链接） | 把单节点链接当订阅链接反复导入 |
| 托管配置与覆写 | Stash 覆写、Quantumult X 配置、Surge 托管配置、Hiddify 与 Karing 订阅、sing-box 远程配置 | 对应客户端自身 | 不跨软件通用 | 以为托管配置可以喂给任意客户端 |

转换这件事需要说清风险。在线转换站会看到你的完整订阅内容；转换过程还会丢掉机场写好的策略组与规则集，留下一个“能连但没有分流”的配置。本站不提供在线转换服务，也不建议把订阅链接贴进来源不明的转换页面。必须转换时，优先在本机运行开源工具，并确认它不上传数据。订阅本身的管理方法写在[订阅管理](/guides/subscription)，YAML 的结构写在[Clash YAML 配置](/guides/yaml)。

品牌那一端的数据也需要按同样口径读。32 份品牌档案里，对 Clash Verge Rev 有正向记录的只有 13 个：2 个明确写到具体客户端（光速云、小明 Cloud，均记载支持 Clash 与 Shadowrocket 订阅），8 个只写“第三方订阅”而没有列出格式（大佬云、光年梯、速界、闪电鼠、云界线、榴莲云、神行加速、环球梯），3 个标为条件支持（极连云、可信云、梯子云）。另有 6 个明确写“专属客户端、不提供订阅链接”（隐形人、Firefly、灵猫网络、SOGO云、闪跃、全球云），无忧链接的订阅描述存在资料冲突，剩下 12 个没有可用结论。

这组数字的含义是：即使一个品牌写了“支持 Clash”，也可能指经过转换的订阅，而不是原生 Clash YAML。逐条状态见[客户端兼容性中心](/clients/compatibility)，品牌侧的筛选见[Clash 兼容品牌](/brands/clash)。

## 24 个实体：四类形态与三层过滤

24 个客户端实体分布在 6 个系统分组里。按平台统计（iPadOS 单独计入，因此合计大于实体数）：Windows 9 个、macOS 11 个、Linux 10 个、Android 8 个、iOS 11 个、iPadOS 7 个、OpenWrt 5 个。

| 系统 | 实体数 | 代表客户端 | 这一层最该先确认的事 |
|---|---:|---|---|
| Windows | 9 | Clash Verge Rev、FlClash、v2rayN | 系统代理与 TUN 权限，避免多个客户端同时接管 |
| macOS | 11 | Clash Verge Rev、Stash、Surge | Intel 与 Apple Silicon 架构、网络扩展授权 |
| Linux | 10 | Clash Verge Rev、sing-box、v2rayA | DEB、RPM、AppImage 的选择，以及桌面环境依赖 |
| Android | 8 | FlClash、Clash Meta for Android、v2rayNG | 安装包来源与后台保活 |
| iOS | 11 | Shadowrocket、Stash、sing-box | 付费、地区上架、系统网络扩展 |
| iPadOS | 7 | Shadowrocket、Stash、Quantumult X | 只有 7 个条目明确标注 iPadOS，其余需自行核对 |
| OpenWrt | 5 | OpenClash、Nikki、HomeProxy | 固件版本、CPU 架构、依赖包与性能上限 |

按形态分成四类：图形界面 9 个、移动端 9 个、核心与命令行 2 个、路由器插件 4 个。这个分布说明一件事：桌面端的选择已经过剩，真正的瓶颈在移动端与路由器端，因为这两端的限制来自系统策略和固件，而不是软件功能。

读清单时按三层过滤：系统是否在支持列表里、订阅格式是否原生支持、维护状态与限制。第一层能砍掉一半，第二层决定要不要转换，第三层决定能不能长期留在设备上。三层过完，通常只剩一个主客户端和一个备用。

下面是可以直接筛选的完整清单，支持按系统、类型和关键词过滤。清单里的描述、平台与限制均来自本站客户端数据，不包含下载按钮；每个条目的官方入口与限制可在对应档案页查看。

<ClientDirectory />

## 十个重点客户端：分组对比与边界

24 个实体里，下面 10 个是中文用户最常遇到的分歧点。把它们放在一张表里比较，比逐个看介绍更能看出差异。

| 客户端 | 内核 | 覆盖系统 | 原生订阅格式 | 维护状态 | 最该先确认的一件事 |
|---|---|---|---|---|---|
| [Clash Verge Rev](/clients/clash-verge-rev) | Mihomo | Windows、macOS、Linux | Clash YAML，Base64 需转换 | 活跃 | TUN 需要系统网络权限，你能否接受配置概念 |
| [FlClash](/clients/flclash) | Mihomo | Windows、macOS、Linux、Android | Clash YAML | 活跃 | 高级调试项较少，是否够用 |
| [Clash Mi](/clients/clash-mi) | Mihomo | Windows、macOS、Linux、Android、iOS | Clash YAML | 活跃 | iOS 上架地区与功能差异 |
| [Clash Nyanpasu](/clients/clash-nyanpasu) | Mihomo、多内核可选 | Windows、macOS、Linux | Clash YAML | 活跃 | 版本差异与文档分散程度 |
| [v2rayN](/clients/v2rayn) | Xray、sing-box 等 | Windows、macOS、Linux | Base64、分享链接 | 活跃 | Clash YAML 只在部分版本或转换后可用 |
| [Shadowrocket](/clients/shadowrocket) | 自有 | iOS、iPadOS | 部分兼容 Clash YAML、Base64、分享链接 | 活跃 | 商店地区与付费方式 |
| [Stash](/clients/stash) | Clash 风格 | iOS、iPadOS、macOS | Clash YAML、Stash 覆写 | 活跃 | 覆写与脚本的学习成本 |
| [sing-box](/clients/sing-box) | sing-box | Windows、macOS、Linux、Android、iOS | sing-box JSON、远程配置 | 活跃 | 是否愿意直接维护 JSON |
| [OpenClash](/clients/openclash) | Mihomo、Clash | OpenWrt | Clash YAML | 活跃 | 固件与依赖，以及路由器性能 |
| [Nikki](/clients/nikki) | Mihomo | OpenWrt | Clash YAML | 活跃 | 必须 OpenWrt 24.10 及以上 |

### 桌面 Clash 三选一

Clash Verge Rev 是功能最完整的一档，订阅管理、规则分流、TUN 模式、多配置切换都在同一个界面里；代价是信息密度高，新手第一次打开会看到大量陌生概念。FlClash 把界面收窄，覆盖桌面与 Android，适合“导入 Clash 订阅就能用”的人，但高级调试项相对少。Clash Nyanpasu 提供配置增强与多内核选择，社区规模小于前两者，文档也分散一些。

选择时不必比较功能数量，先问自己会不会去改策略组与覆写。如果不会，FlClash 的简洁更省时间；如果会，Clash Verge Rev 的可调项更多。

### Clash Mi 的位置

Clash Mi 覆盖五个平台，是少数同时提供桌面与 iOS 版本的 Mihomo 客户端。它的界面比传统 Clash GUI 轻，适合移动端为主、希望跨设备保持一致的用户。限制同样明确：生态与教程数量少于 Clash Verge Rev，高级规则调试能力有限，iOS 地区可用性需要在下单前核对。

它与 Karing 同属一个项目组织，但 Karing 是 sing-box 内核，Clash Mi 是 Mihomo 内核，订阅格式不能互换。看到同一个组织名就认为订阅可以通用，是最常见的误判之一。

### v2rayN 与 sing-box：两个“核心优先”的选择

v2rayN 是 Windows 上历史较长的多协议客户端，支持 Xray、sing-box 等核心。它的优势是协议覆盖与节点管理，劣势是 Clash YAML 不是原生主格式，不同版本的核心选择会影响协议支持。已有 Base64 订阅或分享链接的人用它更顺，只拿 Clash 订阅的人要多一步转换。

sing-box 是内核与官方客户端的合集，能力完整，学习曲线也最陡。它适合愿意直接写 JSON、需要原生出站路由的人。

### iOS 上的 Shadowrocket 与 Stash

Shadowrocket 是 iOS 上使用面最广的付费客户端，支持规则代理、订阅管理与流量查看，能导入部分 Clash 配置。限制写在数据里：需要外区 Apple ID 购买，Clash YAML 仅部分兼容，规则语法与 Mihomo 不完全一致。

Stash 更接近 Clash 的配置体验，提供策略组与覆写，同时有 macOS 版本。它的配置能力强，学习成本与价格也更高，而且 iOS 与 macOS 的购买、功能可能不同。两者都不会自动兼容所有机场订阅。

### 路由器上的 OpenClash 与 Nikki

OpenClash 是 OpenWrt 上使用最广的 Clash 系透明代理插件，支持订阅管理与规则分流，把代理能力放到路由器层。Nikki 同样是 Mihomo 路线，但项目明确要求 OpenWrt 24.10 及以上版本，低于该版本的固件不应强行安装。两者之间的选择往往不是功能比较，而是固件版本决定的：版本够，两个都能试；版本不够，只剩 OpenClash 一条路。路由器侧的完整说明在[OpenWrt 客户端](/clients/openwrt)。

## Windows：三种安装来源与一个主客户端原则

Windows 有 9 个客户端实体，是选择最多、也最容易互相干扰的平台。常见的问题是装了三四个客户端，每个都开了系统代理或 TUN，结果 DNS 解析混乱、部分网站间歇性打不开。

安装来源只有三类值得考虑：项目在 GitHub 的 Releases 页面、项目官网，以及操作系统自带的应用商店。第三方“整合包”“机场定制版”“绿色版”不在考虑范围内，因为无法确认它们是否替换了内核或附加了脚本。

安装前的核对顺序是：确认发布页属于项目本身，确认下载的文件对应你的系统，确认版本号与发布日期，确认许可证类型。本站数据里，多数开源客户端标注 GPL-3.0，v2rayA 标注 AGPL-3.0，商业客户端则没有开源许可证。

安装后的原则是只保留一个主客户端接管流量。其余客户端可以装着备用，但不要同时启用系统代理或 TUN。切换时先关闭旧客户端的接管，再启动新的，顺序反了容易出现虚拟网卡残留。

Windows 上的两个高频故障点：一是 TUN 模式需要管理员权限与网络驱动，权限不足时开关会灰掉或静默失败；二是系统代理只对遵守系统代理设置的程序生效，部分应用会绕过它。验证方法见下文“安装后的六步验证”。更细的安装说明见[Windows 客户端](/clients/windows)。

## Android：安装包来源比功能更值得先确认

Android 有 8 个客户端实体：FlClash、Hiddify、Karing、Clash Mi、v2rayNG、Clash Meta for Android、NekoBox 与 sing-box。格式覆盖面很广，Clash YAML 与 Base64 都有原生支持的选择。

安装来源需要格外小心，原因是同名应用在商店里可能不是同一个维护者。本站数据对两个条目给了明确提示：v2rayNG 的 Google Play 版本与 GitHub 版本需要区分；NekoBox 的官方项目已提示维护资源有限，并特别警告不要使用其名称下已被第三方控制的 Google Play 版本。这类提示不是孤例，而是 Android 生态的普遍风险。

判断方法有三步：核对包名与开发者，核对项目页是否链接到该商店条目，核对更新日志是否与 GitHub 发布记录一致。三步都对不上，就不要安装。

第二个问题是后台保活。Android 的电池优化会限制后台网络，VPN 服务被系统回收后表现为“锁屏几分钟就断”。处理顺序是：把客户端加入电池优化白名单，允许后台活动与自启动，保留常驻通知，不要用“清理加速”类工具。不同厂商的系统菜单名称不同，路径需要按系统版本找，具体限制属于待核实项。

第三个问题是分流。Clash Meta for Android 与 FlClash 走 Clash 规则体系，v2rayNG 的规则体系与 Clash 不同。需要“某些应用走代理、某些直连”的人，应该在 Clash 系里选，而不是装完 v2rayNG 再找规则。更多说明见[Android 客户端](/clients/android)。

## iOS 与 iPadOS：付费、地区与配置迁移

iOS 有 11 个客户端实体，但只有 7 个明确标注支持 iPadOS：Shadowrocket、Stash、Quantumult X、Surge、Streisand、Potatso、OneClick。另外 4 个（Hiddify、Karing、Clash Mi、sing-box）在数据里只写 iOS，iPad 能否安装取决于商店条目，属于待核实项。这个差异在看清单时很容易被忽略。

iOS 客户端分两类。一类是付费商业软件，Shadowrocket、Stash、Quantumult X、Surge 都在此列，价格以 App Store 地区价格为准；另一类是 Streisand、Potatso、OneClick，价格同样以商店页面为准，定位更轻量。

购买前要确认三件事：商店地区是否上架、开发者是否是项目本身、内购是否影响核心功能。Shadowrocket 的数据明确写了“需要外区 Apple ID 购买（地区限制）”。本站不提供 Apple ID，也不指导规避地区限制，这一步需要用户自行判断合规性。

配置迁移是另一个门槛。iOS 客户端大多不能直接读取完整的 Mihomo 配置。Shadowrocket 只部分兼容 Clash YAML，Stash 用覆写机制补足，Quantumult X 有独立的配置语法。把桌面上跑通的 YAML 直接导入，常见结果是节点在、策略组没了，或者规则顺序被重排。迁移前应先在桌面端导出一份精简配置，只保留必要节点与规则。

最后是系统层的网络扩展。iOS 上所有代理客户端都通过系统网络扩展接管流量，同一时间只能有一个处于连接状态。切换客户端前先断开旧的，否则会出现“显示已连接但无流量”的假象。系统侧说明见[iPhone / iPad 客户端](/clients/ios)。

## macOS：签名、架构与网络扩展

macOS 有 11 个客户端实体，比 Windows 多两个，多出来的是 Stash 与 Surge 的桌面版本。生态分成两条线：开源 GUI（Clash Verge Rev、FlClash、Clash Nyanpasu、Clash Mi、Mihomo Party、Hiddify、Karing、v2rayN、sing-box）与商业软件（Stash、Surge）。

第一件要确认的是架构。Clash Verge Rev 的数据特别提示下载时需区分 macOS 的 Intel 与 Apple Silicon 版本。装错架构的典型表现是应用能打开但内核启动失败，或者系统提示“无法验证开发者”。第二件是签名与公证：App Store 分发的应用由系统校验，GitHub 分发的开源包可能未签名，首次运行需要在系统设置里手动允许。这一步属于系统安全机制，不应通过关闭 Gatekeeper 来绕过。

第三件是网络扩展授权。macOS 上的 TUN 模式依赖系统网络扩展，首次开启会弹出授权窗口，需要输入管理员密码。拒绝授权后，客户端可能仍显示“已连接”，但实际没有接管流量。判断方法是看系统设置里的网络扩展列表，而不是看客户端的状态灯。

第四件是登录项。只保留一个客户端随系统启动，其余手动打开；多个登录项会在开机时争抢网络配置。

最后是卸载残留。删除应用后，网络扩展与登录项可能仍在；换客户端前先关闭 TUN、退出登录项，再检查系统设置里的网络扩展列表。macOS 侧的整体说明见[macOS 客户端](/clients/macos)。

## Linux：包格式、桌面环境与无头主机

Linux 有 10 个客户端实体，覆盖三种使用形态：桌面 GUI、Web 控制台、纯命令行核心。

桌面 GUI 包括 Clash Verge Rev、FlClash、Clash Nyanpasu、Clash Mi、Mihomo Party、Hiddify、Karing 与 v2rayN。Clash Verge Rev 的数据提示要区分 DEB、RPM 与 AppImage 三种包格式。选错格式的表现不是报错，而是依赖缺失或图标不显示。AppImage 不安装依赖，适合临时试用；DEB 与 RPM 适合长期使用，但要跟发行版的库版本匹配。

Web 控制台形态以 v2rayA 为代表，支持 Linux 与 OpenWrt，提供浏览器界面与透明代理，适合没有桌面环境的主机或服务器。使用它需要理解透明代理与系统路由，配置错误会影响整台主机的网络。

纯命令行形态是 sing-box。它没有图形界面，配置即文件，适合把代理作为系统服务管理的场景。

无头主机有三个注意点。第一，TUN 需要 root 或相应的网络能力，普通用户运行会失败。第二，防火墙规则可能与 Docker、libvirt 等现有规则冲突，启用前应先查看 iptables 或 nftables 的当前配置。第三，没有桌面环境时无法用托盘图标判断状态，只能靠日志与连通性测试。

桌面环境也有影响。部分 GUI 依赖 GTK 或 Qt 运行时，在精简桌面（如只装窗口管理器的环境）里可能缺库。遇到启动即退出，先看终端输出的缺失库名，而不是怀疑订阅。更多内容见[Linux 客户端](/clients/linux)。

## OpenWrt：固件版本先于插件选择

OpenWrt 有 5 个客户端实体：OpenClash、Nikki、PassWall2、HomeProxy 与 v2rayA。它们不是同一类工具，配置格式分成三组。

Clash YAML 组：OpenClash 与 Nikki。OpenClash 支持 Mihomo 与 Clash，覆盖订阅管理与规则分流；Nikki 是 Mihomo 透明代理与策略管理插件，项目明确要求 OpenWrt 24.10 及以上版本。

sing-box JSON 组：HomeProxy。它基于 sing-box，适合希望用原生配置管理家庭网络的用户，Clash YAML 不直接适用。

Base64 与分享链接组：PassWall2 与 v2rayA。PassWall2 支持 Xray、sing-box 等核心，提供节点、透明代理与访问控制；v2rayA 提供 Web 控制界面，可用于部分路由与网关环境。

安装前必须核对五件事：OpenWrt 版本、CPU 架构、包管理器、存储空间、防火墙实现。五个里有一个不匹配，插件就可能装上了但不工作。路由器型号不明时，不要直接刷入他人提供的固件或配置备份。

透明代理的故障特征是“全家一起断”。因此动手前应准备好恢复路径：保留 LAN 直连方式，记录原始 DNS 与防火墙设置，确认能通过 SSH 进入路由器。

性能上限由 CPU 决定。路由器跑代理时，吞吐通常受单核性能与加密运算限制，千兆宽带不等于千兆代理。如果需要高吞吐，应该把代理放在性能更强的设备上，路由器只做转发。路由器侧的完整路径见[OpenWrt 客户端](/clients/openwrt)与[路由器与家庭网络](/guides/router)。

## 安装后的六步验证

装完客户端不等于配置成功。下面六步按顺序执行，每一步都有明确的通过标准，任何一步失败就停在那里，不要继续往下开功能。

1. **记录版本与来源。** 写下客户端版本、内核版本、下载页面地址与文件校验值（如果提供）。出问题时才能回到已知状态。

2. **导入前先看订阅内容。** 用浏览器打开订阅链接，确认返回的是 Clash YAML、Base64、JSON 还是单条链接。返回登录页、错误页或空内容时，问题在订阅端，不在客户端。

3. **只测一个节点。** 导入后先选一个延迟较低的节点，做一次连通性测试。延迟测试通过只说明握手成功，不等于能传输数据；真正的验证是打开一个网页。

4. **先用系统代理，再开 TUN。** 系统代理只需要应用层配合，排查面小；TUN 涉及虚拟网卡、路由表与 DNS。先用系统代理确认订阅可用，再开 TUN 解决不遵守系统代理的程序。

5. **查出口与 DNS。** 打开一个显示出口 IP 的公开页面，确认 IP 与所选节点地区一致；再检查 DNS 解析是否走了预期路径。两步都通过，才说明代理链路完整。不要只依赖机场自带的检测页面。

6. **观察十分钟再改规则。** 打开常用网站与应用，观察十分钟，记录哪些能通、哪些不通。规则问题应该在这一步暴露。

验证过程中建议保留两份副本：原始订阅链接，以及导入后导出的配置文件。多数客户端支持导出配置，但覆写与本地修改未必包含在内，所以原始链接更重要。订阅更新失败时的排查步骤见[订阅更新失败](/support/subscription-failure)。

## 维护状态与风险：四个需要单独标注的条目

24 个实体里，维护状态不是“活跃”的有 4 个：Mihomo Party 待核实、NekoBox 资源有限、Potatso 待核实、OneClick 待核实。这四个条目不应被当成默认推荐，原因各不相同。

| 条目 | 数据状态 | 具体风险 | 处理建议 |
|---|---|---|---|
| Mihomo Party | 维护状态待核实 | 版本迭代可能带来配置兼容变化，社区资料少于老牌客户端 | 可以试用，不作为唯一入口；下载前查看项目发布页近期记录 |
| NekoBox | 维护状态资源有限 | 官方项目提示维护资源有限，并警告同名 Google Play 版本被第三方控制 | 仅限有基础的用户；不要从商店同名条目安装 |
| OneClick | 官方入口未核实 | 数据里没有可确认的官方项目页或完整商店 URL | 本站不提供下载入口，需自行在商店核对开发者 |
| Potatso | 维护状态待核实 | 协议覆盖偏旧，以 Shadowsocks、SSR、SOCKS 为主 | 不适合以 VLESS 或 Clash YAML 为主的订阅 |

另外三个条目不属于“维护状态”问题，但同样要标注。Clash Nyanpasu 的社区规模小于 Clash Verge Rev，部分高级功能依赖具体版本；FlClash 的高级调试与配置项相对少；Clash Verge Rev 在订阅转换失败时不会自动修复机场格式。

iOS 侧的风险集中在价格与上架。7 个商业或价格待核实的条目都写“以 App Store 地区价格为准”，本站没有记录具体金额，也不提供跨区购买方法。上架状态会随地区与时间变化，购买前必须在所属商店确认开发者与内购项目。

这份数据的时间戳是 2026-11-30。客户端项目更新频繁，维护状态与版本号会变；价格与上架状态变化更快。页面里的“活跃”只表示资料记录时项目仍在发布，不构成对未来的承诺。

## 故障排查：按层定位，不要从重装开始

客户端故障的共同点是现象相似、原因分散。重装能解决一部分问题，但会丢掉现场。更有效的方法是按层定位：先判断故障在订阅、客户端、系统网络、DNS、节点还是路由器，再决定动作。

| 现象 | 最可能所在层 | 先查什么 | 先别做什么 |
|---|---|---|---|
| 导入时报错或节点数为 0 | 订阅与格式 | 浏览器打开链接看返回内容 | 反复重装客户端 |
| 节点列表正常但延迟全部超时 | 节点与线路 | 换节点、换协议或端口再测 | 修改规则与 DNS |
| 延迟正常但网页打不开 | 系统代理与 DNS | 系统代理是否生效、DNS 是否被接管 | 直接开 TUN |
| 只有部分网站打不开 | 规则 | 规则命中与策略组走向 | 清空全部规则 |
| 开 TUN 后整机断网 | TUN 与路由 | 虚拟网卡、路由表、其他 VPN 软件 | 同时开两个客户端 |
| 手机锁屏几分钟后断连 | 系统保活 | 电池优化、后台活动、常驻通知 | 只重装应用 |
| 路由器下所有设备断网 | 路由器与固件 | 固件版本、依赖包、DNS 劫持设置 | 直接恢复出厂 |
| 订阅更新失败但旧节点仍可用 | 订阅域名与令牌 | 令牌是否被重置、域名是否更换 | 删除旧配置 |

### 导入失败：先看返回内容，而不是客户端

导入失败的绝大多数原因在客户端之外。第一步永远是用浏览器打开订阅链接，看返回的是配置文件、登录页、错误提示还是空白。返回登录页说明链接需要重新登录获取；返回错误提示说明令牌过期或被重置；返回空白说明域名或网络有问题。

第二步看格式。以 `proxies:` 开头是 Clash YAML；一整段无换行字符是 Base64；以 `{` 开头且含 `outbounds` 是 sing-box JSON。格式与客户端不匹配时，报错信息通常不会明说“格式不对”，而是显示解析失败或节点为空。

第三步看链接完整性。从聊天工具或网页复制时，链接可能被截断或转义。带 `&` 的参数尤其容易被截断，表现为“有时能导入、有时不能”。

第四步才是客户端。清空旧配置再导入、换一个客户端交叉验证、查看界面日志里的具体错误行。如果换客户端后同样失败，问题基本可以确定在订阅端。

### 能连不能上网：代理生效不等于 DNS 正确

“能连上”通常指客户端显示已连接、节点延迟可测；“不能上网”指网页打不开或解析失败。两者之间隔着系统代理、DNS 与规则三层。

先确认系统代理是否真的生效。浏览器能打开国内网站但打不开境外网站，往往说明系统代理没有接管，或者规则把境外流量走了直连；两者都打不开，说明 DNS 或路由有问题。再看 DNS：如果客户端使用 fake-ip 模式，部分应用会因为不识别假地址而失败；如果使用远端解析，DNS 请求本身要能到达服务器。

规则也会制造“能连不能上网”。规则把目标域名走了直连、或者策略组指向了一个不可用节点，表现都是打不开。临时把模式切成全局测试，如果全局能通、规则不通，问题就在规则。DNS 的完整说明见[DNS 知识](/guides/dns)与[DNS 排查](/support/dns)。

### TUN 与权限：先解决接管，再谈速度

TUN 模式通过虚拟网卡接管流量，因此需要比系统代理更高的权限：Windows 需要管理员权限与网络驱动，macOS 需要网络扩展授权，Linux 需要 root 或相应的网络能力，Android 通过系统的 VPN 服务实现。

开启后整机断网，常见原因有三个：与其他 VPN 或加速器冲突、路由表被错误修改、DNS 设置指向了不可达的服务器。处理顺序是关闭其他接管类软件，退出客户端再重新打开，检查虚拟网卡是否残留，最后再改 DNS。

TUN 不是“更高级所以更好”。它解决的是不遵守系统代理的程序，代价是更大的权限与更复杂的排错。日常浏览器使用，系统代理就够。两种接管方式的差异见[系统代理与 TUN](/guides/tun)。

### 后台保活：移动端的断连多数不是客户端问题

Android 与 iOS 都会在后台回收网络服务。Android 的表现是锁屏一段时间后断连，iOS 的表现是切到后台几分钟后连接被系统挂起。

Android 的处理顺序：把客户端加入电池优化白名单，允许后台活动与自启动，保留常驻通知，关闭针对该应用的省电策略。做完仍然断，检查是否装了其他 VPN 类应用，或者系统的“智能省电”是否覆盖了白名单。

iOS 的处理空间更小。低电量模式会限制后台活动，系统的网络扩展由系统统一管理，用户能做的只有关闭低电量模式、保持应用在后台、避免同时启用多个 VPN 配置。如果仍然频繁断连，问题可能在节点或线路，而不是保活。

### 路由器依赖：一处配置错误会影响全部设备

路由器上的故障没有“只影响一台设备”这种选项。插件依赖固件版本、CPU 架构、依赖包与防火墙实现，任何一项不匹配都可能让整个局域网失去连接。

排查顺序：先确认路由器本身能上网（关闭插件后测试），再确认插件是否启动，再确认 DNS 劫持是否生效，最后确认规则与节点。不要在插件未启动时改 DNS，也不要在 DNS 未通时换节点。

恢复路径要提前准备：记住路由器的 LAN 地址，保留 SSH 或串口进入方式，备份原始配置。配置过程中一次只改一项，改完立即验证。路由器侧的完整排查见[故障诊断中心](/support/diagnosis)。

## 人群、系统与格式的匹配表

把前面几节压缩成一张表，先找到最接近你的一行，再看“不建议”那一列。

| 你的约束 | 首选 | 次选 | 不建议 | 原因 |
|---|---|---|---|---|
| Windows 新手，订阅是 Clash YAML | FlClash | Clash Verge Rev | v2rayN | v2rayN 不原生读 Clash YAML |
| Windows 需要完整规则与 TUN | Clash Verge Rev | Clash Nyanpasu | FlClash（高级项少） | 复杂规则调试需要更多可调项 |
| Windows 已有 Base64 或多协议节点 | v2rayN | sing-box | Clash 系（需转换） | 格式不匹配会增加一次转换风险 |
| Android 新手，订阅是 Clash YAML | FlClash | Clash Mi | NekoBox | NekoBox 维护资源有限，门槛偏高 |
| Android 需要策略组与规则分流 | Clash Meta for Android | FlClash | v2rayNG | v2rayNG 的规则体系与 Clash 不同 |
| iPhone 已有 Clash 规则并接受付费 | Stash | Shadowrocket | Potatso | Potatso 协议覆盖偏旧 |
| iPhone 只需要订阅与基本分流 | Shadowrocket | Stash | OneClick | OneClick 官方入口未核实 |
| macOS 需要图形界面与 TUN | Clash Verge Rev | FlClash | 未区分架构的安装包 | Intel 与 Apple Silicon 不能混装 |
| Linux 无桌面或服务器环境 | v2rayA | sing-box | 桌面 GUI | 无桌面环境无法使用托盘与窗口 |
| OpenWrt 24.10 及以上 | Nikki | OpenClash | 低于 24.10 强装 Nikki | 项目明确要求 24.10 及以上 |
| OpenWrt 且订阅是 Base64 | PassWall2 | v2rayA | OpenClash | OpenClash 面向 Clash YAML |
| 完全不希望付费 | Clash Verge Rev、FlClash、Clash Mi、sing-box 等开源条目 | 商店免费条目 | 来源不明的破解版 | 破解版无法确认是否被篡改 |

表里没有“最好”的客户端，只有匹配与否。同一个人的不同设备也可以用不同客户端：桌面用 Clash Verge Rev 做规则，手机用 Shadowrocket 做轻量分流，路由器用 OpenClash 覆盖电视与 IoT 设备。前提是每一端都单独验证过。

需要按条件筛选时，用[客户端匹配器](/tools/client-matcher)按系统与格式缩小范围，再用[兼容性查询](/tools/compatibility)核对具体品牌的资料状态。想看品牌侧的结果，进入[Clash 机场推荐](/recommend/clash)。

## 本站不做什么，以及资料边界

这一页是客户端知识库，不是分发渠道。本站不开发客户端，不提供安装包下载，不做镜像站，也不提供 Apple ID 或跨区购买方法。所有入口都指向项目自身的 GitHub 页面、官网或 App Store 条目；无法核实的入口保持为空，不用拼接链接代替。

资料边界有三条。第一，客户端的功能、平台与限制来自项目公开信息与本站整理，标注日期为 2026-11-30，之后的变化不在本页覆盖范围内。第二，兼容性结论最高只到“资料记载支持”，没有逐客户端的导入截图与版本记录，因此不写成“已验证”。第三，测速数据只有资料记录与未验证状态，本页不引用任何具体速度数字来比较客户端，也没有本站独立测速记录。

## 常见问题

**1. 应该先装客户端，还是先买机场？**
先看手上有没有订阅。已有订阅就先确认格式，再选客户端；还没有订阅就先确定系统与用途，因为客户端会决定候选机场的范围。32 份品牌档案里只有 13 个对 Clash Verge Rev 有正向记录，选错客户端会让候选池直接缩小。

**2. Clash Verge Rev 和 FlClash 都是 Mihomo，订阅表现会一样吗？**
不会完全一样。内核相同只保证协议解析能力接近，界面层对订阅的解析、覆写处理和默认配置各不相同。同一份 YAML 在一个客户端里显示策略组、在另一个里只显示节点，是常见现象。换客户端后应重新验证，而不是假设无缝迁移。

**3. 机场说“支持 Clash”，为什么导入 v2rayN 没反应？**
因为“支持 Clash”通常指提供 Clash YAML，而 v2rayN 的原生格式是 Base64 与分享链接，Clash YAML 只在部分版本或转换后可用。要么换成 Clash 系客户端，要么在本机做转换并接受规则丢失。

**4. Shadowrocket 能完整还原 Clash YAML 吗？**
不能。本站数据把它的订阅支持标为“Clash YAML（部分兼容）”，意思是节点与部分规则可以读取，但 Mihomo 的扩展字段、覆写与脚本不一定生效。导入后应逐项检查策略组与规则，而不是看到节点出现就认为配置完整。

**5. 没有外区 Apple ID，还能用 iOS 客户端吗？**
这取决于应用在所属商店的上架情况。Shadowrocket、Stash、Quantumult X、Surge 都是付费应用，价格与上架状态按地区变化。本站不提供账号，也不指导规避地区限制；能自行在所属商店找到并购买的人，才适合走这条路。

**6. Mihomo Party 现在还能当主力吗？**
可以试用，但不建议作为唯一入口。它的维护状态在数据里标为待核实，版本迭代可能带来配置兼容变化，社区资料也少于老牌客户端。把它当第二客户端、保留一个已知可用的替代品，风险更小。

**7. NekoBox 为什么标“维护资源有限”？**
两个原因都来自项目自身的提示：官方项目说明维护资源有限；同名 Google Play 版本已被第三方控制，不应安装。这让它不适合完全新手，也不适合作为长期唯一入口。已有 sing-box 配置经验的人可以用，但要确认安装来源。

**8. OneClick 为什么没有下载入口？**
本站数据里它的官方链接为空，入口状态标为未核实。按照不拼接猜测链接的规则，页面不提供按钮。需要使用时只能在 App Store 内自行核对开发者与应用信息，无法核对就不建议安装。

**9. OpenClash、Nikki、PassWall2 在 OpenWrt 上怎么选？**
看订阅格式与固件版本。Clash YAML 且固件为 24.10 及以上，Nikki 与 OpenClash 都可以；低于 24.10 不要强装 Nikki。Base64 或分享链接为主，选 PassWall2 或 v2rayA。sing-box JSON 为主，选 HomeProxy。

**10. 系统代理和 TUN 应该先用哪个？**
先用系统代理。它只影响遵守系统代理设置的程序，排查面小，适合验证订阅是否可用。确认可用后再开 TUN，解决不遵守系统代理的应用。TUN 需要更高权限，也更容易与其他 VPN 或虚拟网卡冲突。

**11. 一个订阅能同时导入电脑和手机吗？**
技术上通常可以，但要看服务商的设备数量与并发限制。本站数据里多数品牌没有标注具体设备数，部分写“不限设备”，这不等于允许无限制并发或分享订阅。

**12. 客户端更新后配置丢了怎么办？**
先确认是订阅被清空还是本地覆写丢失。订阅可以重新拉取，本地修改通常需要重新配置。更新前应导出配置文件、记录客户端与内核版本，并保留原始订阅链接。多数客户端的配置目录可以手动备份，但覆写与脚本是否包含在内，需要看具体实现。

## 下一步

按系统继续阅读，或者直接进入兼容性核对：

- [客户端兼容性中心](/clients/compatibility)：32 个品牌 × 7 个客户端维度的资料状态
- [Windows](/clients/windows)、[Android](/clients/android)、[iPhone / iPad](/clients/ios)、[macOS](/clients/macos)、[Linux](/clients/linux)、[OpenWrt](/clients/openwrt)
- [订阅管理](/guides/subscription)、[Clash YAML](/guides/yaml)、[系统代理与 TUN](/guides/tun)、[DNS](/guides/dns)
- [客户端匹配器](/tools/client-matcher)、[Clash 机场推荐](/recommend/clash)、[专属客户端品牌](/brands/custom-client)

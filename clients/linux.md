---
title: 'Linux Clash 客户端：DEB、RPM、AppImage 与无桌面方案'
description: 'Linux 机场客户端：Clash Verge Rev、FlClash、v2rayN、v2rayA、sing-box。DEB、RPM、AppImage 格式、TUN、systemd 与无头服务器。'
---

# Linux 客户端

<script setup>
import ClientDirectory from '../.vitepress/theme/components/ClientDirectory.vue'
</script>

<div class="page-lede">
  Linux 的下载页很少败在功能比较上，真正决定成败的是<strong>包格式、运行身份与接管方式</strong>。同一份 Clash YAML，桌面用 DEB 装上就能导入；换到没有图形界面的云主机，问题会立刻变成谁来运行这个进程、能不能创建虚拟网卡、日志又该去哪里看。这一页按这三条线往下走，先解决装得上、起得来、能接管，再比较这 10 个实体各自的位置。
</div>

## 这一页的顺序：包格式、运行身份、接管方式

本站客户端数据里，支持 Linux 的条目共 10 个。Clash Verge Rev、v2rayN、FlClash、Clash Nyanpasu、Hiddify、Karing、Clash Mi、Mihomo Party 属于图形界面，sing-box 与 v2rayA 属于核心与命令行形态，其中 v2rayA 用浏览器界面管理。按维护状态统计，9 个标为活跃，Mihomo Party 标为待核实。这个分布说明桌面端的选项足够多，真正拉开差距的是有没有桌面环境。

第一件事是发行版。Debian、Ubuntu、Linux Mint 走 DEB；Fedora、Rocky Linux、AlmaLinux、openSUSE 走 RPM；Arch 与 Manjaro 更常用 AUR 或源码；拿不准时用 AppImage 或 Flatpak。包格式选错的报错往往不提格式，只说依赖缺失、图标不显示，或者启动后立刻退出。

第二件事是运行身份。桌面日常使用，普通用户足够；要让 TUN 接管整机流量，进程得能创建虚拟网卡、修改路由表，通常落在 CAP_NET_ADMIN 上。服务器多一层：进程由 systemd 托管，unit 里写谁，进程就以谁的身份运行，写错的表现是服务显示 active，实际没有流量。

第三件事是接管方式。系统代理只对愿意读取代理设置的程序生效，浏览器通常配合，命令行工具常常不配合；TUN 在系统层接管，覆盖更完整，代价是权限、DNS 与路由都要一起改。合理的顺序是先让系统代理跑通，再开 TUN，一次只增加一个变量。

## 四种包格式：DEB、RPM、AppImage、Flatpak

DEB 与 RPM 是发行版包管理体系的产物。安装时由 apt、dnf 或 zypper 读取包内声明的依赖并一并装上，卸载与升级都能被包管理器追踪，系统里多出哪些文件是可查的。代价是与发行版的库版本绑定：为新系统构建的包，装到旧系统上可能缺库，反过来也可能因为依赖版本过高而装不上。用 `apt install ./包名.deb` 这类本地安装方式，包管理器会把缺的依赖补齐，比 `dpkg -i` 之后手动 `apt -f install` 省事。

AppImage 是单文件分发。程序与依赖打包成一个可执行文件，赋予执行权限就能运行，不安装、不写系统目录，删掉文件即结束。它的运行依赖 FUSE 2，对应库是 `libfuse.so.2`；部分发行版默认只有 FUSE 3，于是出现“文件在、双击没反应”。新版运行时支持解包运行作为退路，可以在终端里加参数试一次。AppImage 不自动创建菜单项，也不跟随系统升级，适合试用，不适合当常驻服务。

Flatpak 走另一条路：应用运行在沙箱里，依赖由 runtime 提供，权限由打包者声明，用户可以用 `flatpak override` 调整。好处是版本与宿主解耦，坏处是沙箱默认限制设备与文件系统访问，而 TUN 恰恰需要 `/dev/net/tun` 与网络管理能力，这两样是沙箱最不愿意放开的部分。Flatpak 更适合只做应用内代理的场景，能否接管整机取决于包声明的权限，不能一概而论。本站客户端资料没有登记这些客户端的 Flatpak 条目，具体有没有、由谁维护、是否跟上版本，均标为待核实。

AUR 与源码编译属于社区或自助路线。AUR 的价值在 PKGBUILD 可读，`-bin` 包直接取项目发布的可执行文件，来源与版本能对上；风险在维护者，孤儿包与长期停更的包都很常见。本站资料同样没有登记这些客户端的 AUR 条目，采用前应自己看维护者、最后更新时间与构建日志。

| 格式 | 安装来源 | 依赖处理 | 升级方式 | 常见失败 |
|---|---|---|---|---|
| DEB | Debian、Ubuntu、Mint 等 | dpkg 安装，apt 解析依赖 | 下载新包重新安装 | 依赖缺失，停在半配置状态 |
| RPM | Fedora、RHEL、Rocky、openSUSE | dnf 或 zypper 解析依赖 | 本地包重新安装 | 签名未导入，库版本不匹配 |
| AppImage | 项目发布页 | 自带依赖，需要 FUSE 2 或解包运行 | 手动替换文件 | 缺 libfuse.so.2，挂载点 noexec |
| Flatpak | Flathub 或 .flatpakref | runtime 提供，沙箱限制设备 | flatpak update | 无法访问 /dev/net/tun 等设备 |
| AUR 或源码 | Arch 社区、自行编译 | 按 PKGBUILD 或文档 | 重新构建 | 维护者停更，编译依赖缺失 |

读这张表的方法，是先排除不适用项。发行版能装的优先 DEB 或 RPM，升级与卸载都有记录；临时试用选 AppImage，删文件就结束；希望与系统库隔离、又接受沙箱限制的，才考虑 Flatpak。同一种客户端的不同格式，版本号可能不一致，遇到“界面里没有这个选项”时，先确认包版本。

## 桌面环境：依赖、托盘与授权弹窗

图形客户端在 Linux 上不是装上就能显示。它至少依赖三样东西：图形运行时、托盘或状态区协议、权限弹窗所需的 polkit 代理。精简安装的桌面会缺后两样，表现是程序能启动、进程也在，但托盘图标不出现，授权窗口也弹不出来。

托盘问题在 GNOME 上最常见。GNOME 默认不显示传统系统托盘图标，需要 AppIndicator 扩展；Ubuntu 的默认会话自带，Fedora 等发行版要自行安装。KDE Plasma、XFCE、Cinnamon、MATE 对托盘的支持更直接。判断方法并不复杂：换一个桌面会话登录，或者补上扩展后再看图标是否出现。图标出现了，问题就不在客户端。

Wayland 又叠了一层。托盘图标走 StatusNotifierItem 协议，全局快捷键由合成器管理，客户端不一定能注册。部分客户端在 Wayland 下无法设置全局快捷键，托盘还需要 bar 模块，Sway 与 Hyprland 用户尤其明显。可行的做法是先用 X11 会话验证功能，再决定是否留在 Wayland；把问题直接归给客户端，通常白折腾一轮。

容易被忽略的还有 polkit。TUN 授权、网络配置修改在桌面里往往通过 polkit 弹窗完成，没有 polkit 代理时，客户端拿不到授权，开关点了没反应，日志里也没有明显错误。先确认系统里有 polkit 服务在运行，比反复重装客户端有效。

最后是 root 跑图形界面的问题。X11 下 root 打开图形程序需要额外的访问授权，Electron 类程序在 root 下通常会被沙箱拒绝；用 `--no-sandbox` 绕过，会削弱程序自身的隔离，不建议为了省事这么做。需要 TUN 能力时，用 systemd 给特定进程授予能力，而不是把整个桌面会话提升到 root。

## 10 个 Linux 实体的形态与订阅边界

下表按本站客户端数据整理，列的是“原生能读”，不是“机场一定下发”。Clash YAML、Base64、sing-box JSON 之间没有无损互转通道，把 Base64 转成 Clash YAML 通常只保留节点，机场写好的策略组与规则集不会跟过来。

| 客户端 | 内核 | 原生订阅格式 | Linux 形态 | 维护状态 | 资料里写明的限制 |
|---|---|---|---|---|---|
| Clash Verge Rev | Mihomo | Clash YAML，Base64 需转换 | 桌面 GUI | 活跃 | 界面信息密度高，TUN 需网络权限 |
| FlClash | Mihomo | Clash YAML | 桌面 GUI | 活跃 | 高级调试与配置项相对少 |
| Clash Nyanpasu | Mihomo 或多内核 | Clash YAML | 桌面 GUI | 活跃 | 社区规模较小，文档分散 |
| Clash Mi | Mihomo | Clash YAML | 桌面 GUI | 活跃 | 高级规则调试能力有限 |
| Mihomo Party | Mihomo | Clash YAML | 桌面 GUI | 待核实 | 维护状态需下载前确认 |
| Hiddify | sing-box | Hiddify 订阅、sing-box JSON、部分通用链接 | 桌面 GUI | 活跃 | Clash YAML 不能直接当原生配置 |
| Karing | sing-box | Karing 订阅、sing-box JSON、通用链接 | 桌面 GUI | 活跃 | 不是 Clash YAML 客户端 |
| v2rayN | Xray、sing-box 等 | Base64、分享链接 | 桌面 GUI | 活跃 | Clash YAML 非原生主格式 |
| sing-box | sing-box | sing-box JSON、远程配置 | 核心与命令行 | 活跃 | 配置语法与 Clash 不同 |
| v2rayA | Xray、v2ray | Base64、分享链接 | Web 控制台 | 活跃 | 需理解透明代理与系统路由 |

Mihomo 内核的五个图形界面都能读 Clash YAML，差别在界面与可调项。Clash Verge Rev 的可调项更多，代价是信息密度高，第一次打开会看到大量陌生概念；FlClash 收窄了选项，适合导入即用；Clash Nyanpasu 提供多内核选择，但社区规模小于前两者；Clash Mi 的界面更轻，高级规则调试能力有限；Mihomo Party 的维护状态标为待核实，可以试用，不宜当作唯一入口。

sing-box 系三个条目读 sing-box JSON 与各自的订阅格式，与 Clash 系不是同一套规则语法，把 Clash YAML 改个扩展名导入会在启动阶段直接失败。v2rayN 与 v2rayA 以 Base64 与分享链接为主，前者在资料里同时列在 Linux 资源池，但主要使用场景仍是 Windows，Linux 版本的实际可用性要以发布页为准。

<ClientDirectory platform="Linux" />

本页不比较客户端速度。客户端不决定线路质量，本站性能记录来自用户提供的文字材料，状态一律为 reported / unverified，也不按客户端区分，拿它排序没有依据。

## 无头服务器：没有托盘时怎么判断状态

无头环境里能用的只有三类。第一类是 v2rayA，它提供 Web 管理界面，用浏览器打开本机端口做节点管理与透明代理，适合有 SSH、没有 X11 的服务器。第二类是 sing-box，配置文件即全部，配合 systemd 运行，适合愿意维护 JSON 的人。第三类是直接运行 Mihomo 内核二进制，自己写配置与 unit。这里要分清登记口径：Mihomo 在本站数据里是内核字段，不是独立客户端实体，用这种方式等于把内核当服务自建，配置、升级与故障都要自己负责。

选择依据仍是订阅格式。Base64 或分享链接交给 v2rayA 最省事；sing-box JSON 交给 sing-box；Clash YAML 交给 Mihomo 内核。没有原生格式时，先考虑换订阅或换机场，而不是在服务器上做一次转换，因为转换丢掉规则之后，无头环境更难看清到底发生了什么。

第二个问题是状态判断。桌面有托盘图标，服务器没有。可用的手段是查监听端口、用命令行发一次请求、看服务日志。这三步能覆盖大部分“服务在跑但没生效”的情况。反过来，不要把“网页能打开”当唯一标准，浏览器可能走了别的路径，代理是否生效并没有被验证。

第三个问题是管理界面的暴露面。Web 控制台默认监听本机端口，方便也危险；为了远程访问改成监听所有地址，又没有访问控制与 TLS，管理接口就暴露在公网上。更稳妥的做法是保持只监听 `127.0.0.1`，用 SSH 端口转发访问。多人共用的机器还要考虑谁能读到订阅链接，订阅链接等同于账号凭据，这一点在服务器上比在桌面上更容易被忽视。

## systemd：unit 写在哪，以谁的身份运行

把客户端交给 systemd，收益是开机自启、崩溃重启、日志集中。要写对三处：unit 放在哪里、以什么身份运行、依赖什么启动。

系统级 unit 放在 `/etc/systemd/system/`，用户级放在 `~/.config/systemd/user/`。用户级服务在用户退出登录后默认停止，需要 `loginctl enable-linger 用户名` 才能常驻；系统级服务不依赖登录会话，但写 unit 需要 root。桌面用户想让代理随手启动，用户级更贴近习惯；服务器上要无人值守，系统级更直接。

下面是一个示意 unit，路径与参数要按实际情况改，不要照抄：

```ini
[Unit]
Description=Proxy core
After=network-online.target
Wants=network-online.target

[Service]
Type=simple
User=proxy
ExecStart=/usr/local/bin/sing-box run -c /etc/sing-box/config.json
Restart=on-failure
RestartSec=5
AmbientCapabilities=CAP_NET_ADMIN CAP_NET_RAW
CapabilityBoundingSet=CAP_NET_ADMIN CAP_NET_RAW
LimitNOFILE=65535

[Install]
WantedBy=multi-user.target
```

几个字段值得单独说明。`User=` 决定进程身份，写 root 等于把整个代理核心放在 root 权限下；`AmbientCapabilities=` 只给需要的两项网络能力，配合 `CapabilityBoundingSet=` 限制上限，比 root 收敛得多。`Restart=on-failure` 让异常退出后自动拉起，但也意味着配置错误会变成循环重启，日志里能看到固定间隔的重复记录。`After=network-online.target` 只保证网络大体就绪，不保证机场域名可解析，有些机器需要把 `RestartSec` 拉开，让重试有间隔。

改完 unit 要执行 `systemctl daemon-reload`，否则 systemd 仍用旧内容。启用并立即启动用 `systemctl enable --now`，看状态用 `systemctl status`，跟日志用 `journalctl -u 服务名 -f`。用户级服务在这些命令前加 `--user`。排查顺序是先看状态里的退出码，再看日志最后二十行，最后才怀疑配置内容。

还有一个细节：部分客户端要靠工作目录找相对路径的配置，unit 里补上 `WorkingDirectory=` 可避免“手动运行正常、服务启动失败”。若手动运行需要 root 而 unit 用了普通用户，失败原因通常就在这两处差异里。

| 运行身份 | 适用场景 | 需要设置 | 代价 |
|---|---|---|---|
| root 直接运行 | 临时验证、一次性排错 | 无 | 权限过大，配置或依赖被替换时影响整机 |
| 专用用户加网络能力 | 常驻 TUN 服务 | User=、AmbientCapabilities | unit 写错则能力不生效 |
| 普通用户加 setcap | 桌面单文件程序 | 对二进制设置文件能力 | 升级或替换文件后失效 |
| 用户级 systemd | 单用户桌面常驻 | enable-linger | 未开 linger 时退出登录即停 |
| 容器内运行 | 隔离测试 | 映射设备、加 NET_ADMIN | 容器网络隔离被削弱 |

## 权限与 TUN：能力、路由与 IPv6

TUN 在 Linux 上的前提有三个：内核暴露 `/dev/net/tun`、进程有创建网卡与改路由的能力、DNS 被正确接管。三者缺一，表现分别是开关灰掉、点击报错、能连上但打不开网页。

第一项检查最简单，看设备节点是否存在。多数发行版内核已内置 tun 模块，节点默认存在；容器里往往没有，需要在启动时映射设备。没有这个节点，任何客户端都无法创建虚拟网卡。

第二项是可授予的能力。创建 tun 设备、配置地址与路由需要 CAP_NET_ADMIN，部分实现还要 CAP_NET_RAW。授予方式有两种：systemd 的 `AmbientCapabilities`，或对二进制文件 `setcap`。前者随 unit 生效，升级二进制不影响；后者写在文件属性上，替换或升级后会丢失，而且对脚本无效。给 AppImage 直接 setcap 通常也不生效，因为实际执行的是挂载镜像里的文件，这种情况更适合解包后运行，或交给 systemd 授予能力。

第三项是 DNS，下一节单独展开。这里先记一个判断：开 TUN 后能 ping 通 IP、但域名解析失败，问题在 DNS；域名能解析、但连接超时，问题多在路由或节点。

路由冲突是最常见的副作用。Docker 会写入自己的 nat 表与转发规则，libvirt 会创建网桥，WireGuard 一类工具会改默认路由，另一个代理客户端的 TUN 也会争抢同一张路由表。表现是开一个正常、开两个断网，或者重启后路由残留、必须手动删网卡。检查用 `ip route show table all` 与 `ip rule` 看默认路由指向哪里，防火墙用 `nft list ruleset` 或 `iptables -t nat -L -n -v` 看有没有把转发丢进 DROP。

IPv6 是另一个盲区。客户端只接管 IPv4 时，IPv6 流量可能绕过代理直接出去，也可能因为路由指向不存在的网关而超时。是否泄漏取决于客户端配置与网络环境，不能默认开了 TUN 就全覆盖。需要确认时，用 `curl -4` 与 `curl -6` 分别请求同一个显示出口地址的页面，比较结果。

最后是恢复手段。改路由与 DNS 之前，记下原始默认网关，确认能从控制台进入系统；出问题时先停服务，再看网卡是否残留，必要时手动 down 掉虚拟网卡。远程操作时，不要把改网络和断开当前 SSH 放在同一步里。

## DNS：resolv.conf 到底归谁管

Linux 没有统一的 DNS 配置入口，这决定了 DNS 故障的形态。systemd-resolved 会把 `/etc/resolv.conf` 指向自己的 stub 文件，NetworkManager、dhcpcd、netplan 也各自能写这个文件，客户端再改一次，就出现多方争夺。第一步永远是 `readlink -f /etc/resolv.conf`，看清它指向哪里，而不是直接编辑。

Clash 系常见的 fake-ip 模式会给域名分配 `198.18.0.0/16` 段内的假地址，由内核按域名转发。它解决的是解析与分流同步的问题，代价是拿到假地址后直接用 IP 连接的程序会失败。远端解析模式把查询交给代理解析，本地解析器需要保持可达。两种模式在无头主机上的失败表现不同：假地址模式下系统调用能返回地址但连接失败，远端解析下常见的是解析超时。

排查顺序可以固定下来：先看当前解析器与链路，再用 `dig @127.0.0.1 域名` 测本地解析是否工作，然后用 `getent hosts 域名` 看系统调用链，最后 `curl -v` 看实际连接的目标地址。四步能区分是解析器没起来、解析走了错误上游，还是连接阶段失败。DNS 的原理与分流关系写在[DNS 知识](/guides/dns)，逐条排查写在[DNS 排查](/support/dns)。

恢复时要回到发行版默认，而不是继续在客户端里加配置；顺序反过来，容易把 DNS 故障误判成订阅失效。

## 订阅导入：Linux 上多出来的四个坑

导入失败的原因在各平台相通：格式不匹配、链接被截断、令牌失效、客户端只支持单节点。Linux 上还有几个额外的坑，值得单独列出来。

第一个是 shell 的 `&`。从浏览器复制订阅链接后在终端里用 curl 下载，不加引号时 `&` 会被当成后台执行符号，实际请求的只是链接前半段。表现是文件很小，或者内容是一段 HTML 错误页。给链接加单引号即可。

第二个是文件属主与权限。用 root 下载的配置放在 `/root` 或 `/etc` 下，普通用户运行的客户端读不到，报错通常是配置文件不存在或权限不足。把配置放到用户目录，或者让 unit 里的 `User=` 与文件属主一致。

第三个是编码。YAML 对 UTF-8 友好，但编辑器另存为 UTF-16 或带 BOM 后，解析会失败；混入不可见字符时，报错行号会指向奇怪的位置。用 `file` 命令确认编码，比逐行肉眼检查快。

第四个是对“原生格式”的误解。本站 32 份品牌档案里，对 Clash Verge Rev 有正向记录的只有 13 个：2 个明确写到具体客户端，8 个只写第三方订阅而没有列出格式，3 个标为条件支持；另有 6 个明确只提供专属客户端，1 个描述冲突，12 个没有可用结论。这条统计与客户端跑在哪个系统无关，因为订阅由机场下发。Linux 用户尤其容易踩到把 Base64 当 Clash YAML 导入的情况，因为 v2rayA 与 v2rayN 的原生格式就是 Base64。逐条状态在[客户端兼容性中心](/clients/compatibility)可以查，格式差异的原理在[订阅管理](/guides/subscription)与[Clash YAML](/guides/yaml)里有更细的说明。

## 故障定位：八种现象分别在哪一层

Linux 的故障有个共同点：现象相似，层次分明。下表把八种常见现象归到最可能的层，并给出一个能立刻执行的验证动作。先验证再动手，比先重装省时间。

| 现象 | 最可能的层 | 一条验证动作 | 处理方向 |
|---|---|---|---|
| AppImage 双击无反应 | 运行依赖 | 终端运行看报错，查文件是否可执行 | 补 FUSE 2，或解包运行 |
| 启动后闪退，终端报缺失库 | 图形运行时 | 看终端输出的库名，或用 ldd 查依赖 | 按发行版安装对应运行时 |
| 托盘图标不显示 | 桌面环境 | 换 X11 会话或补 AppIndicator 后对比 | 装扩展，或改用 Web 面板看状态 |
| TUN 开关灰掉或提示无权限 | 能力与设备 | 查 /dev/net/tun 是否存在，查文件能力 | systemd 授予能力，容器映射设备 |
| 开 TUN 后整机断网 | 路由与防火墙 | 看默认路由、策略路由与 nft 规则 | 停服务，清残留网卡，逐项恢复 |
| 系统代理设置后终端仍直连 | 应用层 | 查环境变量，看请求是否连本地端口 | 在 shell 里导出变量，或改用 TUN |
| 服务 active 但没有流量 | 运行身份 | 查状态退出码、日志末尾、端口监听 | 修 unit，改配置路径与属主 |
| 改 DNS 后包管理器解析失败 | 解析层 | 查 resolv.conf 指向，测 getent 解析 | 恢复发行版默认 DNS 再重试 |

表里的验证动作都不需要额外工具，`ip`、`ss`、`journalctl`、`getent` 属于基础组件。一条验证能排除一层，就不要继续改配置，多层同时改动会让下一次故障更难定位。

## 哪些场景不适合装桌面客户端

有几种场景，装桌面客户端本身就是错误选择。服务器上装图形界面需要 X11 转发或远程桌面，占资源、增攻击面，托盘与通知在远程会话里基本不可用；这类机器应该用 sing-box 或 v2rayA 加 systemd。

容器里跑 TUN 也要克制。TUN 要的是网络管理能力，容器默认不给，放开就意味着容器不再隔离网络。只是让容器内的进程走代理，用环境变量或容器内客户端更合适，不必改宿主路由。

多人共用的主机要考虑流量归属。代理进程以某个用户身份运行，其他用户的流量不会自动经过它；反过来，做成系统级透明代理后，所有流量都走同一出口，日志与隐私问题需要提前说清。

还有一种情况是只想让浏览器走代理。这时浏览器扩展或环境变量就够，不必引入系统级接管。系统版本太旧同样值得放弃折腾：新版二进制对 glibc 有最低要求，老发行版上常见文件在、运行报错，升级系统比寻找兼容旧库的版本更省事。

## 常见问题（10 个）

### Ubuntu 上应该装 DEB 还是 AppImage？

看用途。长期使用、希望随包管理器升级和卸载，选 DEB；临时试用、不想改动系统目录，选 AppImage。两者读的是同一份 Clash YAML，功能差异主要来自版本，而不是包格式。Flatpak 另算，沙箱权限会影响接管能力。

### AppImage 提示找不到 libfuse.so.2 怎么办？

这是系统只有 FUSE 3、缺少 FUSE 2 运行库的典型表现。按发行版装上兼容库，或在终端用解包运行参数启动，看报错是否消失。两种方式都失败时，问题不在 FUSE，回到终端看完整报错。

### Flatpak 版能开 TUN 吗？

不一定。TUN 需要访问 `/dev/net/tun` 并获得网络管理能力，这两项在沙箱里默认不可用，能否开启取决于包声明的权限。本站资料没有登记这些客户端的 Flatpak 条目，实际可用性标为待核实；需要 TUN 时，优先用发行版包或官方二进制。

### 没有桌面的服务器能跑 Clash Verge Rev 吗？

技术上能装，但没有实际意义。它需要图形会话与托盘，服务器上既看不到状态，也没法完成授权。这类机器应改用 sing-box 或 v2rayA，配合 systemd 常驻，用日志与命令行验证。

### TUN 一定要 root 吗？

不需要。真正需要的是 CAP_NET_ADMIN，部分实现还要 CAP_NET_RAW，可以由 systemd 的 AmbientCapabilities 授予，也可以对二进制 setcap。root 只是最省事的写法，代价是权限过大；setcap 的缺点是升级或替换文件后失效。

### systemd 显示 active 但代理不生效，先查什么？

先比对手动运行与 unit 的差异：用户身份、配置路径、工作目录、能力设置。再看状态里的退出码，看日志末尾，确认端口是否真的在监听。四步做完再改配置，否则改了也不知道改对了没有。

### 改 DNS 之后整台机器都上不了网，怎么恢复？

先停掉客户端，再看 `/etc/resolv.conf` 指向哪里。如果它被改成客户端地址而服务没起来，解析必然失败。恢复成发行版默认，重启 NetworkManager 或 systemd-resolved，确认解析正常，再重新启用客户端。

### Wayland 下托盘图标不显示，是客户端的问题吗？

多数时候不是。托盘依赖 StatusNotifierItem 协议，GNOME 需要 AppIndicator 扩展，Sway 与 Hyprland 需要 bar 模块。换 X11 会话或补上扩展后图标出现，就说明客户端本身没问题。

### Clash YAML 和 sing-box JSON 能互转吗？

没有通用的无损通道。两者结构不同，转换通常只保留节点，机场写好的策略组与规则会丢失。Linux 上更省事的做法是直接选对应格式的客户端：Clash YAML 用 Mihomo 系，sing-box JSON 用 sing-box 系。必须转换时在本机做，不要把订阅贴进来源不明的在线工具。

### 系统升级后客户端打不开，先怀疑什么？

先怀疑依赖与权限，而不是配置。升级可能换掉运行库版本，也可能替换二进制导致文件能力失效。用终端启动看报错，确认缺哪个库，再核对 unit 里的能力设置与文件属主。

## 相关页面

- [Clash 客户端中心](/clients/)：24 个实体的清单、内核与订阅格式矩阵
- [客户端兼容性中心](/clients/compatibility)：32 个品牌 × 7 个客户端维度的资料状态
- [Clash Verge Rev](/clients/clash-verge-rev)、[FlClash](/clients/flclash)、[Clash Nyanpasu](/clients/clash-nyanpasu)
- [sing-box](/clients/sing-box)、[v2rayA](/clients/v2raya)、[Mihomo Party](/clients/mihomo-party)
- [订阅管理](/guides/subscription)、[Clash YAML 配置](/guides/yaml)
- [系统代理与 TUN](/guides/tun)、[DNS 知识](/guides/dns)
- [DNS 排查](/support/dns)、[故障诊断中心](/support/diagnosis)
- [客户端匹配器](/tools/client-matcher)、[Clash 机场推荐](/recommend/clash)

<p class="data-note">数据声明：本页客户端字段来自本站客户端数据，核对日期 2026-11-30；包格式、systemd 与权限部分是通用系统知识，不同发行版与版本存在差异，动手前以本机文档为准。页面不提供安装包、不引用未经核实的第三方打包，也不把任何客户端速度写成结论。</p>

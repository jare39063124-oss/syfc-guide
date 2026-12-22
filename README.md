# 沈阳房产办事向导小程序（syfc-guide）

沈阳本地版房产办事向导：选身份 → 答几道题 → 生成材料清单（细化到原件/复印件份数）、办理地点与导航、办理流程、办税指引。后续可扩展到其他城市。

## 功能清单
- 身份驱动向导：我要买房 / 我要卖房 / 过户给家人 / 我是继承人 / 抵押解押
- 材料清单细化：身份证原件+复印件2份、户口本首页/户主页/本人页、结婚证、离婚证+协议/判决书、配偶死亡证明等，按婚姻与产权情况自动带出（离婚、丧偶独立分支）
- 机构库：13 个不动产登记点 + 沈阳市沈阳公证处（地址/工作时间/业务范围/公交地铁），一键高德导航、拨打电话
- 税费速查：住宅税费 + 商业类（非住宅）税费双页签
- 抵押解押流程：结清贷款取材料 → 准备产权人材料 → 抵押权注销登记（全城通办、当场办结、不收费）→ 领证与后续
- 节假日办公时间通知：常规办公时间、2027 年法定节假日闭厅安排（预计）、办理提示与线上渠道
- 房贷计算器：商业/公积金预设利率，等额本息/等额本金，月供、总利息、还款总额；**提前还款试算**（输入已还期数、提前还款金额，选择「缩短期限（月供不变）」或「减少月供（期限不变）」，输出新月供/新期限/末期尾款/节省利息，金额达到剩余本金按提前结清处理）
- 在线填表：不动产登记申请书（抵押权首次登记）、不动产登记申请书（抵押权注销登记）、不动产登记询问记录、授权委托书（不动产登记）；按自然资源部《不动产登记操作规范（试行）》附录 A 统一格式整理，手机填写、自动保存草稿、必填校验、文档式预览，支持打印/存 PDF、导出 HTML、复制全文、分享（安卓壳通过原生桥接实现保存到下载目录、系统打印服务与分享；小程序端支持复制全文/HTML 与转发）
- LPR 更新公告：最新报价（2026-12-21：1年期 3.00%、5年期以上 3.50%）、历史调整、对房贷的影响
- 常见问题 FAQ（含解押、商业税费、节假日、LPR 重定价）

## 目录
- `docs/` 方案与产品文档（01 项目方案、02 PRD、03 沈阳办事数据手册）
- `miniprogram/` 小程序源码（原生 WXML/WXSS/JS，无 npm 依赖）
- `android-demo/` 安卓交互 demo（WebView 壳，H5 资源在 `app/src/main/assets/www/`）
- `.github/workflows/build-apk.yml` GitHub Actions 打包 APK（javac → d8 → aapt2 → zipalign → apksigner → artifact `syfc-guide-apk`）

## 安卓 demo 打包
- 推送到 `main` 或在 GitHub Actions 页面手动触发 `build-apk`，成功后下载 artifact `syfc-guide-apk`（内含 `syfc-guide-demo.apk`，debug 签名）
- 手机安装时允许“未知来源/安装未知应用”；WebView 加载本地 assets，离线可交互（导航/电话外链跳系统）

## 小程序运行
1. 微信开发者工具打开 `miniprogram` 目录（appid 先用测试号 touristappid，真机预览需注册小程序账号）
2. 工具 → 编译预览

## 数据文件（运营可配置）
- `miniprogram/data/offices.js` 机构库
- `miniprogram/data/scenarios.js` 场景库（身份→目的→问卷→步骤；`showWhen` 控制特殊分支）
- `miniprogram/data/tax.js` 住宅税费 / `miniprogram/data/taxCommercial.js` 商业类税费
- `miniprogram/data/notices.js` 节假日办公安排 / `miniprogram/data/lpr.js` LPR 公告
- `miniprogram/data/faq.js` 常见问题 / `miniprogram/data/forms.js` 在线表单定义（与安卓 demo 的 `SYFC.forms` 同源）
- 安卓 demo 的对应数据在 `android-demo/app/src/main/assets/www/data/data.js`
- 机构坐标（coords）一期为空，导航走高德 search URI；坐标补录后自动启用 `wx.openLocation`

## 向导主流程
launch（登录/跳过）→ index（身份 + 快捷工具）→ purpose（目的）→ question（答题）→ guide（分步向导，含地点卡片）→ checklist（待办清单/分享）；底部 tab：首页 / 机构 / 税费 / 工具 / 我的

## 数据口径与来源
- 机构地址/时间：沈阳市自然资源局官网（2026-12 采集）
- 税费：财政部 税务总局 住房城乡建设部公告 2024 年第 16 号；《契税法》第六条；商业类以主管税务机关核定为准
- LPR：中国人民银行授权全国银行间同业拆借中心公布（2026-12-21：1年期 3.0%、5年期以上 3.5%，连续 19 个月不变）
- 2027 年节假日安排为预计，以国务院办公厅通知及各大厅公告为准

# 沈阳房产办事向导小程序（syfc-guide）

沈阳本地版房产办事向导微信小程序原型。

## 目录
- docs/ 方案与产品文档（01 项目方案、02 PRD、03 沈阳办事数据手册）
- miniprogram/ 小程序源码（原生 WXML/WXSS/JS，无 npm 依赖）
- android-demo/ 安卓交互 demo（WebView 壳 APK，本地 SDK 手动打包，build/syfc-guide-demo.apk）

## 本地运行
1. 微信开发者工具（已安装：C:\Program Files (x86)\Tencent\微信web开发者工具，稳定版 2.01.2510260）
2. 打开项目：选择 miniprogram 目录（appid 先用测试号 touristappid，真机预览需注册小程序账号）
3. 编译预览：工具 → 编译；模拟器中选择 iPhone/Android 机型

## 数据文件（运营可配置）
- miniprogram/data/offices.js 机构库（13 登记点+公证处，地址/时间/交通来自官网）
- miniprogram/data/scenarios.js 场景库（身份→目的→问卷→步骤；showWhen 控制离婚/丧偶等特殊分支）
- miniprogram/data/tax.js 税费速查
- miniprogram/data/faq.js 常见问题
- 机构坐标（coords）一期为空，导航走高德 search URI；坐标补录后自动启用 wx.openLocation

## 向导主流程
launch（登录/跳过）→ index（身份）→ purpose（目的）→ question（答题）→ guide（分步向导，含地点卡片）→ checklist（待办清单/分享）

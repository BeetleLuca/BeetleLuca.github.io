<div align="center">

<img src="./favicon.svg" alt="BeetleLuca Emblem" width="68" height="68" />

# BeetleLuca.github.io

**BeetleLuca 的独立个人主页源码 · Moonlight Atelier（月光书房）双主题交互站点**

[![Live Site](https://img.shields.io/badge/Live%20Site-beetleluca.github.io-1D687D?style=for-the-badge)](https://beetleluca.github.io)
[![Stack](https://img.shields.io/badge/Stack-Pure%20HTML%20%C2%B7%20CSS%20%C2%B7%20JS-B84D65?style=for-the-badge)](#-项目结构)
[![Theme](https://img.shields.io/badge/Theme-Dark%20%26%20Light-96741E?style=for-the-badge)](#-核心特性)
[![Deploy](https://img.shields.io/badge/Hosted%20on-GitHub%20Pages-24292F?style=for-the-badge&logo=github)](https://pages.github.com/)

[🌐 访问在线站点](https://beetleluca.github.io) · [🎓 HRM 实训资料库](https://github.com/BeetleLuca/HRM-PracticalTrainingHub) · [👤 GitHub 主页](https://github.com/BeetleLuca) · [📬 联系我](#-联系与外链)

</div>

---

## 📌 项目简介

本仓库托管着我的独立个人名片与作品展示网站 **[beetleluca.github.io](https://beetleluca.github.io)**，采用 **零依赖、零构建步骤** 的原生 `HTML + CSS + JavaScript` 实现，由 GitHub Pages 直接静态发布。

页面以个人头像配色（深青蓝、象牙白、暗玫瑰红、星光金）为灵感构建 **Moonlight Atelier** 视觉体系，将本科 **人力资源管理（HRM）开源实训资料库**、编程起点与跨界工具收藏整合为一个轻量、可交互的个人主页。

---

## ✨ 核心特性

- **双主题无感切换**：内置深色（Midnight Moonlight）与浅色（Ivory Editorial）两套配色，自动跟随系统偏好并记住切换状态，首屏零闪烁（Zero FOUC）。
- **HRM 六大模块交互导览**：内置与 [HRM-PracticalTrainingHub](https://github.com/BeetleLuca/HRM-PracticalTrainingHub) 同步的 6 大核心模块面板，右侧 **可点击六维能力雷达图** 与左侧标签双向联动，并支持一键直达 GitHub 对应实训目录。
- **作品与开源收藏筛选**：支持按「原创项目 / 桌面与效率 / ACG 与直播 / 游戏工具」实时分类筛选。
- **细腻动效与全端适配**：包含随鼠标微动的星尘 Canvas 背景、卡片聚光灯高光、顶部阅读进度条与一键复制邮箱轻提示，完整适配桌面端与手机端。
- **极简部署与维护**：无需 Node.js、npm 或静态站生成器，双击 `index.html` 即可本地预览，上传即可上线。

---

## 📂 项目结构

```text
BeetleLuca.github.io/
├── index.html          # 页面主结构与内容板块
├── styles.css          # Moonlight Atelier 深/浅双主题与响应式样式系统
├── app.js              # 主题切换、星尘 Canvas、HRM 六维雷达联动与分类筛选逻辑
├── favicon.svg         # 浏览器标签页专属矢量图标
├── .nojekyll           # 禁用 Jekyll 构建，启用纯静态极速发布
├── assets/
│   └── avatar.jpg      # 本地化托管的个人头像
└── README.md           # 本仓库说明文档
```

---

## 🛠️ 本地预览与后续维护

1. **本地预览**：直接用 Chrome / Edge / Safari 打开根目录下的 `index.html` 即可预览（支持在地址栏后追加 `?theme=light` 或 `?theme=dark` 指定主题）。
2. **更新 HRM 模块或目录**：编辑 `app.js` 中的 `HRM_MODULES` 数组即可同步更新标签内容、雷达顶点和目录跳转链接。
3. **新增作品卡片**：在 `index.html` 的 `#projectsGrid` 区域复制一张 `<article class="bento-card project-card">` 卡片并标注对应的 `data-category` 即可。

---

## 📬 联系与外链

- **个人官网**：https://beetleluca.github.io
- **GitHub**：https://github.com/BeetleLuca
- **Email**：`beetleluca@foxmail.com`
- **Bilibili · B站**：https://bili2233.cn/NR2biTp
- **小红书 · RedNote**：https://xhslink.cn/o/7u3o1V1xnO0
- **抖音 · Douyin**：https://v.douyin.com/b8yFny2Y94k/

---

<div align="center">
<sub>于繁杂中建秩序，在好奇里见世界。 · Order out of complexity. Curiosity in every tool.</sub>
</div>

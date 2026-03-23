# 芙莉莲 (Frieren) 个人档案网页

这是一个为《葬送的芙莉莲》中的主角——**芙莉莲**量身定制的高度定制化个人展示网页。项目旨在通过现代 Web 技术还原角色的清冷、优雅且充满魔法感的特质。

## 🏗️ 代码架构 (Architecture)

项目基于 **React (Vite)** 构建，并集成了以下核心技术栈：

- **Frontend**: [React](https://reactjs.org/) + [TypeScript](https://www.typescriptlang.org/)
- **Styling**: [Tailwind CSS](https://tailwindcss.com/) (高度定制化色板，排除了紫色系，统一使用森林绿与柔和金)
- **Animation**: [Framer Motion](https://www.framer.com/motion/) (统一采用非线性弹簧物理引擎 `spring`，拒绝 `ease-in-out`)
- **Icons**: [Iconify](https://iconify.design/) (Lucide & Simple Icons 集成)
- **Multimedia**: 原生 HTML5 Audio/Video API 集成自定义控制器

### 核心组件说明
- [Hero.tsx](file:///d%3A/A%20Github%20Project/fulilian/src/components/Hero.tsx): 包含最复杂的黑胶唱片交互逻辑，支持 BGM 播放与唱片臂同步反馈。
- [About.tsx](file:///d%3A/A%20Github%20Project/fulilian/src/components/About.tsx): 实现 3:4 比例的倾斜圆角矩形照片堆叠翻阅效果。
- [Experience.tsx](file:///d%3A/A%20Github%20Project/fulilian/src/components/Experience.tsx): 响应式长条卡片布局，展示历练历程。
- [Projects.tsx](file:///d%3A/A%20Github%20Project/fulilian/src/components/Projects.tsx): 支持图片与视频混合轮播的卡片展示。

---

## 🛠️ 如何修改网站内容

### 1. 修改核心文字与数据
所有的文字、联系方式、经历、项目描述和技能都集中管理在：
👉 [content.ts](file:///d%3A/A%20Github%20Project/fulilian/src/data/content.ts)

*   **基本信息**: 修改 `intro.name` 和 `intro.contact` (电话、微信、邮箱、位置)。
*   **角色/头衔**: 修改 `intro.roles` 数组中的字符串。
*   **经历/项目**: 在 `intro.experience` 和 `intro.projects` 中编辑对象内容。

### 2. 替换素材 (Materials)
所有多媒体素材均存放在 `public/Materials/` 文件夹下。

*   **首页碟片内图片**: 替换 `me1.1.png` 和 `me1.2.png`。
*   **堆叠照片**: 替换 `me2.1.png`、`me2.2.png`、`me2.3.png`。
*   **背景音乐**: 替换 `bgm.flac`。
*   **项目图/视**: 在该目录下放入新文件，并在 `content.ts` 中更新对应的文件名。

### 3. 修改 UI 装饰与交互
*   **配色**: 全局配色定义在 `tailwind.config.ts` 的 `frieren` 色板中。
*   **动效**: 在组件中搜索 `transition={{ type: "spring" ... }}` 进行微调。

---

## 🚀 开发与部署

### 本地开发
```bash
npm install
npm run dev
```

### 构建与部署
推荐使用 [Vercel](https://vercel.com) 进行自动化部署。
1. 将项目推送至 GitHub 仓库。
2. 在 Vercel 后台导入该仓库，框架预设选择 **Vite**。
3. 部署完成后，每次 `git push` 均会自动触发版本更新。

---
*“人类的生命很短，但正因为如此，才如此耀眼。”*

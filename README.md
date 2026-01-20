# Happy Birthday, 小文! 🎂

一个浪漫的生日惊喜网站 - Next.js 版本

## 技术栈

- Next.js 16
- React 19
- TypeScript
- Tailwind CSS 4
- AOS (Animate On Scroll)
- Canvas Confetti

## 开发

```bash
# 安装依赖
npm install

# 启动开发服务器
npm run dev

# 构建生产版本
npm run build

# 静态导出（用于 GitHub Pages）
npm run build
# 输出目录: out/
```

## 目录结构

```
birthday-nextjs/
├── src/
│   ├── app/
│   │   ├── layout.tsx      # 根布局
│   │   ├── page.tsx        # 主页面
│   │   └── globals.css     # 全局样式
│   ├── components/
│   │   ├── Navigation.tsx  # 导航栏
│   │   ├── Hero.tsx        # 首屏
│   │   ├── Memories.tsx    # 照片墙
│   │   ├── Messages.tsx    # 情话时间线
│   │   ├── Surprise.tsx    # 惊喜区块
│   │   ├── Future.tsx      # 未来愿望
│   │   └── Footer.tsx      # 页脚
│   ├── data/
│   │   ├── photos.ts       # 照片数据
│   │   └── messages.ts     # 情话数据
│   └── hooks/
│       └── useConfetti.ts  # Confetti Hook
├── public/
│   ├── images/photos/      # 照片文件夹
│   └── audio/              # 背景音乐
├── next.config.ts          # Next.js 配置
└── package.json
```

## 自定义内容

### 1. 替换照片

1. 将照片放入 `public/images/photos/` 文件夹
2. 修改 `src/data/photos.ts` 中的数据：

```typescript
{
  id: 1,
  date: "2024.03.15",
  caption: "我们的第一次约会",
  src: "/images/photos/photo-01.jpg",  // 改为本地路径
}
```

### 2. 修改情话

编辑 `src/data/messages.ts` 文件中的 `messages` 数组。

### 3. 修改惊喜内容

编辑 `src/data/messages.ts` 文件中的 `surpriseContent` 对象。

### 4. 修改未来愿望

编辑 `src/data/messages.ts` 文件中的 `futureWishes` 数组。

### 5. 添加背景音乐

1. 下载免费浪漫钢琴曲（推荐：[Pixabay Music](https://pixabay.com/music/search/romantic%20piano/)）
2. 重命名为 `background-music.mp3`
3. 放入 `public/audio/` 文件夹

## 部署到 GitHub Pages

### 方法一：手动部署

1. 运行 `npm run build`
2. 将 `out/` 文件夹内容推送到 `gh-pages` 分支

### 方法二：GitHub Actions（推荐）

创建 `.github/workflows/deploy.yml`：

```yaml
name: Deploy to GitHub Pages

on:
  push:
    branches: [main]

jobs:
  build-and-deploy:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4

      - name: Setup Node.js
        uses: actions/setup-node@v4
        with:
          node-version: '20'
          cache: 'npm'

      - name: Install dependencies
        run: npm ci

      - name: Build
        run: npm run build

      - name: Deploy
        uses: peaceiris/actions-gh-pages@v4
        with:
          github_token: ${{ secrets.GITHUB_TOKEN }}
          publish_dir: ./out
```

### 注意事项

如果部署到子目录（如 `username.github.io/birthday-nextjs`），需要修改 `next.config.ts`：

```typescript
const nextConfig = {
  output: "export",
  basePath: "/birthday-nextjs",
  assetPrefix: "/birthday-nextjs/",
  // ...
};
```

## 浏览器兼容性

- Chrome 90+
- Firefox 90+
- Safari 14+
- Edge 90+

## 鸣谢

- 字体：[Google Fonts](https://fonts.google.com/)
- 动画：[AOS Library](https://michalsnik.github.io/aos/)
- 彩纸效果：[Canvas Confetti](https://www.kirilv.com/canvas-confetti/)
- 占位图：[Lorem Picsum](https://picsum.photos/)

---

Made with ❤️ by Joseph | February 2026

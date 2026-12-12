# Cards

面向手机和桌面浏览器的卡片学习网站。首个示例词库包含 10 个旅行英语单词。使用 React、TypeScript 和 Vite，无需启动后端服务。

## 本地开发

推荐 Node.js 24（见 `.nvmrc`）和 pnpm 10.32.1（见 `package.json`）。

```sh
pnpm install --frozen-lockfile
pnpm dev
```

打开终端显示的本地地址，默认是 [http://localhost:5173](http://localhost:5173)。如需用手机调试，在可信的局域网内运行 `pnpm dev --host`，然后用同一网络下的手机访问终端显示的 Network 地址。

## 学习流程

- 初始显示单词、音标和例句，点击喇叭可调用浏览器的英语朗读功能。可用性取决于浏览器和系统语音包。
- 按空格或点「查看释义」显示词义及例句翻译。设置中可以隐藏正面例句。
- 按 ← 或点「再学一次」将单词放到复习队尾。按 → 或点「记住了」将其从本轮移除。学完新词后依次复习，全部记住后可以重新开始。
- 星标、学习进度、累计学习日期及设置保存在当前站点的 `localStorage`。更换设备、浏览器或站点地址后不会同步。清除站点数据会删除记录。

## 目录与约定

| 路径                       | 职责                                         |
| -------------------------- | -------------------------------------------- |
| `src/main.tsx`             | 挂载 React 应用、加载字体与样式              |
| `src/app/`                 | 页面组装、导航、设置与响应式布局             |
| `src/features/study/`      | 卡片交互、学习队列、进度存储及单元测试       |
| `src/features/vocabulary/` | 词条类型、示例数据、词库列表、朗读和收藏控件 |
| `src/assets/`              | 参与构建的插图                               |
| `public/`                  | 直接提供的站点图标                           |

学习队列由 `session.ts` 的纯函数处理，浏览器读写集中在 `storage.ts`。单元测试与所属功能放在一起。添加词条时，在 `words.ts` 中按 `Word` 类型补充数据。当前以英文单词作为标识，要求词条唯一，并在例句中使用一次原形。

`tsconfig.base.json` 启用严格检查、数组越界检查和精确可选属性。浏览器源码与 Node 工具配置各自指定运行环境，避免混用全局类型。TypeScript 暂用 6.0 系列以匹配当前 typescript-eslint 的支持范围。

## 常用命令

| 命令                            | 用途                                                   |
| ------------------------------- | ------------------------------------------------------ |
| `pnpm check`                    | 依次运行格式检查、ESLint、单元测试、类型检查和生产构建 |
| `pnpm typecheck`                | 仅检查 TypeScript 类型                                 |
| `pnpm lint`                     | 运行带类型信息的 ESLint 规则                           |
| `pnpm format`                   | 用 Prettier 格式化源码                                 |
| `pnpm test` / `pnpm test:watch` | 一次运行或监听 Vitest 测试                             |
| `pnpm build` / `pnpm preview`   | 构建到 `dist/` 或本地预览构建产物                      |

GitHub Actions 配置位于 `.github/workflows/check.yml`。向 main 推送代码或发起拉取请求时运行 `pnpm check`。

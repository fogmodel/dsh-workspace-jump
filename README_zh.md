# dsh-workspace-jump

[English](./README.md) | 中文


DeepSeek Harness (DSH) Web 插件：点击侧边栏底部按钮，弹出输入框，输入目录路径后新建/切换到该工作区。

## 功能

- 在 DSH Web UI 左侧边栏底部增加“工作区”按钮
- 支持中英文界面（跟随 DSH locale 自动切换）
- 弹出输入框，输入已存在的目录绝对路径
- 调用 DSH 工作区 API：
  - `ctx.workspaces.create({ path })` 注册目录为工作区
  - `ctx.workspaces.startSession(workspaceId)` 切换到该工作区

## 安装

从 npm 安装：

```bash
dsh plugin --profile web add dsh-workspace-jump
```

从 GitHub 安装：

```bash
dsh plugin --profile web add github:fogmodel/dsh-workspace-jump
```

本地开发安装：

```bash
dsh plugin --profile web add /path/to/dsh-workspace-jump
```

安装后重启 DSH，或硬刷新浏览器（Ctrl/Cmd + Shift + R）。

## 使用

1. 打开 DSH Web UI
2. 左侧边栏底部点击“工作区”按钮
3. 输入目录绝对路径，例如：
   - Linux/WSL：`/home/user/project`
   - Windows：`D:\project`
4. 点击“确定”
5. 如果目录存在，DSH 会创建/复用对应工作区并切换过去

## 注意

- 输入的路径必须已存在且是目录
- 如果路径不存在，DSH 会返回错误
- 本插件为 Web profile 插件，不适用于 TUI profile

## License

MIT

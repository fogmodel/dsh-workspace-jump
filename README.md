# dsh-workspace-jump

[中文](./README_zh.md) | English

A DeepSeek Harness (DSH) web plugin that adds a **Workspace** button to the sidebar footer. Click it, enter an existing directory path, and DSH will create/switch to that workspace.

Requires DSH **0.2.2-rc.5** or newer (0.2.x line). Version 0.2.x of this plugin is not compatible with DSH 0.1.x; use 0.1.1 for those releases.

## Features

- Adds a "Workspace" button to the bottom of the DSH Web UI sidebar
- Supports both Chinese and English UI (follows the DSH locale automatically)
- Opens an input dialog for an absolute path to an existing directory
- Uses the DSH workspace API:
  - `ctx.workspaces.create({ path })` registers the directory as a workspace
  - `ctx.uiWorkspace.startSession(workspaceId)` switches to that workspace

## Install

From npm:

```bash
dsh plugin --profile web add dsh-workspace-jump
```

From GitHub:

```bash
dsh plugin --profile web add github:fogmodel/dsh-workspace-jump
```

For local development:

```bash
dsh plugin --profile web add /path/to/dsh-workspace-jump
```

After installation, restart DSH, then refresh the browser.

## Usage

1. Open the DSH Web UI
2. Click the "Workspace" button at the bottom of the left sidebar
3. Enter an absolute directory path, for example:
   - Linux/WSL: `/home/user/project`
   - Windows: `D:\project`
4. Click "Create"
5. If the directory exists, DSH will create/reuse the workspace and switch to it

## Notes

- The path must already exist and be a directory
- If the path does not exist, DSH will return an error
- This plugin is for the DSH web profile, not the TUI profile

## Development

`lib/client.js` is the browser module (`window.__ModuleLoader__` factory, id = package name); `lib/index.js` is the empty Host half. The bundle patch inserts one row named after the package.

```bash
dsh plugin --profile web add /path/to/dsh-workspace-jump   # install the working tree
dsh plugin --profile web remove dsh-workspace-jump          # uninstall
```

## Publish (maintainers)

```bash
npm pack --dry-run                    # inspect the published file list
npm version patch|minor               # bump version + git tag
npm publish                           # needs npm login and access: public
git push --follow-tags
```

## License

MIT

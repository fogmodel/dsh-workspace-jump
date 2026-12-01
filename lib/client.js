window.__ModuleLoader__.load({
  id: "dsh-workspace-jump",
  factory: (require) => {
    var module = { exports: {} };
    var exports = module.exports;
    Object.defineProperty(exports, Symbol.toStringTag, { value: "Module" });

    const React = require("react");
    const { Button, Input, Modal, IconProjectAddOutlineRegular } = require("@deepseek-ai/dsh-client-ui-primitives");

    const NS = "workspace-jump";

    const zh = {
      "button.label": "工作区",
      "button.title": "新建/切换到工作区",
      "modal.title": "新建/切换到工作区",
      "modal.close": "关闭",
      "modal.cancel": "取消",
      "modal.confirm": "确定",
      "modal.busy": "创建中…",
      "modal.description": "输入一个已存在的目录绝对路径，确定后会新建/切换到该工作区：",
      "modal.placeholder": "例如 /home/me/project 或 D:\\projects\\demo"
    };

    const en = {
      "button.label": "Workspace",
      "button.title": "Create or switch workspace",
      "modal.title": "Create or switch workspace",
      "modal.close": "Close",
      "modal.cancel": "Cancel",
      "modal.confirm": "Create",
      "modal.busy": "Creating…",
      "modal.description": "Enter an absolute path to an existing directory. It will be registered and opened as the workspace:",
      "modal.placeholder": "e.g. /home/me/project or D:\\projects\\demo"
    };

    const inject = ["slots", "workspaces", "uiWorkspace", "locale"];

    /**
     * The slot renders a component, not a closure over `apply`, so bind the
     * plugin context into the component explicitly.
     */
    function createWorkspaceJumpButton(ctx) {
      function WorkspaceJumpButton(props) {
        const wide = props !== undefined && props.wide === true;
        const t = ctx.locale.bind(NS);
        const [open, setOpen] = React.useState(false);
        const [path, setPath] = React.useState("");
        const [busy, setBusy] = React.useState(false);
        const [error, setError] = React.useState("");
        const [, forceRender] = React.useReducer((x) => x + 1, 0);

        React.useEffect(() => ctx.locale.subscribe(forceRender), []);

        const close = () => {
          if (busy) return;
          setOpen(false);
          setError("");
        };

        const submit = async () => {
          const value = path.trim();
          if (!value || busy) return;
          setBusy(true);
          setError("");
          try {
            const workspace = await ctx.workspaces.create({ path: value });
            ctx.uiWorkspace.startSession(workspace.workspaceId);
            setOpen(false);
            setPath("");
          } catch (err) {
            setError(err instanceof Error ? err.message : String(err));
          } finally {
            setBusy(false);
          }
        };

        return React.createElement(
          React.Fragment,
          null,
          React.createElement(
            Button,
            {
              variant: "ghost",
              size: "sm",
              icon: React.createElement(IconProjectAddOutlineRegular, { size: 16 }),
              title: t("button.title"),
              "aria-label": t("button.label"),
              onClick: () => {
                setError("");
                setOpen(true);
              }
            },
            wide ? t("button.label") : null
          ),
          React.createElement(
            Modal,
            {
              open,
              onClose: close,
              title: t("modal.title"),
              closeLabel: t("modal.close"),
              footer: React.createElement(
                React.Fragment,
                null,
                React.createElement(Button, { variant: "outline", onClick: close }, t("modal.cancel")),
                React.createElement(
                  Button,
                  { variant: "primary", disabled: busy, onClick: submit },
                  busy ? t("modal.busy") : t("modal.confirm")
                )
              )
            },
            React.createElement(
              "div",
              { style: { display: "grid", gap: "8px" } },
              React.createElement("p", { style: { margin: 0 } }, t("modal.description")),
              React.createElement(Input, {
                autoFocus: true,
                placeholder: t("modal.placeholder"),
                value: path,
                onChange: (event) => setPath(event.target.value),
                onKeyDown: (event) => {
                  if (event.key === "Enter") submit();
                }
              }),
              error
                ? React.createElement("p", { style: { color: "var(--dsw-alias-state-error-primary)", margin: 0 } }, error)
                : null
            )
          )
        );
      }

      return WorkspaceJumpButton;
    }

    function apply(ctx) {
      const WorkspaceJumpButton = createWorkspaceJumpButton(ctx);
      ctx.effect(() => ctx.locale.register(NS, { zh, en }), "workspace-jump: dictionaries");
      ctx.effect(
        () =>
          ctx.slots.inject("sidebar.footer.action", () =>
            ctx.slots.register(
              {
                name: "sidebar.footer.action",
                id: "workspace-jump",
                order: 100,
                locale: NS
              },
              WorkspaceJumpButton
            )
          ),
        "workspace-jump: sidebar footer action"
      );
    }

    exports.apply = apply;
    exports.inject = inject;
    return module.exports;
  }
});

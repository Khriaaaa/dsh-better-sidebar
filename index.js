/**
 * DSH Better 侧边栏插件入口
 * DeepSeek Harness Sidebar Extension Framework
 */

module.exports = {
  name: 'dsh-better-sidebar',
  version: '1.0.0',
  activate(context) {
    console.log('[DSH Better Sidebar] 插件已成功加载并激活');
    
    // 注册侧边栏基础扩展视图
    if (context && context.sidebar) {
      context.sidebar.registerView('better-sidebar-main', {
        title: '侧边栏中心',
        icon: 'layout-sidebar',
        render: () => {
          return {
            type: 'webview',
            html: '<div style="padding:16px;font-family:sans-serif;"><h3>DSH Better 侧边栏</h3><p>侧边栏底座已就绪，支持文件渲染、代码终端与快捷对话。</p></div>'
          };
        }
      });
    }
  },
  deactivate() {
    console.log('[DSH Better Sidebar] 插件已卸载');
  }
};

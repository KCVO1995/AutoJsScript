# CLAUDE.md - AutoJs6 脚本库开发指南

本文件为 AI 助手提供项目背景和开发规范。

## 项目概述

这是一个基于 [AutoJs6](https://github.com/SuperMonster003/AutoJs6) 的自动化脚本库，用于实现手机操作自动化流程。

### AutoJs6 简介

AutoJs6 是一个 Android 平台的 JavaScript 自动化工具，支持：
- 无障碍服务（Accessibility Service）
- 控件操作（UI Automation）
- 图像识别（Image Recognition）
- OCR 文字识别
- 悬浮窗（Floaty）
- 定时任务

## 项目结构

```
AutoJsScript/
├── CLAUDE.md           # AI 助手开发指南
├── README.md           # 项目说明文档
├── .gitignore          # Git 忽略配置
├── project.json        # AutoJs6 项目配置
├── src/
│   ├── main.js         # 主入口脚本
│   ├── modules/        # 功能模块
│   │   └── example.js  # 示例模块
│   ├── scripts/        # 自动化脚本
│   │   └── README.md   # 脚本说明
│   └── utils/          # 工具函数
│       ├── ui.js       # UI 操作工具
│       ├── device.js   # 设备操作工具
│       └── logger.js   # 日志工具
├── config/
│   └── settings.js     # 配置文件
└── docs/
    └── api.md          # API 文档
```

## 开发规范

### 代码风格

1. **使用 ES6+ 语法**（AutoJs6 支持）
2. **模块化开发**：使用 `module.exports` 和 `require()` 组织代码
3. **命名规范**：
   - 文件名：小写字母，使用连字符分隔（如 `auto-click.js`）
   - 函数名：驼峰命名（如 `clickButton`）
   - 常量：大写字母，下划线分隔（如 `MAX_RETRY_COUNT`）

### AutoJs6 常用 API

```javascript
// 控件操作
click(x, y)                    // 点击坐标
text("文本").click()           // 点击包含文本的控件
id("控件id").click()           // 通过 ID 点击
desc("描述").findOne()         // 查找控件

// 等待
sleep(1000)                    // 等待毫秒
waitForActivity("Activity")   // 等待 Activity
text("文本").waitFor()         // 等待控件出现

// 手势
swipe(x1, y1, x2, y2, duration)  // 滑动
gesture(duration, [x1,y1], [x2,y2], ...)  // 手势

// 应用操作
launch("包名")                 // 启动应用
app.launchApp("应用名")        // 通过应用名启动

// 图像
images.captureScreen()         // 截图
images.findImage(img, template)  // 找图

// 设备信息
device.width                   // 屏幕宽度
device.height                  // 屏幕高度
device.brand                   // 设备品牌
```

### 错误处理

```javascript
try {
    // 操作代码
} catch (e) {
    console.error("操作失败: " + e.message);
    // 错误恢复逻辑
}
```

### 日志规范

```javascript
const logger = require('./utils/logger.js');

logger.info("信息日志");
logger.warn("警告日志");
logger.error("错误日志");
logger.debug("调试日志");
```

## 编写脚本注意事项

1. **权限检查**：脚本开始前检查无障碍服务和悬浮窗权限
2. **屏幕适配**：使用相对坐标或控件选择器，避免硬编码坐标
3. **异常处理**：添加超时和重试机制
4. **资源释放**：脚本结束时释放图像等资源
5. **用户交互**：重要操作前提供确认对话框

## 测试

1. 在 AutoJs6 应用中导入项目
2. 通过悬浮窗或定时任务运行脚本
3. 使用 `console.show()` 显示控制台查看日志

## 常见问题

### 无障碍服务未开启
```javascript
if (!auto.service) {
    toast("请开启无障碍服务");
    auto.waitFor();
}
```

### 悬浮窗权限
```javascript
if (!floaty.checkPermission()) {
    floaty.requestPermission();
}
```

## 参考资源

- [AutoJs6 GitHub](https://github.com/SuperMonster003/AutoJs6)
- [AutoJs6 文档](https://docs.autojs6.com)
- [AutoJs Pro 文档](https://pro.autojs.org/docs)（部分 API 兼容）

# API 文档

## 工具模块

### logger.js - 日志工具

| 方法 | 说明 | 参数 |
|------|------|------|
| `info(message)` | 输出信息日志 | message: 日志内容 |
| `warn(message)` | 输出警告日志 | message: 日志内容 |
| `error(message)` | 输出错误日志 | message: 日志内容 |
| `debug(message)` | 输出调试日志 | message: 日志内容 |
| `showConsole()` | 显示控制台窗口 | - |
| `hideConsole()` | 隐藏控制台窗口 | - |

### device.js - 设备工具

| 方法 | 说明 | 返回值 |
|------|------|--------|
| `getDeviceInfo()` | 获取设备信息 | object |
| `checkPermissions()` | 检查权限状态 | string |
| `requestAccessibility()` | 请求无障碍权限 | - |
| `requestFloatyPermission()` | 请求悬浮窗权限 | - |
| `keepScreenOn()` | 保持屏幕常亮 | - |
| `cancelKeepingAwake()` | 取消屏幕常亮 | - |
| `vibrate(duration)` | 震动反馈 | - |

### ui.js - UI 操作工具

| 方法 | 说明 | 参数 | 返回值 |
|------|------|------|--------|
| `clickText(text, timeout)` | 点击文本控件 | text, timeout | boolean |
| `clickId(id, timeout)` | 点击ID控件 | id, timeout | boolean |
| `clickDesc(desc, timeout)` | 点击描述控件 | desc, timeout | boolean |
| `clickWithRetry(fn, count, interval)` | 带重试点击 | clickFn, retryCount, interval | boolean |
| `waitFor(selector, value, timeout)` | 等待控件出现 | selector, value, timeout | boolean |
| `swipeScreen(direction, duration)` | 滑动屏幕 | direction, duration | - |
| `goBack()` | 返回上一页 | - | - |
| `goHome()` | 返回主页 | - | - |

## 配置项

参见 `config/settings.js` 获取完整配置说明。

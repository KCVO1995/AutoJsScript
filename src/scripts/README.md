# 脚本目录

此目录存放自动化脚本文件。

## 脚本编写模板

```javascript
/**
 * 脚本名称
 * 脚本说明
 */

const logger = require('../utils/logger.js');
const device = require('../utils/device.js');
const ui = require('../utils/ui.js');

// 显示控制台（调试用）
// console.show();

logger.info("=== 脚本启动 ===");

// 1. 权限检查
device.requestAccessibility();

// 2. 主要逻辑
try {
    // 你的代码
} catch (e) {
    logger.error("执行出错: " + e.message);
}

logger.info("=== 脚本结束 ===");
```

## 已有脚本

- `example.js` - 示例脚本，演示基本结构

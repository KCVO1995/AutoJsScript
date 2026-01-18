/**
 * 示例脚本
 * 演示基本的脚本编写结构
 */

const logger = require('../utils/logger.js');
const device = require('../utils/device.js');
const ExampleModule = require('../modules/example.js');

// 显示控制台便于调试
console.show();

logger.info("=== 示例脚本启动 ===");

// 1. 检查权限
logger.info("检查权限...");
device.requestAccessibility();

// 2. 获取设备信息
const deviceInfo = device.getDeviceInfo();
logger.info("设备: " + deviceInfo.brand + " " + deviceInfo.model);
logger.info("分辨率: " + deviceInfo.width + "x" + deviceInfo.height);

// 3. 运行模块
try {
    const example = new ExampleModule();

    if (example.init()) {
        example.run();
    }

    example.cleanup();

} catch (e) {
    logger.error("脚本执行出错: " + e.message);
}

logger.info("=== 示例脚本结束 ===");

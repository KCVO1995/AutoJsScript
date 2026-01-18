/**
 * 计算器自动化脚本
 * 自动执行 1 + 3 = 的计算操作
 */

const logger = require('../utils/logger.js');
const device = require('../utils/device.js');
const ui = require('../utils/ui.js');

// 应用包名
const CALCULATOR_PACKAGE = "com.miui.calculator";

// 显示控制台便于调试
console.show();

logger.info("=== 计算器脚本启动 ===");

// 1. 检查权限
logger.info("检查无障碍服务权限...");
device.requestAccessibility();

try {
    // 2. 打开计算器应用
    logger.info("打开计算器应用...");
    launch(CALCULATOR_PACKAGE);
    sleep(2000);  // 等待应用启动

    // 3. 执行计算操作 1 + 3 =
    logger.info("执行计算: 1 + 3 =");

    // 点击按钮 1
    if (!ui.clickText("1", 5000)) {
        throw new Error("未找到按钮 1");
    }
    sleep(500);

    // 点击按钮 +
    if (!ui.clickText("+", 5000)) {
        throw new Error("未找到按钮 +");
    }
    sleep(500);

    // 点击按钮 3
    if (!ui.clickText("3", 5000)) {
        throw new Error("未找到按钮 3");
    }
    sleep(500);

    // 点击按钮 =
    if (!ui.clickText("=", 5000)) {
        throw new Error("未找到按钮 =");
    }

    logger.info("计算完成!");

    // 4. 等待 3 秒查看结果
    logger.info("等待 3 秒...");
    sleep(3000);

    // 5. 关闭计算器应用
    logger.info("关闭计算器应用...");

    // 返回主页并结束应用进程
    ui.goHome();
    sleep(500);

    // 使用 shell 命令强制停止应用
    shell("am force-stop " + CALCULATOR_PACKAGE, true);

    logger.info("脚本执行成功!");

} catch (e) {
    logger.error("脚本执行出错: " + e.message);
}

logger.info("=== 计算器脚本结束 ===");

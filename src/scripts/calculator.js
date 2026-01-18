/**
 * 计算器自动化脚本
 * 自动执行 1 + 3 = 的计算操作
 */

"auto";  // 自动开启无障碍服务

// 应用包名
const CALCULATOR_PACKAGE = "com.miui.calculator";

// 显示控制台便于调试
console.show();

console.log("=== 计算器脚本启动 ===");

try {
    // 1. 打开计算器应用
    console.log("打开计算器应用...");
    launch(CALCULATOR_PACKAGE);
    sleep(2000);  // 等待应用启动

    // 2. 执行计算操作 1 + 3 =
    console.log("执行计算: 1 + 3 =");

    // 点击按钮 1
    if (!text("1").findOne(5000)) {
        throw new Error("未找到按钮 1");
    }
    text("1").findOne().click();
    console.log("点击: 1");
    sleep(500);

    // 点击按钮 + (使用坐标定位)
    click(897, 1996);
    console.log("点击: + (坐标 897, 1996)");
    sleep(500);

    // 点击按钮 3
    if (!text("3").findOne(5000)) {
        throw new Error("未找到按钮 3");
    }
    text("3").findOne().click();
    console.log("点击: 3");
    sleep(500);

    // 点击按钮 = (使用坐标定位)
    click(897, 2194);
    console.log("点击: = (坐标 897, 2194)");

    console.log("计算完成!");

    // 3. 等待 3 秒查看结果
    console.log("等待 3 秒...");
    sleep(3000);

    // 4. 关闭计算器应用
    console.log("关闭计算器应用...");
    home();
    sleep(500);
    shell("am force-stop " + CALCULATOR_PACKAGE, true);

    console.log("脚本执行成功!");

} catch (e) {
    console.error("脚本执行出错: " + e.message);
}

console.log("=== 计算器脚本结束 ===");

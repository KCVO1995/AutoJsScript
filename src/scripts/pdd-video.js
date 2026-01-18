/**
 * 拼多多刷视频脚本
 * 自动打开多多视频并刷视频
 */

"auto";  // 自动开启无障碍服务

// 应用包名
const PDD_PACKAGE = "com.xunmeng.pinduoduo";

// 配置
const VIDEO_SWIPE_COUNT = 30;  // 刷视频次数
const VIDEO_WATCH_TIME = 2000; // 每个视频观看时间（毫秒）

// 显示控制台便于调试
console.show();

console.log("=== 拼多多刷视频脚本启动 ===");

try {
    // 1. 打开应用
    console.log("打开拼多多应用...");
    launch(PDD_PACKAGE);
    sleep(2000);

    // 3. 点击多多视频入口
    console.log("点击坐标 [323, 2265]...");
    click(323, 2265);
    console.log("已点击");
    sleep(2000);

    // 4. 开始刷视频
    console.log("开始刷视频，共 " + VIDEO_SWIPE_COUNT + " 次");

    const sw = device.width;
    const sh = device.height;
    const cx = sw / 2;

    for (let i = 1; i <= VIDEO_SWIPE_COUNT; i++) {
        console.log("刷视频 " + i + "/" + VIDEO_SWIPE_COUNT);

        // 从屏幕中心向上滑动
        swipe(cx, sh * 0.7, cx, sh * 0.3, 300);

        // 等待观看视频
        sleep(VIDEO_WATCH_TIME);
    }

    console.log("刷视频完成!");
    console.log("脚本执行成功!");

} catch (e) {
    console.error("脚本执行出错: " + e.message);
}

console.log("=== 拼多多刷视频脚本结束 ===");

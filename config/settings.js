/**
 * 全局配置文件
 * 可根据需要修改配置项
 */

module.exports = {
    // 应用配置
    app: {
        name: "AutoJsScripte",
        version: "1.0.0",
        debug: true
    },

    // 超时配置（毫秒）
    timeout: {
        default: 10000,     // 默认超时
        short: 3000,        // 短超时
        long: 30000,        // 长超时
        findControl: 5000   // 查找控件超时
    },

    // 重试配置
    retry: {
        count: 3,           // 重试次数
        interval: 1000      // 重试间隔（毫秒）
    },

    // 操作间隔（毫秒）
    interval: {
        click: 500,         // 点击后等待
        swipe: 800,         // 滑动后等待
        page: 1500          // 页面切换等待
    },

    // 日志配置
    log: {
        showConsole: false, // 是否显示控制台
        level: "info"       // 日志级别: debug, info, warn, error
    }
};

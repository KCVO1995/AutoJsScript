/**
 * 日志工具模块
 * 提供统一的日志输出接口
 */

const TAG = "[AutoJsScripte]";

/**
 * 获取当前时间戳
 */
function getTimestamp() {
    const now = new Date();
    return now.toLocaleTimeString();
}

/**
 * 格式化日志消息
 */
function formatMessage(level, message) {
    return `${getTimestamp()} ${TAG} [${level}] ${message}`;
}

module.exports = {
    /**
     * 输出信息日志
     * @param {string} message - 日志消息
     */
    info: function(message) {
        console.log(formatMessage("INFO", message));
    },

    /**
     * 输出警告日志
     * @param {string} message - 日志消息
     */
    warn: function(message) {
        console.warn(formatMessage("WARN", message));
    },

    /**
     * 输出错误日志
     * @param {string} message - 日志消息
     */
    error: function(message) {
        console.error(formatMessage("ERROR", message));
    },

    /**
     * 输出调试日志
     * @param {string} message - 日志消息
     */
    debug: function(message) {
        console.verbose(formatMessage("DEBUG", message));
    },

    /**
     * 显示控制台窗口
     */
    showConsole: function() {
        console.show();
    },

    /**
     * 隐藏控制台窗口
     */
    hideConsole: function() {
        console.hide();
    }
};

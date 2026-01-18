/**
 * UI 操作工具模块
 * 提供控件查找、点击等常用操作
 */

const logger = require('./logger.js');

// 默认配置
const DEFAULT_TIMEOUT = 10000;  // 默认超时时间 10 秒
const DEFAULT_RETRY = 3;        // 默认重试次数

module.exports = {
    /**
     * 等待并点击文本控件
     * @param {string} textContent - 要点击的文本
     * @param {number} timeout - 超时时间（毫秒）
     * @returns {boolean} 是否成功
     */
    clickText: function(textContent, timeout) {
        timeout = timeout || DEFAULT_TIMEOUT;
        const target = text(textContent).findOne(timeout);
        if (target) {
            target.click();
            logger.info("点击文本: " + textContent);
            return true;
        }
        logger.warn("未找到文本: " + textContent);
        return false;
    },

    /**
     * 等待并点击 ID 控件
     * @param {string} idName - 控件 ID
     * @param {number} timeout - 超时时间（毫秒）
     * @returns {boolean} 是否成功
     */
    clickId: function(idName, timeout) {
        timeout = timeout || DEFAULT_TIMEOUT;
        const target = id(idName).findOne(timeout);
        if (target) {
            target.click();
            logger.info("点击ID: " + idName);
            return true;
        }
        logger.warn("未找到ID: " + idName);
        return false;
    },

    /**
     * 等待并点击描述控件
     * @param {string} descContent - 控件描述
     * @param {number} timeout - 超时时间（毫秒）
     * @returns {boolean} 是否成功
     */
    clickDesc: function(descContent, timeout) {
        timeout = timeout || DEFAULT_TIMEOUT;
        const target = desc(descContent).findOne(timeout);
        if (target) {
            target.click();
            logger.info("点击描述: " + descContent);
            return true;
        }
        logger.warn("未找到描述: " + descContent);
        return false;
    },

    /**
     * 带重试的点击操作
     * @param {function} clickFn - 点击函数
     * @param {number} retryCount - 重试次数
     * @param {number} interval - 重试间隔（毫秒）
     * @returns {boolean} 是否成功
     */
    clickWithRetry: function(clickFn, retryCount, interval) {
        retryCount = retryCount || DEFAULT_RETRY;
        interval = interval || 1000;

        for (let i = 0; i < retryCount; i++) {
            if (clickFn()) {
                return true;
            }
            logger.debug("重试 " + (i + 1) + "/" + retryCount);
            sleep(interval);
        }
        return false;
    },

    /**
     * 等待控件出现
     * @param {string} selector - 选择器类型 (text/id/desc)
     * @param {string} value - 选择器值
     * @param {number} timeout - 超时时间（毫秒）
     * @returns {boolean} 是否找到
     */
    waitFor: function(selector, value, timeout) {
        timeout = timeout || DEFAULT_TIMEOUT;
        let target;

        switch (selector) {
            case 'text':
                target = text(value).findOne(timeout);
                break;
            case 'id':
                target = id(value).findOne(timeout);
                break;
            case 'desc':
                target = desc(value).findOne(timeout);
                break;
            default:
                logger.error("未知选择器类型: " + selector);
                return false;
        }

        return target !== null;
    },

    /**
     * 滑动屏幕
     * @param {string} direction - 方向 (up/down/left/right)
     * @param {number} duration - 滑动时长（毫秒）
     */
    swipeScreen: function(direction, duration) {
        duration = duration || 500;
        const w = device.width;
        const h = device.height;
        const cx = w / 2;
        const cy = h / 2;

        switch (direction) {
            case 'up':
                swipe(cx, h * 0.7, cx, h * 0.3, duration);
                break;
            case 'down':
                swipe(cx, h * 0.3, cx, h * 0.7, duration);
                break;
            case 'left':
                swipe(w * 0.8, cy, w * 0.2, cy, duration);
                break;
            case 'right':
                swipe(w * 0.2, cy, w * 0.8, cy, duration);
                break;
            default:
                logger.error("未知滑动方向: " + direction);
        }
        logger.debug("滑动: " + direction);
    },

    /**
     * 返回上一页
     */
    goBack: function() {
        back();
        logger.debug("返回上一页");
    },

    /**
     * 返回主页
     */
    goHome: function() {
        home();
        logger.debug("返回主页");
    }
};

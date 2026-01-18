/**
 * 设备操作工具模块
 * 提供设备信息和权限检查功能
 */

const logger = require('./logger.js');

module.exports = {
    /**
     * 获取设备信息
     * @returns {object} 设备信息对象
     */
    getDeviceInfo: function() {
        return {
            brand: device.brand,
            model: device.model,
            width: device.width,
            height: device.height,
            sdkVersion: device.sdkInt,
            release: device.release,
            serial: device.serial
        };
    },

    /**
     * 检查必要权限
     * @returns {string} 权限状态描述
     */
    checkPermissions: function() {
        const results = [];

        // 检查无障碍服务
        if (auto.service) {
            results.push("✓ 无障碍服务已开启");
        } else {
            results.push("✗ 无障碍服务未开启");
        }

        // 检查悬浮窗权限
        if (floaty.checkPermission()) {
            results.push("✓ 悬浮窗权限已授予");
        } else {
            results.push("✗ 悬浮窗权限未授予");
        }

        return results.join("\n");
    },

    /**
     * 请求无障碍服务权限
     */
    requestAccessibility: function() {
        if (!auto.service) {
            toast("请开启无障碍服务");
            auto.waitFor();
            logger.info("无障碍服务已开启");
        }
    },

    /**
     * 请求悬浮窗权限
     */
    requestFloatyPermission: function() {
        if (!floaty.checkPermission()) {
            floaty.requestPermission();
            logger.info("已请求悬浮窗权限");
        }
    },

    /**
     * 保持屏幕常亮
     */
    keepScreenOn: function() {
        device.keepScreenOn();
        logger.info("屏幕保持常亮");
    },

    /**
     * 取消屏幕常亮
     */
    cancelKeepingAwake: function() {
        device.cancelKeepingAwake();
        logger.info("已取消屏幕常亮");
    },

    /**
     * 震动反馈
     * @param {number} duration - 震动时长（毫秒）
     */
    vibrate: function(duration) {
        device.vibrate(duration || 100);
    }
};

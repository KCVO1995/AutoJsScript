"ui";

/**
 * AutoJsScripte 主入口
 * 提供脚本选择和运行界面
 */

const logger = require('./utils/logger.js');
const { checkPermissions } = require('./utils/device.js');

// UI 布局
ui.layout(
    <vertical padding="16">
        <text text="AutoJs6 脚本库" textSize="24sp" textColor="#333333" gravity="center" marginBottom="16"/>

        <card cardCornerRadius="8dp" cardElevation="4dp" marginBottom="16">
            <vertical padding="16">
                <text text="状态检查" textSize="16sp" textColor="#666666" marginBottom="8"/>
                <text id="status" text="检查中..." textSize="14sp"/>
            </vertical>
        </card>

        <text text="可用脚本" textSize="18sp" textColor="#333333" marginBottom="8"/>

        <list id="scriptList">
            <horizontal padding="12" bg="?selectableItemBackground">
                <text id="name" textSize="16sp" layout_weight="1"/>
                <text id="desc" textSize="12sp" textColor="#999999"/>
            </horizontal>
        </list>

        <button id="runBtn" text="运行选中脚本" style="Widget.AppCompat.Button.Colored" marginTop="16"/>
    </vertical>
);

// 脚本列表
const scripts = [
    { name: "示例脚本", desc: "演示基本功能", file: "scripts/example.js" },
];

// 初始化列表
ui.scriptList.setDataSource(scripts);

// 检查权限状态
threads.start(function() {
    const status = checkPermissions();
    ui.run(function() {
        ui.status.setText(status);
    });
});

// 运行按钮点击事件
ui.runBtn.on("click", function() {
    const selected = ui.scriptList.getSelectedItem();
    if (selected) {
        toast("启动: " + selected.name);
        engines.execScriptFile(selected.file);
    } else {
        toast("请先选择一个脚本");
    }
});

logger.info("主界面已加载");

// 生产构建（Windows）下隐藏控制台窗口
#![cfg_attr(not(debug_assertions), windows_subsystem = "windows")]

fn main() {
    // 入口仅转发到 lib 中的 run()，便于复用与移动端集成
    ai_pocket_desktop_lib::run();
}

fn main() {
    // 触发 Tauri 构建期代码生成（解析 tauri.conf.json、注入资源等）
    tauri_build::build();
}

//! AI Pocket Desktop backend library.
//!
//! This crate hosts the Tauri command surface for the desktop sender app:
//! it bridges the React frontend to the shared `ai-pocket-core` capture engine
//! and `ai-pocket-transport` networking layer.

use serde::Serialize;

/// 采集状态返回给前端的轻量结构。
#[derive(Debug, Serialize)]
struct CaptureStatus {
    running: bool,
}

/// Returns the application version string.
///
/// The value is sourced from the desktop crate's `Cargo.toml` at compile time.
#[tauri::command]
fn app_version() -> String {
    env!("CARGO_PKG_VERSION").to_string()
}

/// Starts the screen capture / casting pipeline.
///
/// Delegates to the shared `ai-pocket-core` engine (placeholder wiring for now).
#[tauri::command]
async fn start_capture() -> Result<CaptureStatus, String> {
    // 调用 core 占位 API 初始化采集会话；真实实现后续接 H.264 编码 + transport 推流。
    let _engine = ai_pocket_core::version();
    // transport 侧占位：发布期这里建立到中继服务端的连接。
    let _ = ai_pocket_transport::version();
    Ok(CaptureStatus { running: true })
}

/// Stops the screen capture / casting pipeline.
#[tauri::command]
async fn stop_capture() -> Result<CaptureStatus, String> {
    // 占位：释放采集资源、断开 transport 连接。
    Ok(CaptureStatus { running: false })
}

/// Builds and runs the Tauri application.
///
/// This is the shared entry point used by both the desktop binary (`main.rs`)
/// and potential mobile integrations.
pub fn run() {
    tauri::Builder::default()
        .invoke_handler(tauri::generate_handler![
            app_version,
            start_capture,
            stop_capture
        ])
        .run(tauri::generate_context!())
        .expect("error while running AI Pocket desktop application");
}

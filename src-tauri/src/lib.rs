use serde::{Deserialize, Serialize};

#[derive(Debug, Serialize, Deserialize)]
pub struct LoginRequest {
    pub email: String,
    pub passcode: String,
}

#[derive(Debug, Serialize, Deserialize)]
pub struct LoginResponse {
    pub token: String,
    pub candidate_id: String,
    pub name: String,
    pub email: String,
}

#[derive(Debug, Serialize, Deserialize)]
pub struct ScanProgressResponse {
    pub stage: String,
    pub progress: u32,
    pub stages_completed: Vec<String>,
}

#[derive(Debug, Serialize, Deserialize)]
pub struct ScanResultResponse {
    pub passed: bool,
    pub score: u32,
    pub checks_passed: u32,
    pub checks_total: u32,
}

#[derive(Debug, Serialize, Deserialize)]
pub struct InterviewResponse {
    pub session_id: String,
    pub started_at: String,
    pub status: String,
}

#[tauri::command]
fn login(email: String, passcode: String) -> Result<LoginResponse, String> {
    if email.is_empty() || passcode.len() != 4 {
        return Err("Invalid credentials".to_string());
    }

    Ok(LoginResponse {
        token: format!("pulse-{}", uuid_v4()),
        candidate_id: format!("CAND-{}", &uuid_v4()[..6].to_uppercase()),
        name: "Alex Chen".to_string(),
        email,
    })
}

#[tauri::command]
fn start_scan() -> Result<String, String> {
    Ok("Scan initiated".to_string())
}

#[tauri::command]
fn get_scan_status() -> Result<ScanProgressResponse, String> {
    Ok(ScanProgressResponse {
        stage: "initializing".to_string(),
        progress: 0,
        stages_completed: vec![],
    })
}

#[tauri::command]
fn start_interview() -> Result<InterviewResponse, String> {
    Ok(InterviewResponse {
        session_id: format!("SESS-{}", &uuid_v4()[..8].to_uppercase()),
        started_at: chrono_now(),
        status: "active".to_string(),
    })
}

#[tauri::command]
fn close_application() {
    std::process::exit(0);
}

fn uuid_v4() -> String {
    use std::time::{SystemTime, UNIX_EPOCH};
    let nanos = SystemTime::now()
        .duration_since(UNIX_EPOCH)
        .unwrap_or_default()
        .as_nanos();
    format!("{:x}", nanos)
}

fn chrono_now() -> String {
    use std::time::{SystemTime, UNIX_EPOCH};
    let dur = SystemTime::now()
        .duration_since(UNIX_EPOCH)
        .unwrap_or_default();
    let secs = dur.as_secs();
    let millis = dur.subsec_millis();

    let days = secs / 86400;
    let time_secs = secs % 86400;
    let hours = time_secs / 3600;
    let minutes = (time_secs % 3600) / 60;
    let seconds = time_secs % 60;

    format!(
        "{:04}-{:02}-{:02}T{:02}:{:02}:{:02}.{:03}Z",
        1970 + (days / 365) as u32,
        ((days % 365) / 30) + 1,
        (days % 30) + 1,
        hours,
        minutes,
        seconds,
        millis
    )
}

#[cfg_attr(mobile, tauri::mobile_entry_point)]
pub fn run() {
    tauri::Builder::default()
        .plugin(tauri_plugin_opener::init())
        .invoke_handler(tauri::generate_handler![
            login,
            start_scan,
            get_scan_status,
            start_interview,
            close_application,
        ])
        .run(tauri::generate_context!())
        .expect("error while running tauri application");
}

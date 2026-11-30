// No custom native commands or remote-origin IPC permissions.
#[cfg_attr(mobile, tauri::mobile_entry_point)]
pub fn run() { tauri::Builder::default().run(tauri::generate_context!()).expect("failed to run Highway Milepost Mapping"); }

//! Rustgram: a native shell around a fast, ad-free Instagram interface.
//!
//! The window is a Tauri webview pointed at `dist/`, so the same code runs on
//! Linux, Windows and Android. The Rust side is where the account work will
//! live: holding the session, fetching the feed, and keeping the network code
//! out of the UI thread.

#[cfg_attr(mobile, tauri::mobile_entry_point)]
pub fn run() {
    tauri::Builder::default()
        .run(tauri::generate_context!())
        .expect("error while running Rustgram");
}

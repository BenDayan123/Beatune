// Prevents additional console window on Windows in release, DO NOT REMOVE!!
#![cfg_attr(not(debug_assertions), windows_subsystem = "windows")]
#[macro_use]
extern crate lazy_static;
use discord_rich_presence::{activity, DiscordIpc, DiscordIpcClient};
use serde::{Deserialize, Serialize};
use std::error::Error;
use std::sync::Mutex;
use tauri::{Listener, Manager};
use tauri_plugin_autostart::MacosLauncher;

lazy_static! {
    static ref SONG: Mutex<Song> = Mutex::new(Song {
        name: String::new(),
        image: String::new(),
        artist: String::new(),
    });
}

// fn make_tray() -> SystemTray {
//     let menu = SystemTrayMenu::new()
//         .add_item(CustomMenuItem::new("toggle".to_string(), "Hide"))
//         .add_item(CustomMenuItem::new("quit".to_string(), "Quit"));
//     SystemTray::new().with_menu(menu)
// }

#[derive(Serialize, Deserialize)]
pub struct Song {
    name: String,
    image: String,
    artist: String,
}

fn main() {
    tauri::Builder::default()
        .plugin(tauri_plugin_updater::Builder::new().build())
        .plugin(tauri_plugin_shell::init())
        .plugin(tauri_plugin_fs::init())
        .plugin(tauri_plugin_autostart::init(
            MacosLauncher::LaunchAgent,
            Some(vec![]),
        ))
        .setup(|app| {
            let app_handle = app.handle();
            let _window = app_handle.get_webview_window("main").unwrap();
            tauri::async_runtime::spawn(async move {
                discord_rpc_update().expect("");
            });

            app.handle().listen("song-change", move |e| {
                let mut lock = SONG.lock().unwrap();
                let payload = e.payload();
                let song = serde_json::from_str(payload);
                match song {
                    Ok(s) => {
                        *lock = s;
                    }
                    Err(err) => {
                        println!("{}", err);
                    }
                }
                std::mem::drop(lock);
            });
            Ok(())
        })
        .run(tauri::generate_context!())
        .expect("error while running tauri application");
}

fn discord_rpc_update() -> Result<(), Box<dyn Error>> {
    let mut client = DiscordIpcClient::new("1048693413471596554")?;
    loop {
        if client.connect().is_ok() {
            break;
        }
    }
    loop {
        let state = SONG.lock().unwrap();
        let payload = activity::Activity::new()
            .state(&*state.artist)
            .details(&*state.name)
            .assets(
                activity::Assets::new()
                    .large_image(&*state.image)
                    .large_text("Beatune 2.0")
                    .small_image("logo"),
            );
        if client.set_activity(payload).is_err() && client.reconnect().is_ok() {
            continue;
        }
        std::mem::drop(state);
        std::thread::sleep(std::time::Duration::from_secs(2));
    }

    #[allow(unreachable_code)]
    Ok(())
}

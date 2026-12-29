# Rustgram

An ad-free Instagram client for Linux, Windows and Android, built in Rust.

![Rustgram](assets/screenshot.png)

One codebase, one small binary, no Electron: the shell is [Tauri 2](https://tauri.app)
with a Rust core, and the interface is plain HTML and CSS rendered in the
system webview.

## Status

Milestone 1: the interface. The window you see above is real and runs today,
drawn from a small demo feed so the layout could be judged before an account is
connected. Nothing is fetched from Instagram yet.

Working now:

- three-column desktop layout: navigation, feed, suggestions
- stories row, post cards, like button that actually toggles
- native window shell, resizable, ready for Android

Next:

- connect an account and fetch the real feed
- messages, notifications, profile pages
- stories viewer
- an Android build (`cargo tauri android init`)

## How the account will connect

Rustgram will never ask for your password. You sign in on instagram.com in your
own browser, as usual, and give the app the session cookie that Instagram
already issued to you. The app stores it locally, and removing that session
from your Instagram settings ends the app's access immediately.

## Before you build it: the honest part

Instagram has no public API for reading a personal feed. Any third-party client,
this one included, has to use the private endpoints the web app uses. That has
consequences worth knowing before you invest in this:

- using a third-party client can get the account you sign in with limited or
  banned, and that is the account owner's risk, not something the app can undo;
- the private endpoints change without notice, so the fetch layer will break
  from time to time and need fixing;
- hiding ads runs against Instagram's terms of service.

Rustgram is a learning project and a desktop interface. If those risks are not
acceptable for an account you care about, run it with an account you can afford
to lose.

## Build

Prerequisites: a Rust toolchain (stable). On Linux you also need the webview
libraries Tauri links against:

```sh
# Arch Linux
sudo pacman -S webkit2gtk-4.1 gtk3 libsoup3

# Debian / Ubuntu
sudo apt install libwebkit2gtk-4.1-dev build-essential curl wget file \
  libxdo-dev libssl-dev libayatana-appindicator3-dev librsvg2-dev
```

Run it:

```sh
cargo run --manifest-path src-tauri/Cargo.toml
```

Or with the Tauri CLI, which also handles bundling and Android:

```sh
cargo install tauri-cli --version "^2"
cargo tauri dev
cargo tauri build
```

## Android

```sh
cargo tauri android init
cargo tauri android dev
```

## Layout

```
dist/                 the interface: index.html, styles.css, app.js
src-tauri/            the Rust shell
  src/lib.rs          app setup, and where the account layer will live
  tauri.conf.json     window, bundle and identifier
  capabilities/       what the webview is allowed to call
```

## License

MIT. See [LICENSE](LICENSE).

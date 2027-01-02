# Test devices

General know-how for running pages, measurements and builds on test devices.
Which devices are available is a fact of the environment at hand; find it out
for each task, as [practices/resources.md](../practices/resources.md) says.

## Every device

- **Record the environment of every result**: the device, the system, the
  browser or WebView and its version, the GPU, and the temperature. Each of
  them changes the result, and a result without them cannot be compared or
  repeated.
- **Leave nothing behind after a run**: close the pages it opened and remove
  the port mappings it made. A page left open from an interrupted run can
  wake up later and report into the next run's server.
- **A run reads the address its page came up at.** The app keeps its
  calibration and its settings in the page's storage, which belongs to the
  page's origin, and the port is part of that. When another process holds the
  app's port, such as an older Musetric beside a development build, the app
  takes a free port for that run and starts with none of them. Record then
  opens the timing window in place of a take, which looks like a fault of the
  build under test
  ([#1561](https://github.com/musetric/musetric/issues/1561)).
- **A build for a person's device has a Cargo target of its own.** From a
  shared one Cargo can take a crate of ours as another worktree built it. A
  build of an older commit once stopped on a crate of a newer one; where the
  types fit, nothing would tell.
- **Heat changes timings.** Phones and fanless machines slow down as they
  warm; a timing run notes the temperature before and after, and old and new
  variants alternate within one session.
- **An emulator or a simulator stands for no device.** Its GPU, WebView and
  memory are not those of a phone; a result there checks the code, not the
  device.
- **WebGPU exists only in a secure context**: on `localhost` or over HTTPS. A
  page served by address over the network has no WebGPU.
- **One configuration, one browser process.** A session leaves GPU memory
  behind it, so several configurations measured in one process disturb each
  other; each starts in a fresh process.
- **A measurement in the background is not valid.** The system throttles a
  page's timers when it leaves the front and may end its process.
- **No error does not mean an option applied.** onnxruntime-web ignores an
  option it does not know without a word; an option is checked by what it
  visibly changes, or by provoking it with a value it must refuse.
- **A log line counts for a run only when it is tied to that run**, by the
  run's own identifier: other pages and earlier runs write into the same log.
- **A fault on a device is studied from the app's own log first.** It holds
  the last 7 days, while the system's log of a phone holds minutes
  ([product.md](../product.md#the-log)). It is read before the app is
  installed anew or its data are cleared, and a fault it could not explain
  adds the line that was missing.
- **One device heard at a time.** While a device records through its
  microphone, for a calibration, a take or a sound check, no other device in
  hearing range plays: not a player check on another phone, not the
  calibration of another run, not the computer. The other device's clicks and
  music enter the take and the calibration, and a recording made beside them
  is taken again. Runs that only play, such as a count of underruns, wait or
  go while nothing records. Where several runs share a room, the turn to play
  aloud passes when the run that holds it confirms that it has stopped, never
  on a turn promised earlier.
- **The app plays nothing aloud unless the check needs real sound.** A run
  that does not measure what is heard mutes the app's output and checks that
  before every Play and take, as the silent commands of
  [`@musetric/measure`](https://github.com/musetric/musetric/blob/main/packages/measure/readme.md#commands)
  do themselves; a check of the heard sound, such as a calibration, the take
  of `measure:timing` or `measure:sound`, plays aloud, and a calibration runs
  only when asked for.
- **A muted output must not be exact zeros.** WebKit marks a gain of 0 silent
  and counts the page as not playing, which moved a Play's line on the iPhone
  by 5 to 9 ms after a rest, and Chromium moves an output of 30 s of zeros to
  a timer-driven sink, whose clock is not the device's
  ([platforms.md](platforms.md#what-to-expect)). A muted run therefore
  mutes with a gain just above zero, -120 dB, and leaves the tracks' own
  volumes as they are, so that the output never holds exact zeros
  ([#1490](https://github.com/musetric/musetric/pull/1490)).
- **A microphone run reads the audio endpoints first**: the default output
  and input, their volume and mute. Headphones in a laptop's jack take the
  output, and a muted speaker leaves a calibration that hears nothing. The run
  sets what it needs and returns them afterwards.
- **A stand records a microphone in the mode the app opens it.** A system's
  default capture mode may carry the maker's call processing, which the app's
  raw mode does not: on a laptop with Realtek audio the default mode of
  Windows ran an echo canceller, a noise suppressor and beam forming, cut
  everything over 8 kHz and added about 250 ms. A stand that recorded that
  microphone in the default mode heard the laptop's own speakers about 3 dB
  over the floor, with a delay that wandered; raw, as the app records, they
  stood 4 to 15 dB over the room, with a delay steady to a tenth of a sample
  ([#1897](https://github.com/musetric/musetric/issues/1897#issuecomment-7862085527)).
  So a stand opens the microphone with the app's engine or with its exact
  options, and reads which effects that mode carries before it trusts what it
  hears.
- **A recording's length is checked against its take before it is judged.**
  A capture that loses samples keeps every level and band. But it moves every
  moment after the first loss, so a judge that finds a sound in time reads the
  wrong part of it: a lost fifth turned the parts of a test signal into a
  false 5 dB gain
  ([#1581](https://github.com/musetric/musetric/issues/1581#issuecomment-7755782767)).
  So before any judge runs, the sample count is compared with the wall time of
  the take, or the device's sample time is checked to run without a jump.

## Android phones

- Musetric goes on a phone by
  [the app's commands](https://github.com/musetric/musetric/blob/main/packages/app/readme.md#commands):
  `pnpm build:android`, then `pnpm start:android <serial> --install`.
- A phone attached over USB opens pages served by the computer through
  `adb reverse`, so a page on the phone reaches the computer's server as
  `localhost`.
- Keep the screen on and the phone unlocked during a run. A locked or
  sleeping phone hides the page, which then stops sending its results; to cool
  a phone, leave it idle with the screen on.
- Vendors' own system apps can come to the front over the browser and pause
  the page; check that the page is in front and visible before a series.
- **A browser or the app in the background may stop answering.** A Galaxy
  S24 freezes Chrome once it leaves the front, and the app as well: Chrome's
  DevTools socket still accepts a connection but answers nothing, and neither
  the app's DevTools nor its host's port answers, so a script that attaches
  waits until its timeout, and what only the page knows, such as whether a
  song still processes, is read once the app is back in front. A script brings
  the browser or the app to the front before it connects.
- **The front app is the `topResumedActivity` line.**
  `dumpsys activity activities` prints no `mResumedActivity` on the OnePlus
  9RT's Android 14 or on the Galaxy S24 Ultra's Android 17, so a check that
  looks for it finds nothing; a script reads `topResumedActivity`, and stops
  when it finds no line rather than taking that for a free screen.
- **A press of a script goes to the page, not to a place on the screen.**
  `adb shell input` presses whatever lies there at that moment: a notification
  that slid over the app on a OnePlus 9RT took the press meant for a button and
  opened a private chat. A script presses through DevTools
  (`Input.dispatchTouchEvent`), which cannot leave the page. Where Android's
  own finger is what is measured, the script looks right before each press that
  the app has the focus and no notification lies over it.
- **DevTools' screenshot of the app's page can lack its canvases.** On the
  OnePlus 9RT `Page.captureScreenshot` gave a black field where the phone
  showed a waveform; `adb exec-out screencap -p` shows what a person sees, and
  is taken only while the app is in front.
- **A run that restarts the browser checks the tabs of others.** After a
  series that restarted Chrome with `am force-stop` before every
  configuration, one tab that another session had left open on the phone was
  gone. Such a run lists the open tabs by address before it starts and
  compares the list after it; a lost tab is opened again at the same address
  and reported.
- A long run's output overruns logcat's default buffer of 256 KiB; enlarge
  it before the run (`adb logcat -G 16M`).
- **`adb forward --remove-all` removes the forwards of every attached phone**,
  not only of the one `-s` or `ANDROID_SERIAL` names. With two phones, a stand
  that cleans up that way cuts the other phone's DevTools connection in the
  middle of its run; each phone gets local ports of its own, and a stand
  removes only its own forwards, by port.
- **Android's WebView has no `SharedWorker`**, where Chrome on the same phone
  has one. A page that touches it unconditionally, such as the test page of
  `wasm-bindgen-test-runner`, stops there before it starts; a stand that runs
  such a page in the WebView defines a stub before the page loads.
- An app's WebView renders in a separate sandboxed process that belongs to
  the WebView package, not to the app: a process list filtered by the app's
  package misses it, and the app's memory is the sum of both processes.
- Some of the system's own reports do not see what matters under load: its
  memory report misses the GPU memory of WebGPU, its thermal status can stay
  at zero while the phone already slows down, and its frame histogram ends in
  a bucket of frames whose length is unknown. Read the GPU memory, the clocks
  and per-frame timestamps directly. framestats keeps only the latest frames:
  once its ring is full, every statistic taken from it, the median included,
  covers only the end of the run. On a Galaxy S24 the memory report gives no
  total for Chrome's renderer, a native-only sandboxed process, unless asked
  with `dumpsys meminfo --local <pid>`; a renderer read as 0 MB was not read.
- **The system takes a swipe that starts near the edge.** In gesture navigation
  a swipe inward from the side is Back, and the page sees it cancelled; a
  press held before it moves stays with the page. Whatever a finger drags keeps
  out of these zones, about 32 px on either side of a Galaxy S24; they vary with
  the phone and its settings, so they are measured on it, by the touches the
  page receives. `setSystemGestureExclusionRects` is no way out for long: it
  honors 200 dp per side, counted from the bottom, and does not reach a vendor's
  own window over the app, such as the Edge Panels handle of a Samsung phone:
  [#1196](https://github.com/musetric/musetric/pull/1196).
- **The thermal gate of a run.** A run starts at thermal status 0 or 1, no
  new run starts at 2, and a run stops at 3 or above to cool; a phone is never
  driven to 4 for an experiment. Record the status before, during and after,
  and whether it was read at all: a page outside the app has no thermal
  bridge, and a missing status is not 0.
- **Android's WebView keeps the AudioContext running while another app holds
  the audio focus**, for an alarm or another app's sound; only the app's own
  bridge hears the loss, as a pause
  ([#1453](https://github.com/musetric/musetric/pull/1453)).
- **A run with someone in headphones first reads the phone's next alarm.**
  Do Not Disturb lets an alarm through, at the alarm's own volume and into
  the headphones too: on the Galaxy S24 Ultra the owner's alarm sounded at
  full volume in the earbuds while he sang into the app's monitoring, and its
  change of route stalled the microphone for about 90 ms twice
  ([#1496](https://github.com/musetric/musetric/issues/1496#issuecomment-7536755854)).
  `settings get system next_alarm_formatted` gives the next alarm, and the
  owner moves one that falls within the run.
- **A timer set by intent brings the Clock to the front.** On the OnePlus 9RT
  `am start -a android.intent.action.SET_TIMER` with `SKIP_UI` still shows the
  Clock's screen for a moment, which ends a take in progress; a run that
  checks a take under an alarm sets the timer before Record.
- **An install can wait on Play Protect.** On the OnePlus 9RT, `adb install -r`
  of a measure build can stop on Google Play Protect's "Send app for a
  security check?" until someone answers it, with the phone sitting idle
  meanwhile; a script that installs answers "Don't send" and logs it.
- **The OnePlus 9RT asks for the microphone again in each new process.** It
  offers an app only "Only this time", which ends when the app stops, and its
  shell may not `pm grant`, so a take that a run starts in a freshly started
  app waits on the dialog and loses its first moments: the first fault of a
  `measure:failure` recorded no frame. A run opens the microphone before the
  take, through the app's preview, and answers the dialog through
  `uiautomator`. Every step that opens the microphone does so, a calibration
  included, and every step first checks that the app is in front: a dialog
  left open pauses the app, and the steps after it wait for a page that stands
  still ([#1494](https://github.com/musetric/musetric/issues/1494#issuecomment-7366334080)).
  The Galaxy S24 Ultra takes
  `pm grant <package> android.permission.RECORD_AUDIO` from its shell
  ([#1491](https://github.com/musetric/musetric/issues/1491#issuecomment-7315314970)).
- **The OnePlus 9RT ignores a volume set from the shell.**
  `cmd media_session volume` changes nothing there, neither with `--set` nor
  with `--adj`, though `--get` reads the volume. A run presses the volume keys
  through `input keyevent` and reads the volume back after each press. The
  Galaxy S24 Ultra takes `--set`.
- **The OnePlus 9RT gives its short path to sound only to apps on a list.** Its
  audio service asks a library of the maker whether an app may have an MMAP
  stream of AAudio, and the answer is the list `aaudio-compatible-apps` in
  `/system_ext/etc/Multimedia_Daemon_List.xml`: eight names, tests and meters
  of latency and one karaoke. Musetric is not among them, so its output there
  is always a legacy one, whatever it asks for, and a sound comes to the ear
  about 20 ms later. OboeTester is on the list, so what it measures there is
  not what the app gets. Only the maker changes the list
  ([#2053](https://github.com/musetric/musetric/issues/2053)).
- **A stream can outlive its app.** On the Galaxy S24 Ultra a client whose
  process was gone held the exclusive MMAP endpoint of AAudio until a reboot,
  and the app's output got only a slower path meanwhile
  ([#1494](https://github.com/musetric/musetric/issues/1494#issuecomment-7366451949)).
  What left it there is not proven; an app removed while it played is the
  likely cause. A script therefore stops an app with `am force-stop` before
  it installs over it or removes it, and goes on once `dumpsys media.aaudio`
  lists no stream of the app's uid.
- **The Galaxy shows no view tree to `dumpsys`.** On the Galaxy S24 Ultra,
  `dumpsys activity top` lists the activities but no view tree, so a script
  reads the WebView's place on the screen from the bounds of
  `android.webkit.WebView` in `uiautomator dump`.
- **Android builds run one at a time.** The tauri crate builds its Android
  library inside the shared Cargo registry, so two `pnpm build:android` at
  once, even from different worktrees, write the same files: one of them lost
  its `aar-metadata.properties` and failed. A build starts once no other runs.
- **Two worktrees never share one Cargo target for Android.** The build
  scripts of tauri write `TauriActivity.kt` and `proguard-tauri.pro` into the
  `gen/android` of the worktree whose build ran them; a second worktree built
  into the same target finds them up to date, writes nothing, and its APK
  dies at start with a `NoSuchMethodError` for `getPluginManager`. Each
  worktree builds into its own `packages/server/target`.
- **Git Bash rewrites a phone's paths.** It turns an argument that starts with
  `/`, such as `/sdcard/Download` given to `adb shell` or `adb pull`, into a
  Windows path. `MSYS_NO_PATHCONV=1` keeps the path but breaks `pnpm`, so it
  goes on the `adb` command alone, not into the shell's environment.
- **Only some phones freeze the app whole.** With the song stopped and no
  Play since the project opened, the OnePlus 9RT freezes the app's process,
  its host and its WebView 26 to 37 s after Home; the Galaxy S24 Ultra freezes
  the page but not the process within 60 s. A Play keeps the process out of
  the freezer through the app's media service until the project closes, so a
  check of a frozen return reloads the project before Home and reads
  `frozen 1` in the app's `cgroup.events`; Samsung's own freezer is under
  `/dev/freezer` ([#1489](https://github.com/musetric/musetric/pull/1489)).
- **The Galaxy takes no tap for about 600 ms after a flick**, while the
  flick's inertia runs about 1.1 s, so a check that taps during the inertia
  waits 650 ms after the lift.
- **The Galaxy's tools answer differently:** `uiautomator dump` exits with 137
  after it has written the dump, and `dumpsys media_session` prints the state
  as `state=PLAYING(3)`.

## Apple devices

- An iPhone or an iPad is inspected over USB with Web Inspector, from a Mac
  or through a WebKit debug proxy. Only a debug build of the app lets its
  WebView be inspected. A page takes one connection, and a second one ends
  the first. The list holds the page of a suspended app too, which never
  answers, so a driver picks its page by the origin and puts a limit on every
  question.
- Memory is the limit to watch: measure the process's footprint next to its
  kill limit, and give each heavy measurement a page process of its own, so
  that nothing of an earlier measurement stays in it; what the project's
  earlier steps leave there is set up as
  [tracker.md](../practices/tracker.md#measurements) says. WebKit's memory
  categories are not the footprint the limit counts.
- Never look for a page's headroom by filling memory until the system kills
  it: that exhausts the system's compressed memory, and the system then ends
  dozens of processes, the browser among them.
- Safari's `error.stack` carries no message: the page hooks `uncapturederror`
  and the errors of pipeline creation itself. A page opened over the LAN gets
  WebGPU only over HTTPS; a self-signed certificate, accepted once, is enough.
- **A USB iPhone reaches the Mac as `localhost`** through an XCUITest runner
  that pairs every connection of the phone's pages with one the Mac opens over
  usbmux, as `adb reverse` does on Android: a page on `localhost` is a secure
  context, so it needs neither a certificate nor the local network permission
  ([the apple stand](https://github.com/musetric/lab/blob/ae99a9f/musetric_toolkit/engine_bench/apple/readme.md)).
  The same runner taps for a page that waits for a gesture and sends the app
  to the background.
- **iOS asks for the passcode to enable UI automation**, and only a person
  enters it. It asks after a restart, after the cable was pulled, and within
  the hour after the last test ended. One long test that only waits keeps the
  automation on, over locks of the phone too. iOS can still take it back under
  a test that goes on running, whose presses and snapshots then fail with "Not
  authorized for performing UI testing actions". The prompt expires in about a
  minute, so a run calls it up once somebody says that the phone is in their
  hands, not at a time told in advance.
- **A media button may belong to another app.** The card in Control Center and
  the media keys go to the app the system holds for the one now playing, and a
  press on the card of an iPhone once started another app's music. A run
  presses one only after the system's log names its own app.
- **A simulator and a mock microphone reach the Mac's own devices.** An iOS
  simulator that opens an audio session to record makes macOS ask for the
  microphone in the name of `com.apple.CoreSimulator.SimulatorTrampoline`.
  System Settings does not list it, so an Allow given there goes away only
  with a reset of the microphone for every app. WebKit's mock capture opens
  the built-in devices, and the speaker stands for a moment in every program.
  A check without a voice replaces `getUserMedia` in the page, and presses
  neither Play nor Record of the native engine in a simulator unless the stand
  has put an audio unit of its own in the place of the system's. An iOS
  simulator has no WebGPU either.
- **macOS gives the microphone to an identifier and its signature.** A build
  with another of the two asks again, and only a person answers.
- **A page with a model needs the app's preparation on an iPhone.** While the
  session is created, WebKit compiles onnxruntime and the page can pass the
  limit at which iOS ends it
  ([#1362](https://github.com/musetric/musetric/issues/1362)). A stand warms
  the runtime up with `warmUpOrt` and paces the GPU's queue, as
  [`@musetric/ai`](https://github.com/musetric/musetric/blob/main/packages/ai/readme.md)
  does for the app. A reload keeps the process and some of the last run's
  memory; going between `localhost` and `127.0.0.1` gives a new process.
- **An iPhone's log is collected, then read**: `pymobiledevice3 syslog collect`
  and `/usr/bin/log show --archive`, by the full path, since zsh has a `log`
  of its own. It holds whatever the phone did, so a run keeps only the lines
  it needs and deletes the copy.
- **A WebContent process answers to launchd on iOS** (its responsible process
  is 1), so the page's process is found by the coalition of the app or Safari
  that hosts it. On a Mac it answers to the app, or to the app that started
  it when a script did; Chromium's renderers are the browser's children.
- **Safari starts an `AudioContext` only after a user gesture**; the app's
  WKWebView starts it without one. A driver gives Safari the gesture: a
  WebDriver click on a Mac, an XCUITest tap on an iPhone.
- **Safari outlives a WebDriver session** and reuses its WebContent processes
  in the next one, so a measurement that needs a fresh process quits Safari
  between configurations.
- **WebKit counts no underruns.** It has no `AudioContext.playbackStats`, and
  iOS logs no missed audio cycle, not even for a worklet stalled 1.5 s;
  coreaudiod on a Mac logs each IO overload with its client. In WebKit the
  worklet's own pauses between calls, against its callback period, stand in.
- **A covered window of the Mac app slows its WKWebView**: timers fall to
  about one a second and the audio clock loses time, so a measurement in the
  app brings its window to the front. The app's first window can be its
  hidden executor; a driver finds the main window by its title.
- **`devicectl` can empty an app's whole container.**
  `devicectl device copy to` with `--remove-existing-content true` removes
  everything the container holds, not only the folder the command names, so it
  is never used on a container with data. A container put back from a copy is
  checked over all its files, not over the folder copied last.
- **Safari on iOS may drop a page after a minute in the background** and load
  it anew on the return
  ([musetric/musetric#1278](https://github.com/musetric/musetric/issues/1278)),
  so a run that leaves Safari checks that its page is the same one.
- **Every page a run opens in Safari on a phone stays as a tab.** The run
  closes its own tabs by their titles afterwards and leaves the others; the
  tab overview also holds the switch to Private Browsing, which a careless tap
  turns on.
- **The Mac's Now Playing card is read from WebKit's log.** On macOS 26.6.2 a
  tool without Apple's entitlement got no Now Playing data from MediaRemote,
  and its commands did nothing, so a check reads WebKit's
  `updateNowPlayingInfo` lines in the Mac's log for what the card is handed.
- **ffmpeg's avfoundation input loses about a fifth of a Mac's microphone.**
  With ffmpeg 8.1.1 and a built-in microphone at 48 kHz, 20 s of capture held
  15.9 s of samples. It lost whole 512-frame buffers of the device, 384 of 1875,
  under a light load. The loss was the same with `-thread_queue_size 4096` and
  without `-ac` and `-ar`.
  By ffmpeg's source, the input keeps one audio buffer and replaces it unread
  when the next arrives, while its reader sleeps 10 ms whenever none waits.
  A Core Audio IO proc on the device (`AudioDeviceCreateIOProcID`) keeps every
  sample: 960000 in 20 s, with no jump in the device's sample time.

## Desktop

- On a machine with two GPUs, a browser engine may come up on the
  integrated one, where the work never runs
  ([resources.md](../practices/resources.md#use-what-is-there-in-proportion)).
  Chromium picks one GPU for its whole GPU process: `powerPreference` does
  not move WebGPU off the integrated GPU, only the launch switch
  `--force_high_performance_gpu` does. Every launch of Chromium for the work
  passes it, tests and benches included, and the vendor and architecture of
  `adapter.info` show which GPU a page got before it computes.
- Several WebViews of one app that share a data folder must start with the
  same browser arguments, or the later ones fail to start.
- **WebView data of its own per run.** A WebView keeps a page's local storage,
  IndexedDB and caches per app identifier and per origin, and each identity of
  the app serves its page from one fixed origin
  ([packages/app](https://github.com/musetric/musetric/blob/main/packages/app/readme.md#rules)),
  so a stand's build with the identifier of the developer's own app opens that
  app's data: it reads its calibration and can write into it. On Windows every
  build opens the same WebView2 profile, `%LOCALAPPDATA%\com.musetric.client\EBWebView`,
  since they share the app's identifier, and an older build run after a newer
  one there does not show the player; a stand sets `WEBVIEW2_USER_DATA_FOLDER`
  to a folder of its own for each run. On macOS a `HOME` of its own does not
  move WKWebView's data, which stays in the real user's
  `~/Library/WebKit/<bundle id>` and `~/Library/Caches/<bundle id>`; a stand
  starts the app with
  `open -n --env HOME=<home> --env CFFIXED_USER_HOME=<home> <app>`, and WebKit
  then keeps both under `<home>/Library`. The developer's data stays
  untouched, the versions alternate in any order, and a later run of the same
  identity on the same folder or home reopens what the earlier one left, as a
  check of an upgrade on kept data needs. Two copies run at once only under
  two identifiers: the app's single instance is kept on macOS by the socket
  `/tmp/<identifier>_si.sock`, with underscores for dots, which no `HOME`
  moves, so a second copy hands over to the first and ends.
- **Data of its own has no calibration.** The app keeps the calibration of
  each pair of devices in the page's local storage, inside the WebView's data,
  so a run on fresh data counts only the delay the output
  reports, without what a calibration measures: on a laptop's built-in
  speakers 49 ms against the 165 ms of its calibration. A check whose result
  depends on the output's delay, such as the cursor around Stop and Play
  ([#1463](https://github.com/musetric/musetric/issues/1463)), sets in the
  engine the delay a calibration of that setup measured and says so; a
  calibration plays aloud, so it runs only when the check needs it
  ([resources.md](../practices/resources.md#data-on-the-devices)).
- **Playwright's Firefox gets WebGPU only with a window** on Windows. Without
  one it reports WebGPU disabled by the blocklist and finds no adapter, even
  with `gfx.webgpu.ignore-blocklist`; with a window and that preference it
  finds one. Which GPU that is, Firefox does not say: `adapter.info` is empty,
  and it has no launch switch like Chromium's. On a laptop it took the discrete
  GPU, on a desktop the integrated one whatever its preferences said. A run
  therefore reads the GPU from the GPU memory of Firefox's processes per
  adapter, Windows' `GPU Process Memory` counters, while a buffer of known
  size is allocated, and stops on the integrated GPU
  ([resources.md](../practices/resources.md#use-what-is-there-in-proportion)).
- **A hidden Chrome page loses audio time.** While its window is minimized
  and nothing plays, desktop Chrome's AudioContext clock fell 3.5 s behind
  the page's clock in 10 s and 21 s in 60 s
  ([#1474](https://github.com/musetric/musetric/pull/1474)), so a measurement
  keeps its window in front unless the hiding is what it measures. Chrome also
  takes a window that other windows cover for hidden: a run on a shared
  computer starts it with `--disable-features=CalculateNativeWinOcclusion`, so
  that other windows do not hide its page, while minimizing still does.
- **A heavy build slows Chrome's audio clock.** While Android builds held the
  CPU at 100 %, desktop Chrome's AudioContext ran at about 0.67 of real time,
  so a timing run waits until no build runs.

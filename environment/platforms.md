# Platforms

Where Musetric's models run, and what each kind of platform tends to do to
them. This page keeps the general picture only; each concrete problem, with
its device, version, reproduction and workaround, lives in an issue.

## Where the models run

Every model runs in a web page, through onnxruntime-web and the product's own
WGSL, with the same code and the same model file on every platform, and none
runs natively ([product.md](../product.md#how-it-is-built)). All of them
run on WebGPU but S-KEY, the small key model, which runs on wasm in the same
page on every platform. The page is the executor: inside the app it is a
WebView (Android System WebView, WKWebView on Apple systems, WebView2 on
Windows), and the desktop server can also start a headless browser for it. The Rust host
decodes the audio, drives the processing queue and hands the executor one
model run at a time.

So the platform under the models is a browser engine, its WebGPU
implementation and the GPU driver below it, and all three change with
updates the project does not control.

## What to expect

- **Mobile GPUs on Android** are where results go wrong silently. Shader
  compilers and drivers of phone GPUs, Qualcomm's among them, can miscompile
  a kernel or drop its work without an error, differently from one GPU
  generation to the next, and a browser update can break a device that worked
  the day before. A wrong result looks like a normal one. They may read
  float16 subnormals as zero, so a float16 graph goes wrong first on quiet
  input. The defects found so far and their workarounds:
  [#975](https://github.com/musetric/musetric/issues/975).
- **Apple systems** (macOS, iPadOS, iOS on Apple silicon, from version 26,
  the first whose WKWebView has WebGPU:
  [product.md](../product.md#where-it-runs)) are where memory
  runs out. WebKit limits the memory of the process that holds the page, GPU
  memory included, and the limit is far stricter on an iPhone than on a Mac;
  GPU work stops when the app leaves the screen, and some WebGPU limits are
  lower than elsewhere:
  [#1052](https://github.com/musetric/musetric/issues/1052),
  [#1088](https://github.com/musetric/musetric/issues/1088).
- **Desktop GPUs** are mostly stable. Integrated GPUs occasionally miscompile
  as phones do, and on a machine with two GPUs the browser engine may pick the
  integrated one unless told otherwise.
- **A WebView is not the browser.** It lacks some features the browser has,
  its audio timing differs, and its version follows its own updates. A result
  in a desktop browser proves nothing about the app on a phone.
- **A browser on iOS records every take as a call.** WebKit, the engine of
  every browser there, puts the sound into the mode of a video call for as long
  as a page holds the microphone. No request of a page changes that by WebKit's
  source, and the site already asks for no echo cancellation. In four takes in
  Safari on an iPhone the song was taken out of the take, and the voice came
  23 to 25 dB under the song. The app records the microphone as it is
  ([#1873](https://github.com/musetric/musetric/issues/1873)).
- **A silent page's output leaves the device in Chromium.** After 30 s of
  zeros, as with the song stopped, Chromium moves the output to a sink driven
  by a timer, and the first sound brings it back, so the output's timing goes
  wrong at a Play after a rest. In desktop Chrome after 60 s minimized the
  output stood about 0.7 s after Play. In the WebView of a OnePlus 9RT, Play
  rendered on the timer's sink for 110 to 230 ms, with timestamps 75 to
  114 ms off the device's, before the device took over; a Galaxy S24 showed
  neither
  ([#1470](https://github.com/musetric/musetric/issues/1470#issuecomment-7312947859)).
  From Chromium 134 on, one `AudioWorkletNode` whose output nothing pulls
  keeps the output on the device, unless the context's `latencyHint` is
  `'playback'`; the player holds such a node while its page is visible
  ([#1507](https://github.com/musetric/musetric/pull/1507)).
- **A page and its worker keep two clocks.** `performance.now()` stands still
  while a device sleeps, and `performance.timeOrigin` is read anew for each
  thread, so `timeOrigin + now()` of a page loaded before a sleep stays behind
  that of a worker started after it by as long as the device slept. On a Galaxy
  S24 that was locked for 26 s they stood 820 ms apart, and the picture that a
  worker drew by the page's times moved four times a second
  ([#2386](https://github.com/musetric/musetric/issues/2386)). A time that
  goes from one thread to another goes with an exchange that tells how far the
  two clocks are apart (`createPageTime` of the engine). A stand keeps the
  screen of its phone on, so it does not meet this by itself: it moves the
  `timeOrigin` of the page before the page loads.
- **A phone's microphone gives a voice little level.** On the Galaxy S24
  Ultra, ordinary singing with the phone held as usual reaches the bottom
  microphone at -29 to -42 dBFS RMS, 15 to 28 dB under a song at -14 LUFS, and
  full scale takes a shout; Android put no effect on the input, and every
  source the app can open read the same level. The voice played back into
  headphones needed a gain of about 8 to be heard
  ([#1496](https://github.com/musetric/musetric/issues/1496#issuecomment-7536755854)).
  Whatever plays the microphone back or judges it by its level gives it gain,
  rather than expecting a voice near full scale. Quiet singing on that phone
  reads about -45 to -55 dBFS against a room at -70 to -73 dBFS, so a voice is
  told from the room by how far it stands over the room's floor, never by an
  absolute level ([#1886](https://github.com/musetric/musetric/issues/1886)).
- **A touch stays with the element it started on.** Replace or remove that
  element while the finger is down, as re-rendering a line in another component
  does, and its `touchmove` no longer reaches the page: nothing can call
  `preventDefault`, so the browser takes the gesture for scrolling and sends
  `pointercancel`. An element under a finger keeps its place in the DOM for the
  whole gesture; only its look may change:
  [#1196](https://github.com/musetric/musetric/pull/1196).
- **A finger's drag starts a fling in Chromium** even on an element with
  `touch-action: none`, where it moves nothing, and the next touch, which
  stops that fling, makes no tap: its `pointerdown` and `pointerup` arrive,
  but no `click`. In desktop Chrome a tap on Play 150 ms after a flick by a
  finger on the spectrogram gave no `click`, the same tap after a flick by the
  mouse did, and cancelling the `touchmove` of the drag brought the `click`
  back ([#1876](https://github.com/musetric/musetric/issues/1876)). A drag of
  the page cancels the `touchmove` of its touch. That listener cannot be
  passive, so Chromium waits for the page at each move, and a drag played
  through the DevTools protocol runs slower than it was asked to.
- **Chromium gives a finger's press to the nearest element that answers a
  click**, within about 9 px of a small finger and 15 px of a finger 16 px in
  radius, so a press beside a button is the button's, though a mouse there
  misses it. A surface that is dragged answers a click too, with a listener
  that does nothing: the bar and the tracks since
  [#2189](https://github.com/musetric/musetric/pull/2189), the picture since
  [#2216](https://github.com/musetric/musetric/pull/2216). The listener is on
  an element beside the buttons, not on one that holds them, which Chromium
  leaves out for the button inside it. A small button then has no more than its
  own place for a press, so it is given one as high as a finger needs.
- **A declared limit is not a proven one.** The limits an adapter reports,
  such as the largest buffer it binds, are not proof that a buffer of that
  size works on it; a model that needs one probes it on the device.
- **WebGPU fails quietly.** A shader that does not compile gives an invalid
  pipeline whose dispatches do nothing, so the output stays zero instead of an
  error; limits differ by platform, and a model has to fit the lowest of them.
- **A float may become either neighbouring byte.** A shader's float stored
  in an 8-bit texture or drawn to the canvas may round up or down within the
  API's tolerance, and GPUs choose differently: a desktop GPU on D3D12 and the
  Adreno GPUs turned the same values into neighbouring bytes, so a picture
  drawn the same way differed on a fiftieth of its pixels. A picture that must
  be the same on every device rounds to byte levels in its own shader:
  [#1309](https://github.com/musetric/musetric/pull/1309).
- **The runtime shapes memory and responsiveness.** How much GPU memory a
  model holds is set by onnxruntime-web's allocation plan more than by the
  size of its weights, and a long queue of GPU work freezes a phone's screen:
  [#958](https://github.com/musetric/musetric/issues/958),
  [#957](https://github.com/musetric/musetric/issues/957).

## How it is kept under control

- The parity run compares every step from the original model to WebGPU on
  each kind of device: [#972](https://github.com/musetric/musetric/issues/972).
  Its cases include quiet and lowered-level input.
- A GPU defect is located against the same device's wasm provider on the
  same bytes, narrowed by moving families of nodes off the GPU, worked
  around by a graph rewrite in the lab, then pinned and confirmed by the
  parity run.
- A suspected driver defect is told apart from our own shader by running the
  same WGSL through Dawn on desktop Vulkan and D3D12: exact there and wrong on
  the phone points at the driver.
- One model file serves every device; a platform's defect is worked around
  in that file or in the runtime, not with a second file for that platform.
- A new problem gets its own issue, and a platform defect is added to #975;
  this page changes only when the general picture does.

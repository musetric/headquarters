# The product

Musetric is for singers and musicians, amateurs and teachers with their
students: it takes a song apart and helps to learn it and to sing it. It
follows the [principles](principles.md) in every part. This page is the
product's model: its concepts and their names, how it is built, where it runs,
where it stands and where it goes. What it states is required of the code;
how each part works is in the source and the readmes of
[musetric/musetric](https://github.com/musetric/musetric).

## Concepts

The words of the product, the same in the interface, the documents and the
code ([design.md](practices/design.md#domain-driven-design)).

- **Song**: the audio a user brings; everything else is made from it.
- **Stems**: the song taken apart, the vocals and the instrumental, and the
  vocals further into the lead and the backing. The lead is meant to be the
  part a user sings, so the echo of a voice and, as a rule, a double of the
  lead belong to the backing; two equal voices with no main one are both the
  lead, which is much rarer.
- **Steps**: the processing that makes the stems and the analyses of a song,
  in [What happens to a song](#what-happens-to-a-song).
- **Lyrics and lines**: transcription writes the lyrics with the time of each
  word; a line of the lyrics is what a user practises.
- **Take**: what the user sings in one pass of recording. A user sings and
  records at any tempo and in any key of the song, since slowing down,
  singing and speeding up again is the core of practice; a take sung in
  another key sounds in the song's current key.
- **Recording**: the user's singing over the song, built from takes, a newer
  take over an older one. A take stays as it was recorded, with no undo; its
  place can be mended after a calibration, at a press
  ([player.md](player.md#what-is-said-after-a-take)). A song
  keeps several named recordings, so that parts, tempos and tries are practised
  without one overwriting another. Exactly one is active: it plays, it is
  shown, and new takes go into it. The last one is never deleted.
- **Tracks**: what sounds in the mix, the instrumental, the backing, the lead
  and the active recording, each with its own volume. Wherever the app shows
  them one under another, they stand in this order from top to bottom, and the
  singer's own voice after them, so that a user finds a voice in the same place
  in every view ([musetric/musetric#2035](https://github.com/musetric/musetric/issues/2035)).
- **Loop and tries**: a line, or a piece of one, plays again and again, and
  each pass records a try. The range of a loop moves freely while it has no try
  and stands still while it has one, so that all its tries are of one place. The
  tries are compared by ear, and what is heard is what stays: the chosen try goes
  into the recording, or the original stays there and the tries are dropped, so
  that practice on one phrase feeds the recording without its weaker tries.
  Playing a range of the song, once or in a cycle, belongs to the player and
  serves more than the loop.
- **Key, tempo and octave**: the key moves by semitones, up to six up or down,
  and by an octave up or down. The octave does not shift the song, since every
  way tried to shift a whole mix by an octave distorted it: it moves the
  singer's line in the picture and in the comparison, so that a user can sing
  an octave away and still see whether they hit the notes. Only the lead voice
  is concerned. A take keeps the octave it was sung in. When the user has sung
  for about 3 s in another octave than the notes are in, the app says so, while
  they sing and once more after it, and offers to shift the notes: an octave
  lower or higher, or back to the singer's own. That take then moves whole to
  the singer's line, with all of it already sung, and its sound and its file
  stay. A refused offer does not come again for that octave in this song,
  another octave is offered. Nothing is said of a fifth, of two octaves or of a
  harmony. The choice of the octave ends with the visit of the song
  ([#2024](https://github.com/musetric/musetric/issues/2024),
  [#2366](https://github.com/musetric/musetric/issues/2366)). So do the key
  and the tempo: every song begins in its own. The volumes and the metronome go
  on into the next song. They come back when the page is loaded anew, and a new
  start of the app begins at full
  ([#2263](https://github.com/musetric/musetric/issues/2263)). On request, the
  singer's voice and the user's takes are heard in the user's octave: the lead
  stem is pitch-shifted with its formants kept, which sounds processed
  ([musetric/musetric#1041](https://github.com/musetric/musetric/pull/1041),
  [#1042](https://github.com/musetric/musetric/issues/1042)). The backing and
  the instrumental never move by an octave.
- **Notes**: the view that compares a take with the singer's real pitch line
  in cents, not rounded to the semitone. The line is split into notes, so
  that the gestures at their edges, such as a scoop, an overshoot, a fall or
  the onset of vibrato, belong to their note, and no written score is needed:
  rounding would hide what makes a student's singing differ from the
  singer's.
  The colour of the sung line says how far it is from the singer's in pitch and
  time together, 50 cents as much as 50 ms: a steep rise that comes a little late
  is close, while a held note off by a semitone is off whatever passes nearby
  ([#1132](https://github.com/musetric/musetric/issues/1132)).
- **Places to sing again**: the places of a recording that are farthest from the
  singer, the worst first, in how high the notes are, in whichever octave, or in
  when they come. One button walks them, and each is a loop like any other
  ([player.md](player.md#loops-tempo-and-the-screen)). The app names them only
  when a recording has ended or a try was kept, never while the user sings. It
  tells nothing in words and gives no number and no mark: an arrow at the note
  shows what to do there, the words, the breath and the feeling are for the ear,
  and another note may be the user's own choice. A place is named only where the
  song's own lead and the user's voice are both certain, and that there is none
  only after 8 s of notes judged, since a wrong remark costs more trust than a
  missed one. From the end of the take until they are known a ring turns on
  their button, and when there are none the button says so once and goes: a user
  never takes an old answer for the new one, nor waits for one that does not
  come.
- **Export**: a file of the mix, the key and the tempo the user hears, which
  can be changed in the export the same way as in the player.

## How it is built

- **The app** (`packages/app`) is a Tauri shell, the same on every platform.
  It runs the Rust host in its own process and shows the interface in the
  platform's WebView.
- **The host** (`packages/server`) owns the data and the processing, being
  the one part that outlives a reload, a crash or a closed app: the SQLite
  database, the files of the songs, decoding and encoding audio with
  `musetric-dsp` and no external program, the processing queue, mixdown and
  export. It
  keeps the checkpoint of a step and resumes from it: it plans the units of
  transcription and hands the executor one at a time, while separation plans
  and folds its units in the executor, which sends the host each unit's
  finished audio and state to keep
  ([musetric/musetric#1265](https://github.com/musetric/musetric/issues/1265)).
  It serves the interface on
  the device's loopback address; data moves over HTTP, commands and progress
  over a WebSocket.
- **The audio code** (`packages/dsp`) decodes, resamples, encodes, measures
  loudness and peaks, changes tempo and key, and renders a song from its stems
  and takes: the player runs the renderer for every quantum and the host for
  an export, so that the export holds what the player plays
  ([musetric/musetric#1363](https://github.com/musetric/musetric/issues/1363)).
  It is one Rust crate, `musetric-dsp`: the host links it natively, and the
  pages and the site take the same crate built to WebAssembly as
  `@musetric/dsp`, so that an algorithm has one implementation wherever it
  runs ([musetric/musetric#1300](https://github.com/musetric/musetric/issues/1300)).
- **The interface** (`packages/frontend`, with `packages/engine`,
  `packages/transport` and `packages/audio`) draws in the WebView and plays
  and records through one of two audio engines, chosen once when the page
  starts and never mixed in one run
  ([musetric/musetric#1430](https://github.com/musetric/musetric/issues/1430)):
  - **The native engine** (`packages/nativeEngine`), in every app but the
    Linux one: the player's core of `musetric-dsp` linked natively on the
    audio thread of the platform's output, with the microphone read in the same
    callback: AAudio on Android, Core Audio on macOS and iOS, WASAPI on
    Windows. It runs in the app's process beside the host, reads the pages of
    the song from it and writes a take straight into it, so project playback
    and recording do not pass through the WebView and a take outlives a page
    that hangs or is gone.
  - **The browser engine**, in a browser and in the Linux app, which has no
    native engine: the same core built to WebAssembly in an AudioWorklet, the
    microphone through `getUserMedia` and the output through Web Audio. A
    workaround of a browser, such as its output clock and the alignment of
    its microphone, stays inside it. It holds one microphone for an open
    project page: the first use opens it, and every use shares it, the takes,
    the tries, the level and the timing in the audio settings, and the
    calibrations of the timing and of the microphone's volume. It lets the
    microphone go after three minutes without a use, and at once when the
    page is hidden, the project closes or access is lost; another input opens
    it anew. The browser shows the microphone in use while it is held. A fresh
    opening is ready only once the browser has settled it: until then a take,
    a try or a calibration waits under a visible state that the microphone is
    being prepared, and the song starts after it. WebKit on macOS treats every
    fresh opening as a voice call for a few seconds, whatever the page asks,
    and takes out most of what the microphone hears; a microphone that stays
    open hears the song after that window, while one opened for each use would
    start every take inside it
    ([musetric/musetric#1870](https://github.com/musetric/musetric/issues/1870),
    [musetric/musetric#1872](https://github.com/musetric/musetric/issues/1872)).
    On iOS, where every browser is WebKit, that window is not there, and a
    held microphone keeps the page in a call, with the song at a call's
    volume: there the microphone is let go as soon as a take or another use
    ends, and each take opens it anew without a wait
    ([musetric/musetric#1873](https://github.com/musetric/musetric/issues/1873)).
  - **One protocol** between the page and either engine, written in
    `packages/engine`: commands in the order the page sends them; events,
    such as the acks of the transport and each turn of a loop; the playhead;
    the take in progress as the engine placed it; and a state the page reads
    once per screen frame. The page asks the engine what it supports, never
    the platform, and `packages/measure` measures either engine through it
    ([musetric/musetric#1491](https://github.com/musetric/musetric/issues/1491)).
    Before a project exists, the page previews the selected file through its
    own audio element; that preview is separate from project playback. Where
    the page presents the system's media card, a silent audio element may keep
    the card available; it carries no project sound.
  - **Monitoring**, the singer's own voice in the headphones while they sing,
    is in the apps on Android and iOS alone. Only the native engine can do it,
    since it hears the microphone and plays in one callback; the browser
    engine refuses it plainly
    ([musetric/musetric#1496](https://github.com/musetric/musetric/issues/1496)).
    The apps on Windows and macOS have that engine and still play no voice,
    since it would come too late there
    ([player.md](player.md#the-singers-own-voice)).
  - **A take on the speaker**, sung on a device's own speaker into its own
    microphone on Android, iOS, Windows or macOS, is marked by the native
    engine, which keeps beside each of its runs the song as the speaker played
    it; the host saves the take as it was sung, then takes that song out of
    the run with `musetric-dsp` in the background, and keeps the run as it was
    sung beside the recording. The song may still be heard in the cleaned
    take
    ([player.md](player.md#a-take-on-the-speaker)).
- **The executor** (`packages/ai`) is a hidden page of the app that connects
  to the host by itself, so that a reload of the interface neither drops the
  running step nor loads its model again. Every model runs in it, through
  onnxruntime-web and the product's own shaders, never natively, and exactly
  one neural network runs at any moment; the next model may load while
  another computes.
- **On a phone** processing runs only while the app is on screen, with the
  screen kept on: Android may end an app that has left the screen, and iOS
  gives no background time for such work.

## What happens to a song

A song is processed by six steps, each reading what an earlier step made:

```mermaid
flowchart LR
  source --> separation
  separation --> instrumental
  separation --> lead
  separation --> backing
  lead --> transcription
  lead --> range[voice range]
  instrumental --> rhythm
  instrumental --> key
  instrumental --> chords
```

Separation splits the song into the instrumental, the lead and the backing in
one pass of one model; the vocals, the lead and the backing together, stay
internal. Transcription writes
the lyrics with the time of each word, voice range finds the pitch of the lead
along the whole song and the range it covers, rhythm finds the beats, the
downbeats and the tempo, and key and chords read the instrumental.

## What it keeps

Everything stays on the device: the song, its stems and analyses, and the
user's recordings. The stems and analyses can be computed again from the song;
a recording cannot, so it is never treated as a cache. The models are
downloaded once from Hugging Face, and the host checks each file against the
size and SHA-256 it pins.

## The log

A fault that comes once a week is studied from what the app wrote while it
happened, so the host keeps a log on every platform.

- **It tells the evening step by step**: what was pressed, what the engine
  did, which step of processing ran, what failed, how many frames a second
  the page and the picture drew, and how the run before ended.
- **It stays small**: the last 7 days, never more than 5 MiB together. What
  happens many times a second is written as a sum, and a line that repeats is
  counted.
- **It holds nothing of the user's**: no name of a song, a recording, a file
  or a headset, no lyrics and no sound. A new line of the log is checked for
  that first.
- **It never leaves the device by itself.** It is no telemetry, and the page
  offers no way to save it: it is read by cable, as
  [the app's readme](https://github.com/musetric/musetric/blob/main/packages/app/readme.md#log)
  says.

## Access to the microphone

One behaviour, the same on every platform and in every place, for a
microphone the product may not use
([musetric/musetric#1867](https://github.com/musetric/musetric/issues/1867)).

- **Access is a state the engine knows, not an error it meets.** It is
  *allowed*; *not asked*, when the system asks at the first use; or
  *blocked*, with who blocks it: the app's permission, the system's privacy
  switch, or the browser's permission for the site. Each platform's adapter
  reads it without opening a microphone, when the app starts and each time
  it comes back to the front. A platform that cannot read it says so, and
  its state is learned at the first use. A use that the system refuses sets
  the state too, and opens nothing by itself.
- **Nothing asks before the user does.** Opening the app, a song or the
  audio settings asks the system nothing and shows no box, and nothing opens
  a microphone only to learn whether it may.
- **The audio settings show the state in place.** The output stays as it is
  in every state. The microphone's part, its input, level and volume and the
  timing, which a calibration needs, shows while access is allowed. Otherwise
  one row stands in its place: the microphone is not allowed yet, with a
  button that asks the system, or there is no access and who blocks it, with a
  button that opens the access box. This row is the microphone's part in that
  state, not a notice: it takes no more room than the part it stands for and
  moves nothing else.
- **A use while access is blocked opens the access box, and only it.** The
  uses are Record and a loop's try, a calibration of either kind,
  the singer's own voice and the choice of an input. The action does not
  start, and nothing of it opens under the box. While access is not asked,
  the use asks the system first: after a yes it goes on as pressed, and
  after a no it stops and
  nothing more opens, since the user has just answered.
- **The access box** says who blocks the microphone and the one way the
  platform gives to change that: a button to the system's settings where the
  app can open them, otherwise where to change it, as the site's
  permissions in a browser. When the app comes back to the front with access
  given, the box closes by itself and the settings show the microphone
  again. Nothing starts by itself: the user presses again, as nothing plays
  by itself when the system gives the sound back.
- **Access lost during a take** ends the take, which is kept, and a notice
  says why, as when the microphone ends a take; the state becomes blocked.
  This holds where the platform keeps the app running.
- **One gate.** Every use passes one gate that reads the state and goes on,
  asks the system or opens the box. Nothing else opens the box, and no
  failure opens it.

## The models

| Step | Model | Licence of the weights | Repository |
| --- | --- | --- | --- |
| Separation | Mel-Band RoFormer student of Duality by Aname and of KARA 2 of Ultimate Vocal Remover | Apache-2.0 | `musetric/mel-band-roformer-duality-kara2-student-onnx` |
| Transcription | Whisper large-v3 turbo by OpenAI | MIT | `musetric/whisper-large-v3-turbo-onnx` |
| Rhythm | Beat This! by CPJKU | MIT | `musetric/beat-this-onnx` |
| Key | S-KEY by Deezer | MIT | `musetric/skey-onnx` |
| Chords | ChordNet of ChordMini | MIT | `musetric/chordmini-onnx` |
| Voice range | no model: the pitch tracker of `@musetric/spectrogram` | | |

How a model is chosen, replaced, published and pinned is in
[practices/models.md](practices/models.md).

## Where it runs

- **Windows**, on x64 and arm64.
- **macOS and iOS** from version 26, the first whose WebView has WebGPU, on
  Apple silicon alone: macOS 27 runs on nothing else, and only four Intel models
  of 2019 and 2020 reached macOS 26.
- **Android** from version 12, the first where Chromium turns WebGPU on, on
  arm64-v8a and x86_64.
- **Linux** is built but not supported until its executor can run the models,
  since its WebView has no WebGPU the product can rely on.

The app refuses to install on a macOS, an iOS or an Android older than its
version above. What each kind of platform does to the models is in
[environment/platforms.md](environment/platforms.md).

## The site

- **It speaks first to people who want to learn to sing, then to their
  teachers.** It says in their words what Musetric gives them, so that a
  visitor sees at once what it does for their singing. How it works inside,
  such as the models, their licences or the GPU, stays in the repositories,
  where whoever looks for it finds it.
- **It is dark, as the app is**: dark alone, or a light theme beside a dark
  default, so that the site and the app look like one product.
- **Its first button installs the app on the visitor's device.** The other
  platforms are one link away, not a list the visitor has to search. Until
  the release, the button says only that the download is coming soon.
- **A song comes apart on the home page**, under the first screen: the
  visitor chooses a song of any length and hears it at once, and each piece
  taken apart plays through a mixer of the lead vocal, the backing vocals and
  the music. Only its first 5 minutes come apart in the browser; the rest
  plays as it is, and the page says that the app takes the whole song. The
  song never leaves the device, and the browser keeps the last one until the
  visitor chooses another or deletes it.
- **It never calls Musetric free.** Nothing in it is paid, and the word would
  only suggest that something might be. It says what the visitor gets
  instead: every feature, with nothing to buy and nothing to subscribe to.

## Where it stands

Musetric is preparing its first release; nothing has been released yet. The
release is the goal of
[musetric/musetric#1099](https://github.com/musetric/musetric/issues/1099),
and it waits on three things:

- **Correct results on phones.** The defects of mobile GPUs are worked around
  one by one ([#975](https://github.com/musetric/musetric/issues/975)), and
  no check yet follows a step from the original model to the result on a
  phone ([#972](https://github.com/musetric/musetric/issues/972)).
- **Processing that fits the device.** macOS restarts processing in a loop
  ([#1052](https://github.com/musetric/musetric/issues/1052)), and processing
  must become several times faster without losing quality
  ([#1080](https://github.com/musetric/musetric/issues/1080)) while the phone
  stays responsive
  ([#957](https://github.com/musetric/musetric/issues/957)) and within its
  memory ([#958](https://github.com/musetric/musetric/issues/958)).
- **The release itself.** No build has been published, installed and updated
  yet ([#1100](https://github.com/musetric/musetric/issues/1100)), the macOS
  build is not signed
  ([#1101](https://github.com/musetric/musetric/issues/1101)), no store
  offers a closed test of the app yet
  ([#1208](https://github.com/musetric/musetric/issues/1208)), and the site
  does not offer the app yet
  ([#1235](https://github.com/musetric/musetric/issues/1235)).

## Where it goes

- **The trainer** leads an amateur the way a teacher does, through the
  spectrogram ([#1131](https://github.com/musetric/musetric/issues/1131)). It
  finds the hard phrases of a song, shows the one place where the student
  sang differently from the singer, the two side by side, lets the student
  hear it, and has them sing exactly that phrase again. A concept of the
  picture, such as pitch, timing, breath, gestures or vibrato, is explained
  the first time it appears in the student's singing. It never gives a score,
  a percentage or a similarity in place of the picture and an action, and
  says nothing of the singing while the student sings: an amateur cannot judge
  their own singing, and neither a raw picture nor a number says what to
  change, while one explained goal on a short piece does. Only what is wrong
  with a setting is said at once, such as the octave of the notes.
- **The browser version is the site**
  ([#1115](https://github.com/musetric/musetric/issues/1115)): a visitor tries
  Musetric with nothing installed and no server that receives the song.
  Musetric's packages are published to npm as libraries of algorithms and
  inference, without the DOM, and the site builds its own pages on them; the
  first is `@musetric/ai`, which carries the code of the packages it runs on,
  so that they are not published one by one. What the host does for a model
  step and the site needs is done in TypeScript in that package, and audio
  itself runs the Rust of `@musetric/dsp`.
- **Separation of its own**: Musetric's separation models are to be learned
  from scratch, on mixes the work builds from openly licensed sounds recorded
  apart, so that every stem of a training or test mix is known exactly and is
  a stem as Musetric means it, and the weights owe nothing to models whose
  training data is unknown. The owner's ear on real songs decides, not a
  public benchmark; the student of Duality and KARA 2 stays in the product
  until a model learned this way wins by ear
  ([practices/models.md](practices/models.md)). The stems, the road and its
  state: [musetric/musetric#2485](https://github.com/musetric/musetric/issues/2485).

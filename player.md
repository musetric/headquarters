# The player and its cursor

How the song's position is shown and moved: the cursor, every view that
follows the song, and every gesture of the project page. What this page states is
required of the code ([about.md](about.md#where-the-truth-is)); a change to
the cursor, to playback, to a gesture or to a view that follows the song
starts here. The details and the measurements are in the issues it links,
above all epic
[musetric/musetric#1201](https://github.com/musetric/musetric/issues/1201).
Every statement is required of both audio engines of
[product.md](product.md#how-it-is-built), the native one of the apps and the
browser's, and `packages/measure` checks either through their one protocol
([musetric/musetric#1430](https://github.com/musetric/musetric/issues/1430)).

## One moment, the one the user hears

- **Every view shows the same moment, from one source.** The spectrogram and
  its notes, the cursor line, the time ruler, the chords, the lyrics, the
  tracks, the progress bar and the time show the moment the user hears now,
  in every screen frame. Two views never disagree; only what a view rounds
  for reading differs, such as the time to the second
  ([#1059](https://github.com/musetric/musetric/issues/1059),
  [#1369](https://github.com/musetric/musetric/issues/1369)).
- **A frame behind in a fast swipe is accepted.** The spectrogram's worker
  spends more than a screen frame on the GPU, so in a fast swipe of the
  progress bar its picture may reach the screen one frame after the ruler; in
  normal playback that frame is about 8 ms of song and cannot be seen
  ([#1426](https://github.com/musetric/musetric/issues/1426)).
- **Sound and picture stay in sync.** The output's delay, on Bluetooth up to
  about 0.4 s, cannot be changed, so the picture waits for the sound instead
  of running ahead of it. After a calibration the cursor is within 5 ms of
  what is heard ([#1072](https://github.com/musetric/musetric/issues/1072)).
  In Safari the site can measure the delays of the output and the microphone
  only together: a take is placed right, but the cursor runs ahead of the
  sound by what Safari does not report of the output's delay, about 10 ms on
  a Mac's loudspeakers and wired headphones and not measured on Bluetooth or
  an iPhone ([#1658](https://github.com/musetric/musetric/pull/1658)).
  A press on "Calibrate" stops a song that plays, so only the clicks sound.
  A delay belongs to one pair of output and microphone, so
  [a change of either](#when-the-output-or-the-microphone-changes) ends its
  calibration. Once kept, it is let go when the output's delay
  has stayed more than 30 ms away from it for 3 s: that can be the only sign
  that another output took over, while Chrome can also tell a wrong delay for a
  moment. Record then looks at the delay once more before it asks for a new
  calibration ([#2198](https://github.com/musetric/musetric/issues/2198)).
- **The delay is heard and not only told.** After a calibration its five clicks
  sound once more by themselves, the very clicks it was made with, together
  with what the microphone recorded during them, laid earlier by the delay
  that was found: where the delay is made up for, each pair is one click. A
  hand sets the delay by the same row: it pulls in silence, hears the row from
  its beginning as it lets go, and pulls on until the pairs are one. Play
  sounds the row again and Stop ends it; nothing goes round by itself. The
  next takes move with the picture. A calibration that is not sure hands over
  what it heard, for the hand to finish. What the microphone recorded goes
  with the window: only the distance of the pairs is kept on the device, and a
  window opened later sounds the clicks with a copy of their own at that
  distance ([#2040](https://github.com/musetric/musetric/issues/2040)).
- **While playing, the cursor never steps back** except at a seek or a loop's
  turn, and never stands still unless the user holds it, the player waits for
  missing audio, or the output is silent for a moment, as while another one
  takes over: the cursor waits for the sound
  ([#1789](https://github.com/musetric/musetric/issues/1789)).

## Play and Stop

- **Play:** the picture stands still where it is until the sound is heard,
  then moves at the song's speed: no creeping ahead, no jump back
  ([#1060](https://github.com/musetric/musetric/issues/1060),
  [#1414](https://github.com/musetric/musetric/issues/1414)).
- **Stop:** the sound already sent to the output plays out, and the cursor
  goes on with it and stops where it ended; the next Play starts there, so no
  beat is heard twice. The sound fades out over 5 ms
  ([#1369](https://github.com/musetric/musetric/issues/1369)).
- **A song plays as loud as in other players.** The player brings every song
  to -14 LUFS, as Spotify and YouTube do, so that going from them to the app
  needs no turn of the volume; a quiet song is raised no further than its peaks
  allow ([#1581](https://github.com/musetric/musetric/issues/1581)).
- **No command is lost.** A Play, a Stop or a Record pressed while another
  command prepares runs after it, in order; a Stop while a take arms cancels
  the take ([#1371](https://github.com/musetric/musetric/issues/1371)).
- **After a failure of the audio thread** the player stands at the same
  position, and a notice over the page, which the user can close, says so and
  holds a Play of its own; nothing plays by itself. The first press of Play or
  Record brings the sound back from there, without a reload of the page, and
  hides the notice. A take in progress at the failure is kept
  ([#1365](https://github.com/musetric/musetric/issues/1365)).
- **When the system takes the sound**, for a call, an alarm or another app,
  the player stops where the sound stopped and keeps a take in progress; when
  the system gives the sound back, nothing plays by itself until Play or
  Record ([#1452](https://github.com/musetric/musetric/issues/1452)).
- **When the page is left while the song plays** and the browser brings the
  same page back, by Back or Forward, the player stands where it was left, in
  every browser: nothing plays by itself, and Play or Record goes on from
  there. A leave that is called off at the browser's question is no leave: the
  page and an unkept try stay as they were
  ([#2205](https://github.com/musetric/musetric/issues/2205)).
- **The same visit of a song comes back as it was** when its page is loaded
  anew, because the system ended it, the user reloaded it or the browser did
  not keep it for Back. The place, the loop, the key, the tempo, the octave,
  the open views and the zoom are as they were, the place from the first
  picture on, and the song stands. A page that dies while the song plays comes
  back where the song last stood or was last moved by hand. The visit ends on
  the way back to the list of songs, and the next one begins at the start of
  the song, in its own key and tempo. Tries of a loop that were not kept do
  not come back ([#2263](https://github.com/musetric/musetric/issues/2263)).
- **When the connection to the host is lost** while the app is on screen, the
  page and the host both see it, and the times below count from the drop. A
  page that was hidden, or that stood with its thread blocked, could not hear
  the host meanwhile, so for it they count from the moment it runs on screen
  again ([#1823](https://github.com/musetric/musetric/pull/1823)). A
  short drop happens, so for the first 10 s playback, a take and the controls
  go on as before; a new take only cannot start without the host. At 5 s a
  warning over the page says that the connection is lost and is being
  restored. At 10 s something has gone wrong: the page stops playback and the
  take, the warning becomes an error, and Play and Record stay off until the
  connection is back. The part of the take that has not reached the host
  stays on the page, and the error says that it goes to the host once the
  connection is back. The page first asks whether the host still holds the same
  song, since another host may have another one under its number. A song that
  is gone stops playback and the take, nothing more of the take is sent, Play
  and Record stay off, and the page says that the take cannot be saved and that
  the song is no longer there
  ([#2240](https://github.com/musetric/musetric/issues/2240)). The host
  keeps the take open for a minute from the drop;
  a page that comes back within it sends the rest into the same take. After a
  minute the host closes the take with what reached it, and the page drops
  the rest: nobody waits longer for a take that will not come back, and the
  user is never kept waiting for it unseen. A page that is loaded anew or
  closed loses the rest at once, so while a page holds any part of a take that
  the host does not have, a running take included, the browser asks first in
  its own words, in the song and in the list of songs alike; Safari on the
  iPhone never does
  ([#2291](https://github.com/musetric/musetric/pull/2291)).
  When the connection comes back
  after a warning or an error, a green note says for a few seconds that it is
  restored, once the rest of the take, if there was one, has reached the
  host; if the rest could no longer reach it, because the minute was over or
  a new take had ended this one, a yellow note says for a few seconds that the
  connection is restored but the end of the take is lost. With the native
  engine the take goes to the host inside the app, so the page holds none
  of it. A drop while the app is in the background shows nothing and stops
  nothing
  ([#1437](https://github.com/musetric/musetric/pull/1437),
  [#1488](https://github.com/musetric/musetric/issues/1488),
  [#1555](https://github.com/musetric/musetric/issues/1555)).
- **Red means a take that runs.** The bar with Record and Stop and the name of
  the recording over the notes are red while the take is written; every wait
  before it, for the browser's question, for the microphone or through a loop's
  count, shows as a wait. A try of a loop is red from the loop's start on, where
  the count ends, since all that is sung from there is in the try, while its
  first sound comes through the input a moment later
  ([#2284](https://github.com/musetric/musetric/issues/2284)).
- **One take at a time in a project.** While a take is recorded, the host
  refuses a Record into the same project from any page or device and says
  that a take is in progress. A page that is left while it records, by a
  reload, another address, Back or a closed tab, ends its take itself: what
  was sung is kept, and the next Record begins at once, from any page
  ([#2190](https://github.com/musetric/musetric/issues/2190)). A take whose
  connection broke holds the project for 10 s, and a Record meanwhile is
  refused with the words that the last take is still being saved. After that
  a new Record ends it at once with what reached the host, without waiting
  out its minute, and its page then finds it ended and drops the rest. For now
  a project has one writer, as if one user worked in it at a time; several at
  once wait for a case that needs them.

### When the output or the microphone changes

A device is gone when a plug is pulled, a USB device is unplugged or Bluetooth
headphones turn off or run flat. Another one takes over while the old one is
still there when it is chosen by hand, in the app or in the system, or by the
system as headphones are plugged in. Whatever runs answers by one table, in
every engine and on every platform
([#1683](https://github.com/musetric/musetric/issues/1683),
[#2443](https://github.com/musetric/musetric/issues/2443)):

| What runs | The output is gone | Another output takes over | The microphone is gone or another takes over |
| --- | --- | --- | --- |
| The song, a loop | stops where the sound stopped | goes on in the new output | goes on |
| A take, a loop's try | stops and is kept up to there | stops and is kept up to there | stops and is kept up to there |
| A calibration, the clicks that check it | stops, nothing is kept | stops, nothing is kept | stops, nothing is kept |

- **What only plays stops for a loss alone.** A song that goes on from the
  speakers after the headphones come off is heard by the people around, so no
  sound reaches another output in its place, and the next Play plays on the one
  that is the default then. To an output that takes over the sound moves at
  once, silent no longer than opening it takes.
- **What hears the singer or measures belongs to one pair** of output and
  microphone. A take is laid against the song by the delay of its pair, and
  would land partly out of time over two; a number measured over two is of
  neither. A try is kept from its first sound on, also where
  [a Stop](#loops-tempo-and-the-screen) at that moment would drop it, since
  the singer did not choose the moment.
- **A calibration that was broken shows nothing as found.** Both windows then
  stand alike: no number, no picture of a pair that met, one line that says
  what to do, the left button does it again, where the new pair can be
  calibrated at all, and the right one is the way aside.
  What was known of the new pair stays kept and holds once the window is left.
- **One notice tells every stop**: which device changed, what became of what ran
  and, where something was sung, whether it is kept. It comes as the line and
  does not open by itself. Where nothing stopped there is none, so a plug pulled
  at rest leaves no trace. The song and the take begin again by its button; a
  calibration by the button of its window, so there the notice has none. That of
  the song or of a calibration leaves by its cross or as soon as anything
  starts, a Play too, since that is the answer to it. That of a take or a try
  stays through Play, pressed to hear what is kept, until its cross, its button
  or the next recording. If the song played after it is stopped too, the newer
  notice takes its place.
- **A run that only begins answers as one that runs**: while the microphone
  opens, while the output wakes, in the count before a try. Nothing of it is
  kept. Between two tries only the song runs.
- **One pull is one change.** The system can tell it twice, by a word of its own
  and by the lost sound, in either order and up to a second apart. The second
  word stops no song: a Play pressed in between plays on. A headset that is
  both output and microphone is one stop and one notice too.
- **["Hear yourself"](#the-singers-own-voice) is not a run.** It sounds only
  where its own rule allows, so it falls silent at once with its headphones, and
  that alone is not told as a stop.
- **A device that fails is no change.** A microphone that falls silent, an
  access that is taken away and an output that breaks while it stays the same
  one keep their own words.
- **Where a browser hides its outputs**, the table has a limit that no page can
  lift. Chrome hides them until the microphone is allowed, and Safari on a Mac
  until it is open
  ([#1999](https://github.com/musetric/musetric/issues/1999#issuecomment-7981247459));
  whether Safari on an iPhone names them then is not checked. The page sees
  only that the sound stood for a moment, and an output that is gone, one that
  gave way to another and a busy computer all look like that. A song stops at
  such a moment, so it may stop as well when another output was only chosen by
  hand: Play brings it back. An output that goes right after a Play, before its
  first sound, looks like a slow start, so the song may begin on the next one.
  Where the outputs stay hidden during a take, the take goes on, perhaps over
  another output and with no notice. And what the browser still holds in its
  own buffer may sound on the next output, about a tenth of a second, though
  the page is silent from the first moment after the change. The apps have no
  such limit: the native engine asks the system
  ([#1732](https://github.com/musetric/musetric/pull/1732),
  [#1763](https://github.com/musetric/musetric/pull/1763),
  [#1683](https://github.com/musetric/musetric/issues/1683)).

## The voice's level

- **A take is wanted 2 dB over the song's singer.** By the measure both would
  be as loud at 0 dB, and by ear a voice that stood there was too quiet, on two
  phones. So everything measures from this one goal: the calibration and what it
  plays back, the words while singing and after a take, and "Fix loudness". The
  app calls a voice at the goal as loud as the singer. The microphone has one
  number, its gain in dB, from -20 to +45. The window that sets it and the
  audio settings show that number and say beside it how far the voice stands
  from the singer: "+17 dB, as loud as the singer"
  ([#2372](https://github.com/musetric/musetric/issues/2372)). In a song with
  no singer the goal is 2 dB over -16.5 LUFS, where a singer usually stands
  against a song at -14 LUFS, and the words say "usual" instead. A number that a
  microphone got before the goal was raised keeps its gain until the next
  calibration or "Fix loudness".
- **What is kept is the microphone's, not the song's**: how loud the voice
  comes in where the singer is as loud as in the whole song, and how far from
  the goal it is wanted. The gain is what lies between that and the singer
  of the open song, so a song with a quiet singer gets quiet takes without a
  new calibration: the number moves with the song, the distance stays, and the
  words after a take measure from it.
- **One handle in one window.** Singing turns it, a hand turns it at any time,
  and what was sung goes round and round while it turns, so the volume is set
  by the ear. A mark on its rail stands at the goal; a voice too quiet or too
  loud for the rail leaves the mark at its end, and the words say what is
  missing. From the top: the handle with its number, the waves of the singer and
  the own voice on each other, the words of the whole song, the sentence that
  says how it stands, the line of the song with Play on its right, where it also
  stands in the window of the timing, and the two buttons. On a wide screen the
  handle, the sentence, the line of the song and the buttons stand beside the
  waves and the words. The handle is the one of the timing: a slow drag is finer
  than a quick one, and the arrow keys turn it by one step.
- **It is found by singing whole lines of the song**, from the one at the
  cursor, as many as hold 8 s in which the singer sings, so a pause does not
  count; a press on another line, or on the line of the song, takes the piece
  there. The mark and the handle go to where the voice was heard so far, from
  the first sung notes on, so the own wave stands in the picture after a
  second or two wherever the microphone stood before. One voice gives one
  number, whatever stood. The code that speaks after a take compares the voice
  with the singer for both that and the number at the end, so none of the
  three disagree.
- **A hand holds the handle until the next singing.** The handle rides on the
  mark until a hand takes it off. It rides again once it is put back on it, and
  from the press on "Sing again" on, so a calibration sets the number wherever
  the hand had left it. Turned while one sings it stays where it is and the
  mark goes on under it. A singing that finds nothing leaves the handle where
  the hand had put it. Turned before anybody sang it is a guess, which counts
  once the window is left by its left button. Nothing is known then of how loud
  the voice comes in, so the words after a take measure from the goal alone.
- **The wave runs under a cursor that stands**, from the first sound of the
  count on. The start of the piece is a red line that comes nearer with the
  figure of the count beside it, a 3 while the microphone opens. The cursor is
  white until the line reaches it and red while the voice is recorded. When the
  singing ends, or is stopped in the count, the picture opens to the whole
  piece. With reduced motion the whole piece stands, its 3 s of the count in
  front, and the cursor goes through it.
- **The words follow the song from its first sound on**, in the count, in the
  piece and in its Play, [as the lyrics do](#the-lyrics). The line sung is in
  view, in the count too, and the first line of the piece where nobody sings in
  the count.
- **The lines are a try that is kept nowhere.** The loop, its tries, the mixer,
  the tempo and the place in the song are set aside while the window is open
  and come back as they were, so they are sung at the song's own tempo. While
  they are sung the microphone stands at 10 dB at the most, so the take's
  limiter hides neither how loud the voice is nor an overload. It is set at
  once and heard at once, at the level the next take will have but at most
  12 dB over the goal: together with the singer, alone, or the singer alone,
  by the speakers of the mixer beside the two names, never both off.
- **Nothing that is heard ends the singing.** It ends with the piece, with Stop,
  with the window, or
  [with a change of the device](#when-the-output-or-the-microphone-changes).
  When no voice
  is heard while the singer sings for 5 s, the sentence says whether it is
  silence or noise, asks at silence whether it is the right microphone, and
  goes as soon as the voice is there.
- **What was sung gives a number**, also a second of it, an even voice, a noisy
  room or an overloaded microphone: the number is set, what was sung goes
  round at it, and the sentence adds one advice at most, for the first of
  these that holds: hold it further away, the room is loud, it was little
  singing. "Sing again" is an offer. Only where there was no voice at all is
  nothing set, and what stood and was sung before stays. A voice that would
  need more than the most the handle gives is none: it is the singer out of
  open headphones. The log of the device notes how a singing ended, how many
  seconds were heard, what stood before and what was found.
- **On a device's own speaker it is the same window**, and what was sung goes
  round there too. The microphone hears the song with the voice, so the engine
  takes the song out of the try before anything reads it, as it does from a
  take: the number, the wave and what is heard come from what is left. The
  window says so for the one or two seconds it lasts. While one sings the song
  is still in what is heard, so the own wave is not drawn, the handle stays
  where it is and nothing is said about a voice that is not heard.
- **Where there are no lines the window hears the voice alone**: a song without
  words or without a singer goes on from the cursor, the room is heard for
  1.5 s while the user stays silent, then 8 s of singing.
- **Record asks for a microphone not set yet**, as it asks for the timing of
  an output: when both are due the timing comes first, and the end of the last
  one starts the take. Closed at any step, nothing is recorded, and the next
  Record asks again. The mark on Record stands while either is missing and
  says which; a timing that was kept and only waits for its output to sound is
  not missing. Nobody is locked out: a browser on the device's own speaker,
  where the volume cannot be found, neither marks it nor asks for it, and a
  window that is open when the headphones go still has its handle
  ([#2264](https://github.com/musetric/musetric/issues/2264)).
- **The first calibration can be walked again** for a check: five presses in a
  row on the title "Audio settings" forget the timing of every output and the
  volume of every microphone, and one green line says so. Then all is as on a
  first start, whichever device is chosen: the marks, the question of Record
  and the words that are told once. Nothing in the app hints at it.
- **One calibration leads on to the missing one from every door**: opened from
  the settings or from a notice too, each says "1 of 2" while the other is
  missing and goes on to it with "Next", in either order. The second ends with
  "Done" when no take was asked for and with the start of the take when it was.
  The cross leaves everything as it is. Every way to a take, the button, the
  key, a loop's try and "Sing it again", passes the same question, also after a
  change of the microphone or the output
  ([#2281](https://github.com/musetric/musetric/issues/2281)).
- **In both windows the left button is the next step, always at one place, and
  the right one is the way aside.** With nothing found the left one calibrates
  or lets one sing, and the right one, "Skip", goes on without it wherever that
  is allowed. While it runs there is only Stop, on the left. Once there is a
  number, found or set by hand, the left one goes on, and the right one does it
  again. After a take that can be moved the left one moves it and the right one
  leaves it. The left one can change its meaning under a finger, for a
  calibration ends by itself: a press that began before the change, or within
  half a second after it, does nothing
  ([#2040](https://github.com/musetric/musetric/issues/2040)).
- **Until it is set** a microphone stands at 0 dB, or at +18 dB when it is an
  Android phone's own, about where ordinary singing into a phone sets it, so
  that the peaks of ordinary singing stay under the take's full scale.
- **One gain for a whole take**, so the dynamics stay as sung
  ([principles.md](principles.md)). A take is written 12 dB under its level
  and sounds 12 dB up, so singing up to about 10 dB louder than in the
  calibration never reaches the take's limiter. Louder singing is held under
  full scale by it, in both engines and on every route: a peak over -1 dBFS
  is taken down at once and let go over 50 ms, never clipped.
- **It is found in both engines and on every platform, wherever the voice
  can be told from the song.** Headphones of any kind allow it. On a device's
  own speaker with its own microphone, an engine that marks a take there takes
  the song out here as well
  ([#1897](https://github.com/musetric/musetric/issues/1897)): beside what the
  microphone hears it keeps the song as the speaker played it, and when the
  singing ends it takes the song out as it does from a take, then reads the
  room and the voice on what is left. The window says it is measuring meanwhile.
  On a phone's takes, a voice from 10 dB under the song to 10 dB over it reads
  within about 1 dB of the same voice without the song, where the song left in
  would hide the voice or raise its level by 2 to 3 dB. That is the native
  engine on every system. In the browser engine a built-in speaker with a
  built-in microphone refuses the step before it starts, since the microphone
  hears the song louder than a voice; what was found in headphones still
  applies to takes on the speaker.
- **Everything that plays or judges the voice starts from that gain**: the
  take, the input level in the audio settings, with a mark where the usual
  singing reaches, and the voice in the headphones.

### What is said after a take

- **After a take the app says what the ear would tell too late**: that the
  microphone was overloaded, that it heard nobody, that the take stands far
  aside from the singer, that the whole of it lies late or early, that it is
  evenly a little aside, or that its loudness moves. A take that stands well
  gets no words. A word says what is off and offers a press; nothing changes
  before it.
- **At most one word after a take**, the first that applies: an overload, no
  voice, 8 dB or more aside, a steady shift of 120 ms or more, an even
  difference, a loudness that moves by more than 4 dB along the take. It is a
  [notice](principles.md). In a loop nothing speaks between the tries, only once
  they have stopped.
- **An even difference is told outside a band**: from 3.5 dB under the goal,
  which is 1.5 dB under the singer, and from 1.5 dB over it. A take is often sung
  a little quieter than the calibration was, and between the singer and the goal
  nothing is wrong. The word names the whole way to the goal, and its button goes
  there.
- **The word stays until the next recording.** Play, Stop and Pause leave it
  where it is, folded into a line, since the ear checks it while the take
  plays. Only a new recording, its own buttons and its cross take it away.
- **The offer to shift the notes by an octave goes first.** While it stands, the
  word waits, and comes once the offer is answered, closed or gone. A Record
  that comes before that takes the word away unsaid, and the next take may say it
  ([#2024](https://github.com/musetric/musetric/issues/2024)).
- **The same is not said twice.** A word about the same difference is not
  repeated after the next take, and the even difference and the moving loudness
  are told once in a song; it is news again when it differs by 2 dB or more, a
  shift by 50 ms or more, or after a calibration. Only 8 dB or more aside is
  told after each take, so that what was said while singing does not go at Stop.
- **A take put right is told in one green line** without a button: that the
  last take now sits in time, or that it now has the right loudness, and the
  microphone too when it moved with it. The line goes by itself after 6
  seconds. There is no Undo: a correction follows a number that was found, and
  another calibration finds another.
- **A take too loud or too quiet is put right by one press, "Fix loudness"**,
  the same ordinary button on the left whatever the number: the take gets one
  gain, its sound stays as recorded, and the microphone moves by the same
  number for the next takes, as far as its handle goes. From 8 dB aside a text
  button on the right offers to calibrate instead: the take gets the same gain,
  and the window opens as though the microphone was never set, with its first
  button on the left again; closed by its cross it leaves the microphone as it
  was. Only the singer knows whether they sang quieter on purpose, so nothing
  is changed before a press. If the take cannot be changed, the microphone is
  not changed either, and with another microphone than the one sung into only
  the take is. Under 8 dB aside the words come at 10 s or more sung together
  and while the microphone's gain stays within its limits
  ([#2045](https://github.com/musetric/musetric/issues/2045)).
- **The take is compared with the singer block by block.** Both are read in
  blocks of 100 ms, as they sound at 100 % in the mix, and compared where both
  sing. The room is found in the singer's pauses, so no silence is asked for;
  where there are none, or a voice is so even that it hardly stands over its
  own quietest moments, it is known for a voice by rising and falling with the
  singer. A knock on the microphone is left out. Less than 4 s sung together say
  nothing. A take on a device's own speaker holds the song, so only an
  overload is said of it.
- **An overload is a sound cut at the microphone's full scale**, before any
  gain of ours, in at least three blocks of 100 ms within 10 s. No volume
  repairs it, so the words are to hold the microphone further away. With a
  gain over 11 dB the take's limiter hides it; such a voice is told to be far
  too loud, and after that calibration an overload is seen again.
- **While singing only what spoils the take is said**, and the take goes on:
  an overload, or a voice at least 10 dB aside over the last 30 s, heard so
  twice, a second apart. Anything smaller waits for the end of the take. The
  words go by themselves once the singer has mended it: when the voice is under
  8 dB aside, or under 6 dB over the last 10 s. What was closed or pressed
  while singing is not said again after that take. In a loop the tries are sung
  without a word
  ([#2045](https://github.com/musetric/musetric/issues/2045)).
- **A voice aside has the same words and buttons while singing as after the
  take**, in the same place, so a Stop changes nothing on the screen. "Fix
  loudness" lets the take go on: once it has ended, the whole of it is measured
  and put right by that number, and the microphone with it, for the next take.
  "Calibrate" ends the take, keeps it, puts it right and opens the window. An
  overload has one line and one button, "Stop and calibrate", since no gain
  mends it
  ([#2045](https://github.com/musetric/musetric/issues/2045)).
- **Late or early is said only of a whole take that keeps one shift.** The
  sound cannot tell an output that plays late from a singer who follows the
  singer of the song, so the words name neither: before the output is
  calibrated they offer the calibration, after it they say that it may simply
  be a way of singing. A take that wanders, is short or is not sure is not
  spoken of. Once a calibration has found the same number again, the shift is
  the singer's own, and it is not said again for that output
  ([#2168](https://github.com/musetric/musetric/issues/2168)).
- **A calibration opened from these words offers to move the take that showed
  the shift**, by the difference of the two numbers of the output and not by
  what was heard in the take. It moves at the press and its sound is not
  touched. Every other take stays where it is
  ([#2130](https://github.com/musetric/musetric/issues/2130)).

## The singer's own voice

- **The voice in the headphones** is in the apps on Android and iOS. It is
  offered only where the time from the microphone to the ear is at most
  60 ms, 10 ms the goal. Up to 30 ms the app says nothing of it; over that it
  says that the voice comes a little late, and by how much. Where no
  calibration has measured the output, the number holds what calibrations
  found on that kind of path, so that it does not say too little
  ([#1430](https://github.com/musetric/musetric/issues/1430)). Only wired and
  USB headphones reach it: Bluetooth is refused, since the app cannot learn
  its delay, and the speaker always, since the voice would howl. A USB
  interface may drive speakers as well, so the app asks once whether the
  headphones are on
  ([#1496](https://github.com/musetric/musetric/issues/1496)), and the voice
  must not howl there either
  ([#1672](https://github.com/musetric/musetric/issues/1672)).
- **"Hear yourself" in the mixer is its one control**, after the tracks and
  past a divider, since the voice is in no take and no export
  ([#2038](https://github.com/musetric/musetric/issues/2038)). It stands only
  where the voice can be heard. 0 % closes the microphone and more opens it,
  so there is no switch. It stands at 0 % each time the app starts, so nothing
  opens the microphone by itself, and its icon brings the last volume back,
  100 % the first time. When the headphones are unplugged the voice is silent
  at once, and it comes back with the next ones that can carry it. A voice
  that comes too late leaves the mixer. A stall of the phone makes it late for
  a moment, so it counts as too late only when it stays so for 2 s; till then it
  is silent, and nothing is said
  ([#2469](https://github.com/musetric/musetric/issues/2469)). It is tried anew
  after a calibration, with another microphone or output, or by "Try again" in
  its notice and in the audio settings.
- **The voice belongs to the app in front, as a take does.** When the app leaves
  the screen or the phone is locked, the voice falls silent and its microphone
  closes, with no notice, and the song plays and stops from the system's player
  as if there were no voice. On iOS the input stays on while the song plays on,
  until its next pause, since closing it would break the sound off for a moment;
  what it gives is dropped. When the app is back, the voice comes back by itself
  at its volume, if headphones that can carry it are still there. What only
  covers the app, such as a shade, a Control Center or a system prompt, is no
  leaving; where the system itself puts the app into the background for it, it
  is one. On iOS the voice also waits under what covers the app while the song
  stands, so that the system's player shows Play; while the song plays, it goes
  on.
- **The app says what to connect and what it gives, never what is wrong**
  ([#2039](https://github.com/musetric/musetric/issues/2039)). One line in the
  audio settings says it: under the output, or under the microphone when it is
  about the microphone or about both. On a computer and in a browser it names
  the apps on Android and iOS. The first wired or USB headphones bring one
  notice, once ever: it never comes while the song plays or a take is recorded,
  and never after the singer has turned the voice on.
- **The apps on Windows and macOS do not play the voice, and say so.** On
  Windows it would come too late: the system's mixer and the driver take
  longer than the limit on every output measured
  ([#1775](https://github.com/musetric/musetric/issues/1775)). On a Mac the
  way out of the speakers and back in takes about 50 ms, 31 ms of it the
  built-in microphone
  ([#1498](https://github.com/musetric/musetric/issues/1498#issuecomment-7354254111));
  whether the voice in wired headphones fits the limit is not measured there.
  The app does not take a device away from other programs to play the voice
  sooner.
- **The voice stays as it was sung**, with no correction of its pitch and with
  a reverb the singer chooses: Room, Plate or Hall, from 0 to 100 %, Room at
  40 % at first ([#2051](https://github.com/musetric/musetric/issues/2051)).
  The reverb sounds in the headphones only; the take is recorded dry, and the
  control says so ([#1496](https://github.com/musetric/musetric/issues/1496)).
- **Only the native engine monitors**, since only it hears the microphone and
  plays in one callback; the browser says plainly that it cannot.
- **The voice in the headphones holds the take's level**
  ([The voice's level](#the-voices-level)) and has one volume, "Hear
  yourself" in the mix, 0 to 150 %. 100 % is 5 dB over the take's level, as was
  found by ear on two phones: a louder voice drowns the song. 150 % is 3.5 dB
  more. At full scale the engine lowers the song and the voice together, and the
  louder the voice, the more often this happens. So over 100 % the volume mostly
  gives more of the voice than of the song, and its bar warns there
  ([#2036](https://github.com/musetric/musetric/issues/2036)).

## A take on the speaker

- **A take sung on a device's own speaker into its own microphone has the song
  taken out** ([#1897](https://github.com/musetric/musetric/issues/1897)). The
  native engine marks such a take when it starts: the song plays on the
  built-in speaker of an Android phone, an iPhone or an iPad, a Windows laptop
  or a Mac, and the same device's built-in microphone records. Windows tells
  both by their endpoints: of the speaker's or the microphone's form, on no
  USB, Bluetooth or software bus, with every jack of the connector wired
  inside the device. macOS tells both by the device: on the built-in
  transport, with the internal speaker or the internal microphone as its
  source, so headphones in the Mac's own jack, which the same device plays
  through, are not built in, and a move of the device to another source ends
  the take. iOS tells both by the route: its Speaker port and its built-in
  microphone; the receiver at the ear, headphones, Bluetooth, USB, AirPlay and
  a car are not. A headphone jack, an audio interface and a maker's software
  device are not built in, and the page's lists of devices read the same
  kinds, so the page and the engine agree. A change of output or
  microphone ends a take, so one sung half on the speaker and half in
  headphones becomes two takes, and only the one on the speaker is marked.
  Beside each run of a marked take the engine keeps the song as the speaker
  played it, frame for frame: the mix, the tempo, the key and the metronome as
  they sounded, a lead turned down in the middle included.
- **The host takes the song out after it saves the take.** The take is
  saved as it was sung and shows at once, as any take: a Record, a seek or
  another take never waits for the cleaning. In the background the host first
  finds where the song it kept sits in what the microphone heard, so that a
  song kept as much as 300 ms late or 50 ms early is still taken out. Then, per
  frequency, it fits the path from what the speaker played to what the
  microphone heard, learns it where the voice pauses or sounds under the song,
  follows it as the phone moves, and subtracts it. Nothing is taken from the
  voice itself ([principles.md](principles.md)). The fit starts from the path
  the host kept from the last run it cleaned in the recording, turned to where
  the song sits now, so that a voice that never leaves the song alone does not
  hide the path. A first fit without it checks it, part by part: where the
  song through the kept path differs from what that fit found, as it does
  through the path of another device, that part is cleaned as if there were
  none. Each cleaned run leaves its path beside the recording for the next.
  The cleaning runs below the app's normal priority and, while the song plays
  or a take records, on at most half the
  cores, so that the sound and the views keep their time; with the player idle
  it takes every core but one. Then the cleaned run takes the place of
  the run as it was sung, and the take's waves and spectrogram follow. A part
  that a later take covered in the meantime keeps the later take. The pieces of
  the recording hold the cleaned run, and the run as it was sung is kept beside
  them, so a cleaning that did not end, for example when the app was killed,
  runs again when the app starts.
- **A loop's try sung there is cleaned once it is kept**
  ([#2033](https://github.com/musetric/musetric/issues/2033)). The engine
  keeps the song beside the try as beside a run, and a kept try takes it into
  the recording, where the host cleans it as any take. Until then the try is
  heard as it was sung, with the song in it; a try that is not kept takes its
  song with it.
- **What is left.** On an Android phone the song falls about 19 dB, as far
  as the noise of the room and the microphone; of what stands over that noise
  about 30 dB goes, with a voice anywhere from 10 dB under the song to 20 dB
  over it. Under a voice that never pauses and copies the lead's own sound the
  song falls only 5 to 16 dB in the first run of a recording, since nothing
  tells the two apart; with the path of an earlier run on the same phone about
  26 dB of it goes there as well. On an iPhone, an iPad and a Mac it is not
  measured yet.
- **Only the native engine does it**, since only it keeps what it played. The
  browser engine records the song in the microphone as it hears it.
- **A change of the volume during the take is followed.** The phone applies
  its volume after the engine, and the fit cannot tell a step of the song from
  the voice. So on Android the engine hears of each change of the media volume
  from the system, reads its level in decibels on the output it plays on, and
  turns the song it keeps beside the take by that gain, from the frame where
  the speaker sounds it, over a ramp as short as the system's. The system tells
  of a change some 40 ms before the speaker sounds it, on the next cycle of its
  mixer, so the engine places the change at a fixed lead over the frames it has
  written when it hears of it, within about 10 ms of where it sounds. The
  calibration page shows the volume from the same news of the system, the
  moment a button is pressed. On Windows the engine follows the endpoint
  volume of the built-in speakers in decibels, silence where muted. A laptop's
  codec turns its volume in its hardware, so the change sounds at the frame
  the speaker plays when the system tells of it, within about 6 ms, some 40 ms
  behind the frames written; the engine places it there. On macOS the engine
  must follow the volume of each built-in output in decibels, with silence
  when muted. To apply a change to the song it keeps, the engine needs both
  the level the app reads and the frame at which the speaker changes volume.
  That frame is still unknown on macOS and iOS, as is the volume curve in
  decibels on iOS ([#1897](https://github.com/musetric/musetric/issues/1897)).
  Changing the volume during a take on a Mac, an iPhone or an iPad can
  therefore leave more of the song in it. The first take of a visit whose song
  reaches the microphone brings a tip: keep the volume low. Both engines show
  it, since both record the song the microphone hears.

## Input comes before playback

Any input of the user has a higher priority than playback. A finger and the
mouse do on each view what this section states, and nothing more.

- **A press on a control stays in the control.** A button, a menu or a switch
  that lies over a view, such as the recording picker, the lanes of the
  spectrum, Chords and Loop, takes the press whole: the view under it neither
  stops the song, nor moves, nor seeks
  ([#1421](https://github.com/musetric/musetric/issues/1421)).
- **A press on a view stops the song where it is**: on the spectrogram, the
  tracks, the progress bar or the cursor line, from the touch on, with no drag
  needed. The user stops to think, holds, and moves the song where they want.
  The sound already in the output does not hold the picture back: the views
  follow the press at once
  ([#1323](https://github.com/musetric/musetric/issues/1323)).
- **While a press holds or drags, every view shows the moment under it at
  once**, the picture included, and nothing sounds. A flick goes on with
  inertia in silence. When the press lets go, or the inertia stops, the song
  seeks once and plays on from the moment shown
  ([#1414](https://github.com/musetric/musetric/issues/1414)).
- **While the views glide, Play and Stop only switch whether the song
  plays.** A press of the button, Space or a media key counts at once, every
  time, and the button shows the new state
  ([#1876](https://github.com/musetric/musetric/issues/1876)). The glide runs
  to its end with the length and the path it has with no press; only another
  seek of the user ends it early: a press on a view, the progress bar or a key
  that seeks. After Play nothing sounds until the glide ends, and then the
  song sounds from the moment where the glide stopped. After Stop the song
  stays stopped where the glide stops.
- **A command acts once and holds nothing**: a key, the wheel or a button.
  Space plays and stops, the arrows seek 5 s back or ahead, and in a loop the
  arrows with Shift take it to the line before or after.
- **During a take** the user may still hold, drag and seek: the take keeps
  what was sung before the hold, records nothing while held and goes on at
  the release; a seek drops a loop's try in progress
  ([#1034](https://github.com/musetric/musetric/issues/1034),
  [#1554](https://github.com/musetric/musetric/pull/1554)).
- **A loop's try is ended by a command alone.** From its count on, a press, a
  drag and the wheel do nothing on the picture, the tracks and the progress
  bar. A press on a word or on the number of a try does nothing either, nor
  does the key of that number, and the lyrics can still be scrolled. The
  buttons on the picture are gone or quiet meanwhile, and the picture answers a
  press with what ends the try. So a hand that brushes the screen loses no try
  ([#2324](https://github.com/musetric/musetric/issues/2324),
  [#2345](https://github.com/musetric/musetric/issues/2345)).
- **A take joins without a click**
  ([#1662](https://github.com/musetric/musetric/issues/1662)). Of the voice
  sung after a press, the take keeps up to half a period past where the voice
  before the press lay, at most 6.3 ms, then crosses over 5.3 ms into the
  voice sung after the release, at the lag where the two match. So the voice
  after a release lies within half a period of where it was sung, and presses
  in a row do not add their shifts up. At a seek the voice fades out and in
  over 5.3 ms, and a take fades in over its first 5.3 ms and out over its last.
- **The voice moves only into phase with the same note**, at a release and
  where a take lands: both sounds repeat at one period there, of 79 Hz or
  higher. In a pause, in the noise of a room and over another note it stays
  where it was sung: a take moved without need is out of time to its end, and
  a join out of phase is a dip of a few milliseconds
  ([#1768](https://github.com/musetric/musetric/issues/1768)).
- **A take crosses into the audio it lands on**, after a drag back under a
  press or when it begins over an earlier take: the earlier audio lies under
  the new voice's fade-in and fade-out, with weights that add up to one, so
  the voice neither cuts in at full level nor falls toward silence. Where it
  lands on the same note, the voice moves by at most half a period into phase
  with the audio under it, so a held note keeps its level there; the runs that
  go on from it move with it, and the releases after it keep the voice within
  half a period of where it was sung
  ([#1666](https://github.com/musetric/musetric/issues/1666)). A loop's try
  is not moved: it is kept where it was sung, as it sounded when it was
  chosen. Where the voice ends inside earlier audio, at a stop or a press,
  its end is not aligned, since that would move the earlier audio, which a
  take never rewrites: where the two voices meet out of phase there, a dip
  over one period is left.

### The spectrogram only moves

In Notes and in Spectrum alike, and for a finger and the mouse alike, the
song's moment is the one under the cursor line, and only moving the picture
moves it
([#1421](https://github.com/musetric/musetric/issues/1421)).

- **A drag moves the picture**: along time it moves the song under the line,
  across it looks aside at higher or lower pitches, and a flick goes on with
  inertia.
- **One finger looks aside, two fingers choose.** A finger drifts by chance
  and two do not. So a drag across the pitches comes back 5 s after the user's
  last touch, while the song plays or records, as the lyrics do, and at once
  by "Back to the voice" in Notes. A seek brings it back too, and a stopped
  song moves nothing by itself
  ([#2021](https://github.com/musetric/musetric/issues/2021)).
- **A tap or a click seeks nowhere.** It stops the song while it presses, and
  the song plays on from where it stood.
- **A pinch zooms**: time around the cursor line, so the moment under the line
  stays, and pitch around the fingers. With the mouse, a drag with Shift
  zooms, and so do a drag up or down and the wheel on the names of the notes.
  A pinch on a trackpad zooms the pitches as far as one on a touch screen,
  fingers twice as far apart twice the zoom, and does not hold the song.
- **A zoom of the pitches is the user's choice and stays while the song is
  open**, over a pause, a seek, another view and a loop. Notes shows from 12 to
  48 semitones. In Spectrum the part chosen, an octave at least, stands still,
  and a drag across the pitches moves it for good; its low part, its high part
  and the whole range are also in the menu of the lanes. While a choice holds,
  one button gives the usual size back, "Auto size" in Notes and "Whole range"
  in Spectrum, as a double click on the names of the notes does outside a loop.
  A zoom that ends within 7 % of the usual size is no choice
  ([#2021](https://github.com/musetric/musetric/issues/2021)).
- **Notes goes along with the song, as the lyrics do**: a semitone keeps a
  size that can be read, 14 to 22 px, and the place moves. A song that fits
  whole stands still. In any other the place is planned ahead from the pitch
  line of the lead: it stands while a phrase stays in view, glides in a rest
  where there is one, each glide at most 6 semitones a second, and opens for a
  phrase that is wider than the view. It depends only on the moment of the
  song, so it is the same after a seek and on a pause, and a loop whose notes
  fit stands still. A chosen size does not open, but the song leads its place
  too. The picture and the names of its notes read the place from one
  function, so neither waits for the other
  ([#2023](https://github.com/musetric/musetric/issues/2023)).
- **The user's own voice only opens the view.** When it stays beyond an edge
  for a quarter of a second, while it is recorded or heard, Notes opens on
  that side to hold both lines, and closes 5 s after the voice came back. It
  opens no further than the thinnest rows. Past that, and at once in a view of
  a chosen size, which a voice does not open, an arrow at the cursor line
  says that the voice is above or below
  ([#2023](https://github.com/musetric/musetric/issues/2023)).
- **An arrow leads from what was sung to the note**, up, down, earlier or later,
  in Notes and on the user's lane of Spectrum, in every loop. There is none
  while a try is sung, and it takes no press
  ([#1132](https://github.com/musetric/musetric/issues/1132)). It stands where the
  sung line is reddest in the loop, on a short note or a slide too. Red parts
  close together that miss to the same side share one arrow, at the worst of
  them, and a yellow part gets one only when it lasts. It says earlier or
  later only where both the note and the voice fit that other moment clearly
  better than their own, and up or down otherwise. Up and down lead to the note
  in the octave the line is sung in: a voice far too low is not sent down to the
  octave below.
- **The buttons over the picture take the press whole**, also where the cursor
  line crosses them, and stand clear of the handles of a loop.
- **The wheel is a command**: Shift and the wheel zoom time around the cursor
  line, Ctrl and the wheel zoom pitch around the pointer, and the song neither
  stops nor seeks.
- **The cursor line stays where the user leaves it.** The mouse takes it at
  once and a finger after a still press of 350 ms; a finger that moves before
  that drags the picture. Dragging the line places it on the screen, so that
  the user sets where the song's moment sits, and the picture does not move
  while the line is dragged
  ([#1014](https://github.com/musetric/musetric/issues/1014)).
- **A loop is the same picture as the song.** One zoom serves both, the cursor
  line stays where the user keeps it, and the picture moves under it, standing,
  playing, through the count and in a try, however short or long the loop is.
  Only what lies outside the loop is dark. Opening a loop, closing it and going
  to another line change no scale, the picture glides there over 0.5 s, and at
  the loop's turn it goes back to the start at once
  ([#2300](https://github.com/musetric/musetric/issues/2300)).
- **In a loop** the picture moves only within the loop. An edge of the loop is
  a control: a drag of it moves the edge, at least 1 s from the other,
  scrolls the view when it nears the side of the screen, and plays a second
  at the edge when let go
  ([#1051](https://github.com/musetric/musetric/issues/1051)). The cursor line
  often lies on the first edge, and there **a press on the handle is the
  edge's** from its start to its end, by the mouse and by a finger that moves at
  once or rests first; above the handle the line is the cursor's. **A tap in the
  dark beside the loop is a command**: it takes the loop to the line before or
  after. In a song with no lyrics it takes the loop on or back by its own number
  of bars, or by its length when it does not lie on bars. The song plays from
  the loop's start at once. A drag, a pinch or the wheel that begins in the
  dark is the picture's
  ([#2029](https://github.com/musetric/musetric/issues/2029)). **An arrow on
  each side of the picture and of the bar** does the same as the tap, and a drag
  that begins on it is the arrow's. The arrows are gone while a try is counted in or
  sung, and where there is no line to go to
  ([#2300](https://github.com/musetric/musetric/issues/2300)). A picture so low
  that its own buttons would cover the arrows, as on a phone on its side, has
  none, and a tap in the dark still works there
  ([#2335](https://github.com/musetric/musetric/issues/2335)).

### The tracks and the progress bar: the mouse clicks, a finger moves

- **The mouse seeks where it clicks**, and with its button held a drag
  follows the pointer.
- **A finger only moves the song**: a drag moves it, the width of the lanes
  or of the bar standing for the whole song, and a tap seeks nowhere.
- **In a loop the progress bar and the tracks stand for the loop**: they show
  the whole of it with both its edges, however long it is, and the dark beside
  them. An edge out of the picture is moved there: the scale stands while the
  edge is held, the picture shows the held edge, and when it is let go a
  second at the edge plays and the picture comes back to the line. The start
  of the loop stops there where a line begins and its end where a line ends,
  within 18 px, and the same at a word within 9 px. Held at the side, an edge
  takes one line after another, one each 0.9 s and up to one each 0.4 s the
  further out the finger is, and in a song without lyrics the scale widens
  evenly. Tenths of a second are for the edge on the picture. A press inside
  the loop seeks there, by a finger too, since a loop is wide enough there to
  be hit. The whole song stays as a thin line above the bar, and a press on it
  takes the loop to the line sung there
  ([#2029](https://github.com/musetric/musetric/issues/2029),
  [#2031](https://github.com/musetric/musetric/issues/2031),
  [#2300](https://github.com/musetric/musetric/issues/2300),
  [#2324](https://github.com/musetric/musetric/issues/2324)).
- **The bar of a loop names its words only where the lyrics are not open**, so
  that no words stand on the screen twice. With the lyrics open it shows the
  wave and where each line begins
  ([#2324](https://github.com/musetric/musetric/issues/2324)).
- **One bar serves the loop in every state**, as the owner chose among three
  variants tried in the running page: it stands with its arrows and the cursor
  while the loop is chosen, played, sung and compared. Over an edge held on it
  stand the word there, where the lyrics are not open, and the time. Its handles
  draw back 3 s after the last touch of the bar while the loop plays, and a
  touch brings them back. The tries stand on the picture, in the place of the
  name of the recording, Places and the button of the chords, and above the bar
  while the picture is closed
  ([#2345](https://github.com/musetric/musetric/issues/2345)).
- **The bar of a loop shows how it was sung.** It draws the voice one hears, the
  recording or the chosen try, green where it is close to the singer's notes,
  orange where it is beside them and red where it is far, at an arrow. The colour
  of the line, the arrow, the bar and Places come from one judgement, how far
  apart the two lines are. A line sung a whole octave aside and a take that is
  evenly late are red in the picture and get no arrow for that alone. While a try
  is sung its wave grows in green and orange, and the singer's wave stands ahead
  of it. Where nothing is sung the wave is the singer's, in white
  ([#1132](https://github.com/musetric/musetric/issues/1132)).
- **A [notice](principles.md) stands over the head of the song**: folded, it
  covers the title alone. One that stays by itself and has no button is shorter
  on a phone and leaves the ways to the songs and to the menu free. Open, it lies
  over what stands under the title until it is folded or closed.
- **The recording's track shows what is heard of it**: in a loop the chosen try,
  over its place in the recording, while it is sung and after.

### The lyrics

- **The word that sounds is lit**, wherever the song sounds: in Play, in a
  recording, in the count of a loop and in the window of the microphone's
  volume. It is blue, the words ahead of it in its line are white and the ones
  behind it fade. So the count looks like the song that it plays, and one sees
  where to come in
  ([#2426](https://github.com/musetric/musetric/pull/2426)).
- **The line sung stands in the middle.** The lyrics bring the active line to
  the middle of their view, by whole lines, when it is below the middle or
  above the top edge, and leave it where it is while it is in the upper half,
  as after a seek back, until it reaches the middle. After a tap it is the line
  touched, though the song starts a little before its word.
- **They move only with the song and the user's seeks**: when a new line
  becomes active while the song plays or records, and at every seek the user
  makes. With the song stopped and no seek, nothing moves them.
- **They glide and never jump**, so that the eye keeps the line: about half a
  second with the song, and about 0.3 s, begun at once, when the user moves
  them. A new move goes on from where the text is. They stand at once only when
  the song opens, when their size changes, back on the screen, and with
  movement switched off in the system. The lines in the window of the
  microphone's volume move the same way
  ([#2431](https://github.com/musetric/musetric/pull/2431)).
- **A change of their size leaves the line where it stood**, playing or
  stopped: the line sung stays at the same height of the view, in the middle if
  it was there. Lyrics that the user has scrolled keep the line the user looked
  at, and their 5 s run on: a change of the size is no scroll by the user.
- **A scroll by the user sets them free for 5 s.** For 5 s after the user's
  last scroll they stay where the user left them, except at a seek the user
  makes; then, while the song plays or records, they come back to the active
  line.
- **In a loop only its own lines are active**: the first one from the loop's
  start and the last one to its end, whatever is sung beside them, and none in a
  loop without words. So the lyrics never move to a line the loop does not sing
  ([#2101](https://github.com/musetric/musetric/issues/2101)). The count goes
  before the loop, so in it the line sung is active, as in Play.
- **A tap on a word is a command**: it seeks to just before the word and
  holds nothing. A tap on a word outside a loop moves the loop to that word's
  line and plays at once from the word, and the next turns go from the loop's
  start ([#2432](https://github.com/musetric/musetric/pull/2432)); with finished
  tries it first asks which of them stays, and from the count of a try on it
  does nothing.
- **A tap beside the letters is a tap on the first word of its line**, in a loop
  too. Each height of the lyrics belongs to the nearest line, also between two
  lines, over the first and under the last, and a line that wraps into two rows
  is one line. So no tap on the lyrics is lost
  ([#2425](https://github.com/musetric/musetric/pull/2425)).
- **A tap is answered by a wave.** On a word its letters hop one after another,
  away from the one touched; beside the letters the words of the line hop from
  the first to the last, for there the tap means the line. So the user sees what
  was taken. A tap that does nothing gets no wave, and with movement switched
  off the blue of the word or the line answers alone
  ([#2431](https://github.com/musetric/musetric/pull/2431)).
- **A drag over words sets a loop over them**; a finger starts it with a still
  press of 350 ms.
- **The words of a loop** are those whose middle it holds, and the one that
  covers its own middle, so a loop inside one long word shows that word. A
  handle beside the words moves its own edge from word to word, and one that has
  not reached another word leaves the loop as it is
  ([#1132](https://github.com/musetric/musetric/issues/1132)).

### The volume of a track

- **100 % is the track as it is, and the bar goes on to 150 %**, for a voice
  that is too quiet in the song
  ([#2034](https://github.com/musetric/musetric/issues/2034)). Up to 100 % on
  every track nothing touches the sound, bit for bit; while any track stands
  over it, the player holds the whole mix under full scale. A take that would
  go over full scale is held under it too, while every other mix stays bit for
  bit
  ([#2399](https://github.com/musetric/musetric/issues/2399)).
- **Nobody goes over 100 % by chance.** Every bar has a stop at 100 %, and the
  place of the press decides what it does. A drag from the part up to 100 %
  ends there. A volume that already stands over 100 % follows such a drag
  freely until it first comes down to 100 %, and then the stop holds. A drag
  from the part over 100 %, the yellow one, has no stop. The arrow keys stop
  once at 100 %, and a held key stays there.
- **The stop answers.** Each push against it flashes its mark, and the second
  one lights the yellow part and says to drag it.
- **On the tracks a drag sets it and a tap turns it off and on**, by a finger
  and the mouse alike. The volume follows the mouse one to one, a pixel for a
  percent, and moves twice as far as a finger, which has less room. A tap
  takes it to silence, and the next one brings back the last volume set; a
  press that moved is a drag and never does.
- **In the mixer it is under the finger**, as the tempo and the key are
  chosen: a press sets the volume where it lands, and a drag carries it with
  the finger ([#1667](https://github.com/musetric/musetric/issues/1667)). A
  press on the knob takes the knob, and the volume does not jump.

## Seeks and waits

- **A seek shows its target at once.** The sound fades out over 5 ms, waits
  in silence while the audio around the target is still missing, then fades
  in ([#1364](https://github.com/musetric/musetric/issues/1364)).
- **A wait for missing audio shows nothing** for its first 5 s: every view
  stands still at the target until the sound starts. Audio that only comes late
  is waited for without an end: at 5 s a warning says that the song waits for
  its sound, and the song goes on by itself. When the audio cannot be had, the
  wait is told and ended as a lost connection is, by the warning at 5 s and the
  stop at 10 s; audio that comes before that plays on by itself, and a song that
  is gone stops without that wait
  ([#2227](https://github.com/musetric/musetric/issues/2227)).
- **A missing piece of audio never moves the position**, and inside a loop a
  seek of the user stays within it
  ([#1051](https://github.com/musetric/musetric/issues/1051)).

## Loops, tempo and the screen

- **Opening a loop** over a line sets the song to the loop's start, as the
  owner intends; only a loop taken to a tapped word begins at that word.
- **A try begins with a count of 3 s, and the count ends where the try begins.**
  Record in a loop takes the song to 3 s before the loop's start, as they are
  heard at any tempo, and the figure says those seconds: 3, 2, 1. The metronome
  keeps to the beats of the song meanwhile, and what lies before the start of
  the song passes in silence. While the microphone opens, the ring stands with
  no figure in it. At the moment the cursor reaches the start the writing
  begins, the count is gone and nothing dims the picture, wherever the first
  word stands
  ([#2032](https://github.com/musetric/musetric/issues/2032),
  [#2268](https://github.com/musetric/musetric/issues/2268),
  [#2357](https://github.com/musetric/musetric/issues/2357)). Under the count
  stands the line to begin with, one line however long the loop is, and none
  where the lyrics are open. From the count on, the seconds left to the end of
  the loop stand on its bar, in the place of the arrow to the next line
  ([#2324](https://github.com/musetric/musetric/issues/2324),
  [#2345](https://github.com/musetric/musetric/issues/2345)).
- **The picture before a loop stands still under the count.** The recording is
  not written over there, so Notes and Spectrum show its piece before the loop
  whole, on both sides of the cursor, which only passes over it. In the loop
  the old recording is not shown from Record on: what is sung there appears
  behind the cursor.
- **Taking the count back undoes Record.** The microphone or the key R gives
  back the loop as it was, standing or playing, from its start. Stop leaves
  the song standing there. Any other seek takes the count back too and goes
  where it was asked to. A press on the picture takes nothing back: a chance
  touch must not cost a try
  ([#2127](https://github.com/musetric/musetric/issues/2127)).
- **The interface names a try by its number alone**, and calls it a pass where a
  sentence needs a word
  ([#2228](https://github.com/musetric/musetric/issues/2228)).
- **A Stop after the last word of the loop keeps the try**, and before it
  drops the try
  ([#2028](https://github.com/musetric/musetric/issues/2028)).
- **Another try is heard from the same place** of the song, so that the two
  are compared there; the one already heard, pressed again, starts the loop
  anew ([#2030](https://github.com/musetric/musetric/issues/2030)).
- **Finished tries never go without an answer.** Closing the loop, taking it to
  another line or place, leaving the song and opening another recording first
  ask what stays, the chosen try or the original. Dismissing the question leaves
  all as it was. A try still being sung is dropped unasked
  ([#2027](https://github.com/musetric/musetric/issues/2027)). Before a reload,
  a closed tab or another address the browser asks in its own words, also while
  a try is being sung; Safari on the iPhone never does
  ([#2192](https://github.com/musetric/musetric/issues/2192)). In the app on a
  computer closing the window asks as leaving the song does. The window can
  always be closed: a second press while the question stands does it, and so
  does a page that gives no answer in 3 seconds. Cmd+Q on the Mac asks nothing
  ([#2200](https://github.com/musetric/musetric/issues/2200)).
- **A loop's turn** wraps the cursor to the loop's start with no step back and
  nothing shown past its end, and the sound crosses from the loop's end to its
  start over 31 ms, at equal power, as the owner chose by ear
  ([#1279](https://github.com/musetric/musetric/issues/1279)).
- **A place to sing again is a loop like any other**: the same bar, arrows,
  count, tries and question, with no words and no frame of its own. Its piece is
  the place, widened on both sides to the nearest natural end of the singing and
  no further: a rest or a dip of the voice first, then a break of the pitch
  line, the start of a word or a step to another note. The line of the lyrics
  does not decide, since a line can hold one syllable for seconds, and nobody
  sings eight seconds to mend one. At a rest the loop has a little air for a
  breath
  ([#1132](https://github.com/musetric/musetric/issues/1132)).
- **One button, Places, walks them, and is on or off.** It stands between the
  name of the recording and the button of the chords, in a loop too. A press
  opens the loop of the worst place, and the button gets an arrow on each side
  of its word: right to the next milder place, left to the next worse one. The
  places are a row with two ends and never go round: at the mildest the right
  arrow is dim, at the worst the left one, and a press on a dim arrow does
  nothing. These arrows lead only to places, and the arrows of the loop only to
  lines. A line taken by those leaves Places on: its right arrow goes on from the
  place one left, the left one back to it. A place mended by a try leaves the row
  or moves in it to where it belongs now. A press on the lit word turns it off
  and leaves the loop open, the cross of the loop ends both, and turned on again
  it begins at the worst. Another recording and a page loaded anew leave the loop
  open with Places off
  ([#1132](https://github.com/musetric/musetric/issues/1132)).
- **Apply and Keep end the loop.** The button beside the tries says Apply while
  a try is chosen and puts it into the recording, and says Keep while the
  original is and drops the tries. Then the loop closes, with Places on too,
  which goes off with it. The question about what stays stands apart from the
  tries and says it whole: Apply, Keep original. The next press of Places opens
  the loop of the worst place that is left
  ([#1132](https://github.com/musetric/musetric/issues/1132)).
- **When no place is left**, a check mark stands beside the word and both arrows
  are dim. Outside a loop the button is gone then
  ([#1132](https://github.com/musetric/musetric/issues/1132)).
- **A new tempo** changes the cursor's speed when the new tempo is heard, with
  no jump; a new key never cuts the sound.
- **Back on screen** while the song plays, every view jumps at once to the
  moment heard, the lyrics too: nobody was looking at the line they left
  ([#1278](https://github.com/musetric/musetric/issues/1278)).
- **The system's controls**, the lock screen and the headset, show the same
  position, updated on Play, Stop, a seek, a tempo change and the release of a
  hold.

## How it is checked

A check of this page acts as the user
([code.md](practices/code.md)): on a phone, a tap, a swipe, a flick or a pinch
goes to the real view, and the check reads what the views draw and what the
output plays. A number of the engine that is right proves nothing of the
picture: #1414 broke the drag while every such number held.

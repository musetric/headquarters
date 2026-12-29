# Principles

What holds for the whole product, whatever the platform, the feature or the
part. The principles follow from the [charter](charter.md), and
[product.md](product.md) applies them to every concept and part of the
product. A change that would break a principle starts by revisiting the
principle, never by an exception to it.

- **One way, the same everywhere.** Each job is done by one implementation,
  and it behaves the same on every platform, on every device and in every
  place the product runs. A second path for one platform, one device or one
  case is a second product to keep, and it drifts from the first. A defect
  of one platform is fixed in the one way, not routed around it.

  Where only a platform's own access reaches the device, each platform keeps
  an adapter that hands the same contract to the one way, and nothing after
  the contract differs. For sound the adapter is the whole engine, from the
  microphone and the song to the ear: one of the browser and one native to
  the app, around the same audio code. The page sees what an engine
  supports, never which engine it is, except where it chooses one at the
  start, and a workaround of a platform stays inside its engine.
- **Nothing of the user's is lost.** What the user made survives every
  change they make and every interruption: a reload, a crash, a closed app.
  Finished work is kept, and interrupted work resumes where it stopped.
- **Honest with the user.** The product shows only what is so. Progress
  counts only real work, what the user exports sounds like what they heard,
  and what the product cannot do is refused plainly and early rather than
  failing later.
- **The singing stays as it was sung.** Nothing on the way from the
  microphone to the ear, a take or an export falsifies it: a phrase sung loud
  stays loud and one sung quiet stays quiet, as the singer shaped them. A
  level the product needs is found once, as a calibration finds it, and then
  held, never moved with the singing. The song plays at its own level beside
  it, and neither gets quieter because the other plays; only an instant whose
  sum would pass full scale is held under it, all of the sound alike. Only a
  feature made to change the singing changes it, and says so.
- **The microphone is recorded as it hears.** The product never asks a
  platform for a call's mode or for processing made for calls, such as echo
  cancellation, noise suppression or an automatic gain: they cut and colour
  the voice. What the song leaves in the microphone, the product learns to
  take out by itself, from what it played.
- **The device stays the user's.** The product works within what the device
  can give and leaves it usable while it works.
- **A notice lies over the content.** A warning, a success or an error is a
  notice over the page, as a notification is; it never takes room in the
  layout or moves what the user works with. A notice of what happened to the
  song or a take, such as a take that the microphone ended, goes away at the
  next Play or Record, as it does when it is closed; only the words that a
  [take is too loud or too quiet](player.md#what-is-said-after-a-take) stay
  until the next recording. One notice
  is seen at a time: what stops the app or the take comes first, advice comes
  last, and the next notice waits until the one before it is gone. A menu,
  a picker or a question the user has opened has the place: a notice lies
  under it and is there again once it closes. Only what stops or fails while
  it is open comes over it. A failure is told to a screen reader and its cross
  is reached by Tab with a window open too.
- **Every window closes by the same cross.** A window and a sheet have their
  title on the left and a cross in the upper right corner, in the same place
  and of the same size in each, on every platform. The cross does what a press
  outside of the window does: in a question it answers nothing, and while the
  window has to stay open the cross waits. A menu that drops from a button is
  no window and has no cross. It leaves as soon as a finger or the mouse comes
  down outside of it, and a drag that begins so moves what lies there, as
  without the menu; a press there only closes the menu.
- **What is written stands over the keyboard.** While a name is written, its
  field and the buttons that end the writing stand whole over the keyboard,
  wherever the screen has room for both. A window that opened as a sheet or as
  a popover stays one until it closes.
- **Clear without explanation.** What the product does, and what a change
  does to what the user made, is clear from what the user sees and hears.

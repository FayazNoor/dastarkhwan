# DastarKhwan — product plan

Deadline 13:10 PKT. Copy in section 3 is final: paste it as is.
Placeholders: `{name}` = the person reading, `{opp}` = the person opposite, `{dish}` = the reader's dish, `{pct}`, `{n}`, `{city}`, `{pts}`.

---

## 1. Pitch

**Stage pitch (one paragraph, about 40 seconds read aloud; the rest of the 3 minutes is the demo):**
Peshawar says it is the most hospitable city in the world. We built the test. DastarKhwan is one long red cloth on the floor that grows every time someone joins. You type your name, you bring a dish, you sit down opposite a stranger. Between you sits a steel bowl hiding the last chapli kabab. Each of you secretly decides: offer it, or grab it. Both offer, you split it, ten points each. One grabs, twenty for the grabber, five for the polite one. Both grab, the kabab falls, minus five each, and the cloth keeps the grease stain forever. Your answer is stored on Supabase where nobody, not even the person opposite, can read it until the bowl lifts. Dadi, Ammi and Chacha comment on every result. The number in the corner is the honest, live answer to the question: how hospitable is Peshawar, really?

**10-second line (page title + description):**
- `<title>`: `DastarKhwan: who gets the last kabab?`
- description: `Sit down at Peshawar's longest dastarkhwan, bring a dish, and decide in secret: offer the last chapli kabab, or grab it. Dadi is watching.`
- OG / share title: `Come sit opposite me. There is one kabab left.`

---

## 2. Screens and states

Flow: Poster → Name → Dish → Plate answer → Table (everything else is a sheet over the table).

### 2.1 Poster (landing)
- Full-bleed art: guest buried under plates, hosts adding more. Art has no text.
- In code, over the art: question, live %, `Sit down` button.
- States: **loading %** (show `--%` and the loading hint), **% failed** (hide the number, keep button), **returning guest** (session exists: skip poster, go to table with welcome-back note).

### 2.2 Name entry
- One input, one button. Anonymous sign-in happens on submit.
- Validation: 2 to 20 characters, trimmed. Same name allowed (identity is the session, not the name).
- States: **submitting**, **empty**, **too long**, **sign-in failed**.

### 2.3 Dish picker
- Search box on top, 8 category chips (with counts: cut item), grid of dishes (emoji + name).
- Typing something not in the list shows a `Bring "{text}" anyway` row → AI check → returns category + emoji, or rejects.
- Duplicate: tapping a dish someone already brought shows the duplicate notice (two buttons).
- States: **no search results**, **AI checking**, **AI rejected**, **AI down** (accept as category Other, emoji 🍽️), **duplicate**.

### 2.4 Plate answer (offer / grab)
- Shown once after the dish, as a card over the table: a plate, face down, two big buttons.
- Stored server-side in a row only the owner can read (RLS). Never sent to the other client.
- After choosing: plate flips face down on your place. Tap your own plate any time to change it (applies to future rounds only).
- States: **saving**, **saved**, **save failed**.

### 2.5 Table (main screen)
- Deep-red printed cloth from above, two rows facing, scrolls sideways. Each place: character, name, dish, small city label, face-down plate. Steel bowl between each facing pair.
- Seating: opposite whoever waits alone, else a new place at the far end.
- Top-left: hospitality %. Top-right: boards icon, profile icon, Gol Roti teaser.
- Bottom quiet strip: table numbers (guests, kababs shared, kababs on the floor).
- Grease stains: permanent, anonymous, at the pair's spot.
- States: **loading table**, **only you at the table**, **waiting for opposite** (empty seat shows share prompt), **realtime dropped** (toast + auto retry), **opponent offline** (character greyed slightly, plate still there and still counts).

### 2.6 Kabab reveal
- Triggers when both in a facing pair have answers (first seating) or when a walker sits (2.7).
- Order: bowl wobbles 1s → bowl lifts → both plates turn → outcome animation → points float → elder slides in with one line → `Fine` closes.
- Outcomes: **split** (kabab cut in two), **you grabbed** (kabab slides to you), **grabbed from you** (slides away), **fall** (kabab drops, stain appears and stays).
- States: **elder line loading** (show fallback line immediately, swap nothing: first line wins), **reveal failed** (toast, points still correct on refresh).

### 2.7 Walk-over round
- Tap any seated guest → their card (name, dish, city, `Sit opposite {opp}`).
- Uses your current plate answer and their stored one, even if they are offline. One round per pair, ever.
- States: **already met** (button disabled with text), **that is you**, **they have no plate answer yet** (button disabled), **they are offline** (allowed, note shown).

### 2.8 Profile
- Your character, name (editable), dish (change), city (tap to fix), points, offers vs grabs, your current plate answer (change), list of your rounds only.
- States: **no rounds yet**, **loading**.

### 2.9 Boards
- Four tabs: Points, Best host, Peshawar's number, Roundest roti.
- States: **empty board**, **best host: nobody with 5 rounds yet**, **you are not on it**.

### 2.10 Hospitality breakdown
- Sheet from the top-left number. Big %, offers vs grabs counts, splits / grabs / falls, offers to foreign guests line, stains count.
- States: **fewer than 5 rounds** (show the "too early" line), **loading**.

### 2.11 Gol Roti
- Dough ball on a tawa. Draw one closed circle with a finger. Server scores roundness %.
- Bands: **puffed** ≥ 90, **cloud** 60 to 89, **burnt** < 60. Ammi comments. Best score goes on the board.
- States: **not drawn yet**, **line too short / not closed**, **scoring**, **result**, **score failed**.

### 2.12 Share
- From the empty seat opposite you, and from profile. Native share sheet if available, else copy link.
- Link carries `?opp={id}` so the friend is seated opposite the sharer if that seat is still free; if taken, normal seating plus a toast.

---

## 3. UI copy (paste as is)

### 3.1 Poster
| Where | Text |
|---|---|
| Question | Is Peshawar really the most hospitable city in the world? |
| Live number | {pct}% |
| Under number | of guests offered the last kabab. The rest have explanations. |
| Button | Sit down |
| Under button | No sign-up. Just a name. We are not the bank. |
| Art caption (small) | "Thora aur lo." "I have had four plates." "So, a fifth." |
| Loading % | Counting kababs... |
| % failed | Somebody ate the number. Sit down anyway. |

### 3.2 Name entry
| Where | Text |
|---|---|
| Heading | Who is at the door? |
| Placeholder | Your name, not your whole family tree |
| Hint | Just a first name. Dadi will give you a nickname anyway. |
| Button | Take off your shoes and come in |
| Submitting | Finding you a place... |
| Error: empty | Even the cat has a name. Type something. |
| Error: 1 letter | One letter is not a name, it is a seating plan. |
| Error: too long | Too long. We have to fit it on a small plate. 20 letters, maximum. |
| Error: sign-in failed | The door is stuck. Push again. |
| Toast: seated opposite someone | You are opposite {opp}. Be nice. Or do not. We are counting. |
| Toast: seated alone | Nobody opposite you yet. A whole kabab, and nobody to deny it to. |

### 3.3 Dish picker
| Where | Text |
|---|---|
| Heading | You did not come empty-handed, did you? |
| Sub | Pick what you brought. Everyone will see it. Choose with pride. |
| Search placeholder | Search 100 dishes, or type what your mother actually made |
| Chip: all | Everything |
| No results | Nobody here has heard of "{text}". Bring it anyway? |
| Custom row button | Bring "{text}" anyway |
| AI checking | Ammi is checking if that is a real dish... |
| AI rejected | Ammi says "{text}" is not food. Try again, and be serious. |
| AI down | Ammi is busy. Fine, "{text}" it is. We will put it under Other. |
| Custom accepted toast | "{text}" approved. Filed under {category}. Ammi has questions, but approved. |
| Duplicate notice title | {opp} already brought {dish}. |
| Duplicate notice body | Two of the same dish. People will compare. Bring it anyway? |
| Duplicate: yes | Mine is better |
| Duplicate: no | Fine, something else |
| Confirm button | Put it on the cloth |
| Saved toast | {dish} is on the cloth. It already looks smaller than everyone else's. |
| Error: save failed | The dish slipped. Try again. |

### 3.4 Plate answer
| Where | Text |
|---|---|
| Heading | There is one chapli kabab left. |
| Body | It is under the steel bowl, between you and whoever sits opposite. Decide now, in secret. Your plate stays face down. |
| Button: offer | "You have it, please" |
| Button: grab | Grab it |
| Small rules line | Both offer: 10 each. You grab, they offer: 20 for you, 5 for them. Both grab: it falls, minus 5 each, and the cloth remembers. |
| Hint | Nobody can see this. Not the guest opposite, not the neighbours. Only the server, and it does not gossip. |
| Saving | Turning your plate over... |
| Saved toast | Hidden. Keep a straight face. |
| Error | The plate would not turn. Try again. |
| Change sheet title | Change of heart? |
| Change sheet body | This counts for future rounds only. What is done is done, and Dadi saw it. |
| Change: keep | Leave it |
| Change: switch to offer | Offer from now on |
| Change: switch to grab | Grab from now on |
| Changed toast | Changed. Nobody will ever know. Except you. |

### 3.5 Table
| Where | Text |
|---|---|
| Loading | Spreading the cloth... |
| Only you | You are the first one here. Very punctual. Very suspicious. |
| Empty seat opposite (on the seat) | Empty. Come sit opposite me? |
| Empty seat button | Invite someone |
| Waiting hint | The bowl stays down until someone sits opposite you. Stare at it. |
| Bowl tap, no opponent | It takes two to fight over a kabab. |
| Bowl tap, already revealed | Already settled. Do not reopen old wounds. |
| Own plate tap | (opens change sheet) |
| Someone else's plate tap | That is {opp}'s plate. Eyes on your own. |
| Stain tap | A kabab died here. Nobody will say who. Everybody knows. |
| Offline guest label | stepped out |
| Top-left label | Peshawar: {pct}% hospitable |
| Top-right teaser | Are you the best roti maker in Peshawar? |
| Boards icon label | Boards |
| Profile icon label | You |
| Quiet strip | {n} guests · {n} kababs shared · {n} on the floor |
| Quiet strip, zero rounds | {n} guests · nobody has touched the kabab yet · suspicious |
| Toast: new guest joined | {opp} sat down with {dish}. The cloth got longer. |
| Toast: realtime dropped | The table went quiet. Reconnecting... |
| Toast: back | Everyone is talking again. |
| Generic error | Something spilled. Refresh, and we will pretend it did not happen. |

### 3.6 Location
| Where | Text |
|---|---|
| Label | {city} |
| Unknown | from somewhere |
| Tap sheet title | Not in {city}? |
| Tap sheet body | We guessed from your connection. Guests lie about where they are from all the time, so go ahead. |
| City placeholder | City |
| Country placeholder | Country |
| Save | That is where I am from |
| Saved toast | Noted. {city} will be judged by what you do next. |
| Foreign guest tag | guest from abroad |

### 3.7 Kabab reveal
| Outcome | Title | Sub | Points |
|---|---|---|---|
| Split | You both offered. | Half each. Ten points each. This is suspiciously civil. | +10 |
| You grabbed | You grabbed it. {opp} offered. | Twenty points. Enjoy it while {opp} watches. | +20 |
| Grabbed from you | {opp} grabbed it. You offered. | Five points and the moral high ground. You cannot eat either. | +5 |
| Fall | You both grabbed. | The kabab is on the floor. Minus five each. The stain is forever. | -5 |

| Where | Text |
|---|---|
| Before lift | The bowl is lifting... |
| Close button | Fine |
| After close, hint | Walk along the table. Sit opposite anyone, once. |
| Elder loading | (show a fallback line immediately, no spinner) |
| Reveal failed | The bowl is stuck. Your points are safe. Refresh. |

### 3.8 Walk-over round
| Where | Text |
|---|---|
| Guest card button | Sit opposite {opp} |
| Guest card sub | One round. One kabab. Your plate against theirs. |
| Offline note | {opp} has stepped out. Their plate is still here. It answers for them. |
| Already met (disabled) | You two have already settled this. |
| Already met toast | One kabab per pair. Do not be greedy. Well, greedier. |
| No answer yet (disabled) | {opp} has not decided yet. Give them a minute. |
| That is you | That is you. Sitting opposite yourself is a different app. |
| Walking | Walking over. Try to look casual. |
| Error | You tripped on the cloth. Try again. |

### 3.9 Welcome-back notes (shown on return, one per unseen round, newest first, max 3 then "and {n} more")
| Outcome | Text |
|---|---|
| Split | {opp} sat opposite you while you were away. You both offered. +10. You are nicer when you are not here. |
| Grabbed from you | {opp} grabbed your kabab while you were away. +5 for you, and a grudge. |
| You grabbed | While you were away, your plate grabbed {opp}'s kabab. +20. You did not even have to watch their face. |
| Fall | {opp} came by. You both grabbed. The kabab fell. -5. There is a new stain and it is half yours. |
| Heading | While you were out |
| No news | Nobody sat opposite you. The kabab is cold and so is this table. |
| More | and {n} more. You have been busy doing nothing. |
| Dismiss | I have seen enough |

### 3.10 Profile
| Where | Text |
|---|---|
| Heading | {name}'s place |
| Points | {pts} points |
| Stats line | Offered {n} times. Grabbed {n} times. We are not judging. Dadi is. |
| Your plate (offer) | Your plate says: offer. Very noble. Very risky. |
| Your plate (grab) | Your plate says: grab. Bold. Ammi is behind you. |
| Change plate | Change my answer |
| Change dish | Bring something else |
| Change name | Change name |
| Rounds heading | Your rounds (only you can see these) |
| Round row: split | You and {opp} split it. +10 |
| Round row: you grabbed | You grabbed from {opp}. +20 |
| Round row: grabbed from you | {opp} grabbed from you. +5 |
| Round row: fall | You and {opp} dropped it. -5 |
| No rounds | No rounds yet. All that sitting and nothing to show for it. |
| Privacy note | Nobody else sees this list. The table only sees your points, and the stains. |
| Share button | Invite someone to sit opposite me |

### 3.11 Boards
| Board | Heading | Subtitle | Empty state |
|---|---|---|---|
| Points | The ones who ate well | Most points. We did not ask how. | Nobody has points yet. A table full of people staring at bowls. |
| Best host | The ones your mother compares you to | Highest offer rate, 5 rounds or more. Saints, basically. | Nobody has played 5 rounds yet. Sainthood takes time. |
| Peshawar's number | So, is it true? | Every offer and every grab at this table, added up. No rounding in our favour. | Not enough kababs yet to accuse a whole city. |
| Roundest roti | Ammi's shortlist | Roundest roti, by percent. Ammi checked each one personally. | No rotis yet. The tawa is hot and nobody is brave. |

| Where | Text |
|---|---|
| Row: you | (you) |
| You are not on it | You are not on this board. Yet. Or ever. Depends on you. |
| Best host, your status under 5 rounds | {n} more rounds before you can call yourself a host. |
| Peshawar's number: main | {pct}% of plates at this table said "you have it". |
| Peshawar's number: foreign line | To guests from abroad: {pct}% offered. We behave better when visitors are watching. |
| Peshawar's number: foreign line, lower than local | To guests from abroad: {pct}% offered. Somebody explain this to Dadi. |
| Peshawar's number: no foreign guests | No guests from abroad yet. We are only embarrassing ourselves privately. |
| Loading | Asking around... |
| Error | The board fell off the wall. Try again. |

### 3.12 Hospitality breakdown
| Where | Text |
|---|---|
| Title | How hospitable is Peshawar, honestly? |
| Big number sub | {pct}% of the time, someone here said "you have it" |
| Offers row | {n} offers. Raised properly. |
| Grabs row | {n} grabs. "I was just hungry." |
| Splits row | {n} kababs shared. Both sides behaved. Rare. |
| One-sided row | {n} kababs taken from someone who offered. They remember. |
| Falls row | {n} kababs on the floor. Look at the cloth. |
| Stains row | {n} stains. Permanent. Anonymous. Everyone has a theory. |
| Verdict ≥ 80% | Verdict: the legend holds. Do not let it go to your head. |
| Verdict 50 to 79% | Verdict: hospitable, with conditions. The conditions are kababs. |
| Verdict < 50% | Verdict: we need to talk. Somebody call Dadi. |
| Too early (< 5 rounds) | Too early to accuse a whole city. Go sit opposite someone. |
| Close | I have heard enough |

### 3.13 Gol Roti
| Where | Text |
|---|---|
| Title | Are you the best roti maker in Peshawar? |
| Sub | Draw one round roti on the dough. One line. Ammi is watching. |
| Hint before drawing | Start anywhere. End where you started. That is what round means. |
| Hint while drawing | Keep going. Do not lift your finger. Do not look at Ammi. |
| Error: too short | That is a crumb, not a roti. Draw bigger. |
| Error: not closed | You stopped halfway. A roti has no door. Close the circle. |
| Scoring | Ammi is holding it up to the light... |
| Result: puffed (≥ 90) | {pct}% round. It puffed. |
| Result: cloud (60 to 89) | {pct}% round. It is a cloud. |
| Result: burnt (< 60) | {pct}% round. It is burnt, and it is not round. |
| New best | New personal best. Ammi nodded. Slightly. |
| Not a best | Your best is still {pct}%. This was not it. |
| Button: again | One more roti |
| Button: board | See Ammi's shortlist |
| Button: back | Back to the table |
| Error: score failed | The tawa went cold. Try again. |

### 3.14 Share
| Where | Text |
|---|---|
| Sheet title | Invite someone to sit opposite you |
| Sheet sub | Pick someone you trust. Or someone you want to test. |
| Share text | I am sitting at the longest dastarkhwan in Peshawar and the seat opposite me is empty. There is one chapli kabab left. Come sit opposite me and we will find out what kind of person you are. {url} |
| Short share text (X / status) | One kabab left. Seat opposite me is empty. Come and show me who you really are. {url} |
| Button: share | Send the invite |
| Button: copy | Copy link |
| Copied toast | Copied. Send it to someone who owes you a meal. |
| Friend lands, seat free | {opp} saved you the seat opposite. They are already suspicious of you. |
| Friend lands, seat taken | Someone took the seat opposite {opp}. You are further down. Walk over later. |

### 3.15 Elder fallback lines (used when AI is slow or off; pick one at random for the elder shown)

```js
// {name} = the reader, {opp} = the person opposite, {dish} = the reader's dish
export const ELDER_LINES = {
  dadi: {
    split: [
      "In my day we split one kabab between nine people. You two managed it between two. Progress, {name}.",
      "{name} and {opp} sharing. I can finally rest my eyes. Not like that, sit down.",
      "Half each. In my day this was called normal. Today it gets ten points.",
      "{opp} offered, {name} offered. Somebody raised you. Probably me.",
      "I have waited sixty years to see two people not fight over a kabab. I may faint.",
      "Shabash {name}. You brought {dish} AND manners. Rare combination these days.",
      "Both offered. In my time this took forty minutes of 'no, you take it'. You did it in one tap.",
      "{name}, {opp}, you shared. I will tell the whole mohalla. I was going to anyway."
    ],
    grabbedFromYou: [
      "{opp} took it, {name}. In my day we would walk three villages to complain about this.",
      "You offered and {opp} grabbed. This is how the old days ended, beta.",
      "My {name} offered a kabab and got five points and a lesson.",
      "{opp} grabbed it from a guest who brought {dish}. I need to lie down.",
      "In my day a grabber like {opp} got the smallest roti for a year.",
      "You were generous, {name}. Generous people stay hungry. That is why I am so thin.",
      "I saw everything. {opp} did not even hesitate. Not even for drama.",
      "Five points for you, {name}, and my full sympathy, which is worth more. Slightly."
    ],
    youGrabbed: [
      "{name}. {opp} offered. You grabbed. I am clutching my heart, do not look at me.",
      "Twenty points. In my day we called that shame, and it was free.",
      "You brought {dish} and then took the kabab too. Who taught you this? Not my side of the family.",
      "{opp} offered it with both hands, {name}. Both. Hands.",
      "I survived hard times so that you could grab a kabab from {opp}. Wonderful.",
      "Enjoy it, {name}. I once enjoyed a kabab too. I shared it. But go on.",
      "The old days are truly gone. {name} just proved it in one bite.",
      "Twenty points, {name}. Put them next to your conscience, there is space."
    ],
    fall: [
      "Both grabbed. The kabab is on my cloth. This cloth is older than both of you combined.",
      "In my day a kabab on the floor was a family tragedy. We would not speak for a week.",
      "{name} and {opp}, look at that stain. It will outlive me. That is your legacy.",
      "Two hands, one kabab, zero sense. Minus five each. I would give minus fifty.",
      "I have washed this dastarkhwan for forty years. Forty. And now this.",
      "Nobody eats, everybody loses. Exactly what I warned about, to anyone who would listen.",
      "{name}, you grabbed. {opp}, you grabbed. The kabab chose the floor over both of you.",
      "The stain stays. I will point at it every time you visit, {name}."
    ]
  },
  ammi: {
    split: [
      "Good. You shared. Do not expect a medal, {opp} also shared and is not making a face about it.",
      "Ten points. Khan sahib's son shares AND clears the plates. But fine, ten points.",
      "See, {name}? You offered a kabab and you are still alive.",
      "The chappal stays on my foot. For now.",
      "{opp} was raised properly. You, {name}, I am still deciding.",
      "You brought {dish} and behaved. Who are you and where is my real child?",
      "Both offered. Now do it again when nobody is watching, then I will be impressed.",
      "Shabash. Now go sit opposite someone else before you ruin it."
    ],
    grabbedFromYou: [
      "{opp} grabbed it and you just sat there, {name}. The neighbour's child would have at least said something.",
      "You offered. They took. Five points. This is why I tell you to eat before going out.",
      "I am not angry at you, {name}. I am looking for {opp}. Where is my chappal.",
      "Too nice. I raised you too nice. This is my fault and I will mention it daily.",
      "{opp}'s mother and I will be having a conversation.",
      "You brought {dish} for this person, {name}. {dish}. And they took the kabab.",
      "Five points. Give them to me, I will keep them safe like your birthday money.",
      "Do not sulk at the table, {name}. Sulk later, in your room, like a normal person."
    ],
    youGrabbed: [
      "{name}. I saw that. The chappal also saw that.",
      "Twenty points. Doctor sahib's daughter has zero grabs and a scholarship. Just saying.",
      "{opp} offered it nicely and you took it like a crow on a rooftop.",
      "Is this what I taught you? Do not answer. It is not.",
      "You grabbed in front of guests, {name}. In front. Of. Guests.",
      "Enjoy your twenty points. They do not come with dessert.",
      "{opp} brought manners. You brought {dish} and a fast hand.",
      "Come here, {name}. No, closer. Chappal range."
    ],
    fall: [
      "Both of you grabbed. Both. Luckily I wear two chappals.",
      "The kabab is on the floor and so are my expectations.",
      "Minus five. The neighbours' children have never dropped a kabab in their lives.",
      "{name}, {opp}: who is washing this cloth? Not me. That was a real question.",
      "That stain is permanent. Like my memory of this moment.",
      "Two grown people and not one kabab eaten. Explain it to me slowly.",
      "I leave the room for one minute. One.",
      "Nobody move. I am choosing which one of you gets the chappal first."
    ]
  },
  chacha: {
    split: [
      "You see, {name}, sharing is basically economics. Let me explain. Sit. It will take an hour.",
      "Ten and ten. As I always say, and I do always say it, cooperation pays.",
      "Actually, the chapli kabab was designed to be shared. I read this somewhere. Possibly.",
      "Good decision, {name}. I made a similar decision in 1994. Different kabab, same principle.",
      "{opp} and {name} have demonstrated what I call the Chacha Principle. I just named it.",
      "This reminds me of a story. It is long and it is not related. Anyway.",
      "Both offered. Statistically this is rare. I have no statistics but I am confident.",
      "Well done, {name}. Now, about your career. Sit down, this will not take long. It will."
    ],
    grabbedFromYou: [
      "Now {name}, let me tell you where you went wrong. Point one of eleven.",
      "{opp} grabbed. Classic. I predicted this. I did not say it out loud, but I predicted it.",
      "You see, trust is like a tyre. I will explain the tyre later. Take your five points.",
      "The lesson here, {name}, is one I learned in business. I have never had a business, but still.",
      "Five points is not nothing. Technically it is five. Let me break that down for you.",
      "If you had asked me first, {name}, I would have told you about {opp}. Nobody asks me.",
      "You brought {dish}, you offered the kabab, you lost the kabab. There are three lessons here. Sit.",
      "In my experience, and I have a lot of experience, this happens. That is the whole advice."
    ],
    youGrabbed: [
      "Twenty points, {name}. Now let me explain why that is actually a loss in the long term.",
      "Short term thinking. I have a forty minute talk on this. I will give it now.",
      "{opp} offered and you grabbed. Interesting strategy. Wrong, but interesting.",
      "You know who else grabbed? Nobody successful. I cannot name examples, but trust me.",
      "The thing about reputation, {name}, is... are you listening? You are chewing.",
      "I am not judging you. I am simply going to bring it up at every dinner for a year.",
      "Fast hands, {name}. You should take up cricket. Let me tell you about my cricket days.",
      "You got the kabab. {opp} got the moral high ground. One of those lasts longer, beta."
    ],
    fall: [
      "And this, children, is what I call a lose-lose. Write that down. Nobody is writing.",
      "Minus five each. I could have told you. I was about to tell you. I was mid-sentence.",
      "The kabab fell at nine point eight metres per second squared. Physics. You are welcome.",
      "{name}, {opp}, let this stain be a lesson. I will now deliver the lesson.",
      "Two grabbers. Zero kabab. This is exactly like the time with my scooter. Sit down.",
      "If both of you had listened to me, which nobody does, we would be eating right now.",
      "I would like to say a few words about greed. Forty-five minutes, maximum.",
      "Technically the kabab is still edible. I am not saying eat it. I am saying technically."
    ]
  }
};

// Gol Roti: Ammi only. {pct} = roundness percent.
export const AMMI_ROTI = {
  puffed: [ // >= 90
    "Hm. Round. Fine. Do not let it go to your head, make twenty more.",
    "{pct}% round. Who helped you? Tell the truth.",
    "It puffed. I am not saying I am proud. I am saying it puffed.",
    "Finally. A roti I do not have to hide from guests.",
    "Round. Acha. Now do it when the gas is low and the guests are early.",
    "This one I will show the neighbours. The other ones we will not discuss."
  ],
  cloud: [ // 60 to 89
    "This is not a roti, this is a weather report.",
    "{pct}%. It is roti-shaped if you stand far away and feel kind.",
    "A cloud. Lovely. We will eat it with our eyes closed.",
    "Half round, half excuse.",
    "The neighbour's child makes round ones. Blindfolded. I am just mentioning it.",
    "It tastes the same, you say. I did not ask about taste."
  ],
  burnt: [ // < 60
    "Which country is this? I am asking seriously, it looks like a map.",
    "{pct}%. The tawa is embarrassed.",
    "Burnt, and shaped like a slipper. Speaking of slippers, come here.",
    "I have seen rounder bricks.",
    "We will give this one to the crows. If they accept.",
    "Out of my kitchen. Slowly. Leave the rolling pin."
  ]
};
```

### 3.16 AI prompt for elder lines (system prompt, one call per plate turn, per reader)
```
You write ONE line (max 22 words) spoken by a Pakistani family elder at a dastarkhwan in Peshawar, teasing a guest about what just happened to the last chapli kabab.
Elder: {elder}. Dadi = dramatic, everything was better and harder in the old days. Ammi = sharp, mentions her chappal, compares the guest to someone else's child. Chacha = gives a confident lecture nobody asked for.
Outcome for the guest you are speaking to: {outcome} (split | grabbedFromYou | youGrabbed | fall). Guest: {name}. Opposite: {opp}. Guest's dish: {dish}.
Tone: sarcastic family teasing, funny, never mean. Mostly English with a few desi words (beta, acha, shabash, chappal, thora). 
Never mention religion, politics, anyone's looks, weight, or marriage. No emojis. No quotation marks. Output the line only.
```
Custom dish check (system prompt):
```
The user typed a dish name for a Pakistani dastarkhwan. Reply with JSON only: {"ok": boolean, "name": "cleaned name in Title Case", "category": one of [CATEGORIES] or "Other", "emoji": "one food emoji"}. ok=false if it is not food or drink, or is rude. Any real food from any country is ok.
```

---

## 4. Elder situations (one image each, same framing: waist up, leaning in from the edge of the cloth, transparent or cloth-red background)

Priority A (needed for reveal; 12 images):

| # | Elder | Situation | Expression / pose |
|---|---|---|---|
| 1 | Dadi | split | Hand on chest, eyes wet, proud, about to faint from joy |
| 2 | Dadi | grabbed from you | Back of hand on forehead, looking at the sky, wronged on your behalf |
| 3 | Dadi | you grabbed | Clutching heart, head turned away, cannot look at you |
| 4 | Dadi | fall | Both hands on head, mouth open, staring at the cloth |
| 5 | Ammi | split | Arms folded, one eyebrow up, tiny approving nod |
| 6 | Ammi | grabbed from you | Looking sideways for the culprit, one hand reaching down toward her chappal |
| 7 | Ammi | you grabbed | Chappal raised in one hand, dead stare straight at the viewer |
| 8 | Ammi | fall | A chappal in each hand, lips pressed, deciding who is first |
| 9 | Chacha | split | Finger raised, pleased with himself, mid-sentence |
| 10 | Chacha | grabbed from you | Leaning in, hand on your shoulder side, counting points on his fingers |
| 11 | Chacha | you grabbed | Glasses lowered, tutting, finger wagging |
| 12 | Chacha | fall | Both palms up in "I told you", eyes closed, shaking head |

Priority B (Gol Roti; 3 images, Ammi at the tawa with a rolling pin):

| # | Situation | Expression / pose |
|---|---|---|
| 13 | Roti puffed | Trying not to smile, chin up, rolling pin resting on shoulder |
| 14 | Roti cloud | Head tilted, squinting at the roti held between two fingers |
| 15 | Roti burnt | Rolling pin pointed at the door, other hand on hip |

Priority C (nice to have):

| # | Elder | Situation | Expression / pose |
|---|---|---|---|
| 16 | Ammi | Custom dish check | Peering into a pot lid, suspicious |
| 17 | Dadi | Welcome back note | Peeking from behind her dupatta edge, has gossip |
| 18 | Chacha | Boards / breakdown | Holding a newspaper, pointing at a number |

If art time is short: one neutral image per elder (3 total) and reuse for every outcome; then add 7, 4, 12 first (the funniest three).

Elder choice per reveal: random per reader, but never the same elder twice in a row for the same reader. Roti is always Ammi.

---

## 5. Demo script (3 minutes; two devices: laptop on the projector, phone in hand)

Before going on stage: phone already seated as "Bilal" with plate = grab, sitting alone. A few seeded guests at the table, one stain. Laptop on the poster in a fresh private window.

| Time | Do | Say |
|---|---|---|
| 0:00 | Poster on screen | "Peshawar says it is the most hospitable city in the world. We built the test." Point at the live %. |
| 0:20 | Tap `Sit down`, type a judge's first name, enter | "No sign-up. Supabase anonymous sign-in. It will remember you." |
| 0:35 | Search "chapli", pick a dish someone has → duplicate notice → `Mine is better` | "Someone already brought it. This is Peshawar, we bring it anyway." |
| 0:50 | Plate card: read the rules line, tap `"You have it, please"` | "This answer goes to a row only I can read. Row level security. The person opposite cannot see it, even in dev tools." |
| 1:05 | Table appears, seated opposite Bilal (phone). Bowl lifts | "Bilal is on my phone. He has already decided." Let the reveal play: grabbed from you. |
| 1:20 | Read the elder line aloud | "Every result gets one AI line from Dadi, Ammi or Chacha." Hold up the phone: it shows Bilal's own different line. |
| 1:35 | Scroll sideways, tap an offline guest → `Sit opposite` → reveal | "I can walk along and sit opposite anyone, once. They are offline. Their plate still answers for them." |
| 1:55 | Point at a stain, tap it | "Both grabbed here. The kabab fell. The stain is permanent and anonymous." |
| 2:05 | Tap top-left % → breakdown | "And this is the real number. Every offer, every grab. Realtime." |
| 2:20 | Boards icon → flick Points, Best host | "Points for the hungry. Best host for the ones your mother compares you to." |
| 2:30 | Gol Roti: draw a bad circle | Read Ammi's line. Let the room laugh. |
| 2:45 | Back to table, tap the empty seat → share sheet with QR / link on screen | "The seat opposite you is empty. Scan it. Sit down. Show us who you are." |
| 3:00 | Stop | |

If the network dies on stage: fallback lines are local, the reveal still plays; skip Gol Roti and go straight to the share step.

---

## 6. Cut order (cut from the top when time runs short)

1. **Gol Roti** → hide the top-right teaser and the roti board tab.
2. **Custom dishes** → the 100 fixed dishes only; "no results" copy becomes: `Nobody here has heard of "{text}". Pick from the list.`
3. **Category numbers** → chips without counts.
4. **Location + foreign line** → no city labels, drop the foreign-guest line from the breakdown and board.
5. **Elders** → reveal shows title + sub only (section 3.7). If only the AI is cut, keep the fallback lines in 3.15 with no images.
6. **Best host board** → three tabs become two (Points, Peshawar's number).
7. **Duplicate notice** → dishes can repeat silently.

Never cut: name → dish → secret plate answer (RLS) → seating → reveal with points → stain → live %. That is the whole pitch.

Build order for the remaining time: schema + RLS + reveal function → table + seating + realtime → reveal animation with fallback lines → walk-over → % + breakdown → profile + welcome back → boards → share → poster → then the cut list in reverse.

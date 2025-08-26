import React, { useEffect, useMemo, useState } from "react";
import { motion } from "framer-motion";
import { Share2, RotateCw, Trophy, Sparkles } from "lucide-react";

function HashtagIcon({ className = "h-4 w-4" }) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      width="24"
      height="24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden
      focusable="false"
    >
      <line x1="4" y1="9" x2="20" y2="9" />
      <line x1="4" y1="15" x2="20" y2="15" />
      <line x1="10" y1="3" x2="8" y2="21" />
      <line x1="16" y1="3" x2="14" y2="21" />
      <title>#</title>
    </svg>
  );
}

const CHALLENGES = {
  chaotic: [
    "Run through a store yelling ‘I’m late for my Minecraft speedrun!’ ⏱️",
    "Blast elevator music on a speaker in public 🎶",
    "Wear your hoodie backwards in class/at work all day 🧢",
    "Order food in a fake accent for the whole convo 🎭",
    "Try to convince a stranger that today is Halloween 🎃",
    "Talk only in song lyrics for 10 minutes 🎤",
    "Start clapping randomly in a quiet place 👏",
    "Run like Naruto in a crowded spot 🏃‍♂️",
    "Switch the language on your phone and survive 1 hour 🌍",
    "Balance something random on your head while walking 🪑",
    "Do a cartwheel in a grocery aisle 🤸",
    "Pretend to be an NPC in a game for 3 minutes 🎮",
    "Introduce yourself to someone as a celebrity 😎",
    "Start a slow clap in a random place 👏",
    "Ask someone directions to a place that doesn’t exist 🗺️",
    "Put socks over your shoes and walk outside 🧦",
    "Stand in line somewhere you don’t need to be 🚶",
    "Say “bruh” after every sentence for 10 minutes 💀",
    "Whisper dramatically when you talk 🤫",
    "Walk backwards for 2 minutes 🚶‍♂️",
    "Pretend your phone is a walkie-talkie 📻",
    "Shout ‘plot twist!’ at a random moment 🎬",
    "Hold an imaginary umbrella when it’s not raining ☔",
    "Only hop on one leg for 1 minute 🦘",
    "Yell ‘subscribe to me’ in a random lobby 🎤",
    "Eat a food combo that should not exist 🤮",
    "Spam a group chat with only GIFs until someone notices 📱",
    "Change your phone wallpaper to something cursed 👹",
  ],
  social: [
    "Post your cringiest old photo with zero context 📸",
    "Comment ‘👀’ under 10 random posts 👀",
    "Slide into a DM with just a riddle ❓",
    "Post an Instagram story with the caption ‘send help’ 🆘",
    "Tag 3 friends in a post that has nothing to do with them 🌪️",
    "Tweet ‘who tryna get sturdy rn?’ 💃",
    "Call a friend and hang up immediately 📞",
    "Duet a TikTok but just stare at the camera 😐",
    "Write a dramatic breakup letter to pizza 🍕",
    "Use a random filter and act like it’s normal 🤡",
    "Post your oldest meme to your story 😂",
    "Say ‘wyd’ to someone you haven’t spoken to in 6 months 🫡",
    "React to posts only with vegetables 🥦",
    "Tag a celeb in a random comment 🏆",
    "Send only voice messages for 10 minutes 🎙️",
    "Reply to someone with only emojis for 5 mins 🔠",
    "Ask your group chat if they believe in aliens 👽",
    "Make a poll about something dumb 🗳️",
    "Post the most random pic in your gallery 📷",
    "Use all caps in your next 5 messages 🔊",
    "Pretend your keyboard is broken and text weird 🪲",
    "Only reply ‘ok’ to everyone for 20 mins ✅",
    "Say goodnight at 3pm 🌙",
    "Tell someone ‘you look like a Roblox character’ 🎮",
    "Confuse someone by starting a convo with ‘so anyway…’ 🤔",
    "Add everyone on Snap with Bitmoji filters 🧑‍🎤",
    "Make a fake inspirational quote post 📜",
    "React ‘🔥🔥🔥’ to your boss/teacher’s post 💥",
  ],
  random: [
    "Eat a lemon slice raw 🍋",
    "Do 20 jumping jacks in public 🏋️",
    "Balance a spoon on your nose 🥄",
    "Spin in circles until dizzy then walk straight 🌀",
    "Take a selfie with the nearest trash can 🗑️",
    "Say the alphabet backwards 🤯",
    "Wear sunglasses indoors for 15 minutes 🕶️",
    "Sing the first line of a random song loudly 🎶",
    "Hold your breath while walking across a room 🌊",
    "Talk in a British accent for 5 minutes 🇬🇧",
    "Do pushups in the most random spot 💪",
    "Lick your elbow (try lol) 👅",
    "Count to 50 backwards 🔢",
    "Pretend to be a waiter in a fast food joint 🍔",
    "Say meow every time someone says your name 🐱",
    "Draw a mustache on yourself with marker 🖊️",
    "Make your ringtone max volume then call yourself 📱",
    "Put 5 socks on one foot 🧦",
    "Write a fake fortune and hide it in a cookie 🥠",
    "Take a photo lying down in a weird place 📸",
    "Drink water like it’s a fine wine 🍷",
    "Stare at someone then look away fast 👀",
    "Wave at random cars 🚗",
    "Wear two jackets in hot weather 🧥",
    "Start counting loudly until someone notices 🔊",
    "Clap every time someone finishes talking 👏",
    "Introduce yourself to yourself in the mirror 🪞",
  ],
  devious: [
    "Switch a friend’s ringtone to something embarrassing 📱",
    "Reply ‘wrong person’ after someone texts you 😈",
    "Move someone’s stuff slightly out of place 👀",
    "Like your crush’s really old pic 😏",
    "Put salt in someone’s drink (but safe lol) 🧂",
    "Pretend you forgot your own name 🫠",
    "Send only gibberish to someone for 10 min 🔡",
    "Text ‘we need to talk’ then go silent 😬",
    "Hide the remote from your family 📺",
    "Change your friend’s nickname in a group chat 📝",
    "Swap sugar with salt in a sugar jar 🍚",
    "Steal your friend’s seat when they get up 🪑",
    "Turn off someone’s autocorrect 📱",
    "Pretend to be asleep mid-conversation 😴",
    "Eat someone’s snack and deny it 🍪",
    "Pretend not to know a close friend for a minute 🙃",
    "Secretly rearrange app icons on someone’s phone 📲",
    "Set someone’s alarm to 3am 😴",
    "Write ‘kick me’ on paper & stick it 📝",
    "Mimic everything someone says for 5 min 🪞",
    "Switch languages on a device 🌍",
    "Pretend to be locked out of your house 🔑",
    "Blame Alexa/Siri for something 💻",
    "Set volume to max before playing audio 🔊",
    "Tell someone their zipper is down when it’s not 👖",
    "Say you lost something important, then reveal it 🙄",
    "Send a risky text then say ‘jk’ 📩",
    "Hide utensils during dinner 🍴",
  ],
  freewill: [
    "Sleep in a sleeping bag on a subway 🚇",
    "Set up a tent in your living room and chill ⛺",
    "Pretend you live in IKEA for 30 min 🛋️",
    "Do a karaoke performance in public 🎤",
    "Walk around with a sign saying ‘free hugs’ 🤗",
    "Dress like it’s Halloween today 👻",
    "Start pretending the floor is lava in public 🔥",
    "Sit at a bus stop reading a cereal box 📦",
    "Bring a chair and just sit in the middle of a park 🪑",
    "Wear pajamas outside like it’s normal 😴",
    "Talk to a stranger like you’re in a movie 🎬",
    "Pretend your life is a vlog for 5 min 🎥",
    "Set up a fake protest for pineapple pizza 🍍",
    "Act like a tourist in your own city 📸",
    "Ride an escalator backwards 🚶",
    "Have a picnic in the weirdest spot 🌳",
    "Make a fake newscast in public 🎤",
    "Carry a massive stuffed animal everywhere 🧸",
    "Do yoga in the subway 🧘",
    "Pretend to fall asleep mid-step 😴",
    "Bring a sleeping mask to class/work 💤",
    "Pretend to interview strangers with fake mic 🎤",
    "Start applauding random things 👏",
    "Hold a mirror and stare at people with it 🪞",
    "Dress like a superhero for no reason 🦸",
    "Walk around holding a plunger like it’s normal 🚽",
    "Use chopsticks for every food 🍴",
    "Talk to a plant like it’s your bestie 🌱",
  ],
  clipfarm: [
    "Pour milk on yourself in a store 🥛",
    "Drop a watermelon dramatically 🍉",
    "Fall in slow motion in public 🎬",
    "Do parkour over the smallest thing 🏃",
    "Slam dunk a sandwich in a trash can 🥪",
    "Walk into a store with a cape like a superhero 🦸",
    "Throw popcorn everywhere at a movie 🎥",
    "Dance battle a stranger in Walmart 🕺",
    "Stage dive into a pile of pillows 🤘",
    "Sit in a shopping cart and get pushed 🛒",
    "Do the mannequin challenge in 2025 🧍",
    "Pour soda dramatically on the floor 🥤",
    "Do pushups in a line at Starbucks ☕",
    "Pretend to be a store employee for 1 min 🛍️",
    "Cartwheel in McDonald’s 🍔",
    "Try to sell random items to strangers 📦",
    "Slip on a banana peel IRL 🍌",
    "Pretend the floor is lava in a store 🔥",
    "Recreate a viral TikTok cringe scene 📱",
    "Dance like no one’s watching (but they are) 💃",
    "Do jumping jacks in an elevator 🛗",
    "Hide in the clothing racks 👕",
    "Stage a fake paparazzi shoot 📸",
    "Yell ‘plot twist’ and run away 🏃",
    "Balance cereal boxes on your head in aisle 🥣",
    "Pretend to faint then pop back up 😵",
    "Microwave something random in public 🔔",
    "Make a fake commercial in the store 🛒",
  ],
};

const CATEGORY_META = {
  chaotic: { label: "Chaotic", emoji: "😂" },
  social: { label: "Social", emoji: "🔗" },
  random: { label: "Random", emoji: "🎲" },
  devious: { label: "Devious", emoji: "😈" },
  freewill: { label: "FreeWill", emoji: "🌀" },
  clipfarm: { label: "ClipFarm", emoji: "🎥" },
};

const dateKey = (d = new Date()) => d.toISOString().slice(0, 10);
const yesterdayKey = () => {
  const d = new Date();
  d.setDate(d.getDate() - 1);
  return dateKey(d);
};

function combineChallenges() {
  return Object.values(CHALLENGES).flat();
}

function globalDailyChallenge(dateStr) {
  const all = combineChallenges();
  let seed = 0;
  for (let i = 0; i < dateStr.length; i++) seed = (seed * 31 + dateStr.charCodeAt(i)) >>> 0;
  const idx = seed % all.length;
  return all[idx];
}

function pickRandom(arr) {
  return arr[Math.floor(Math.random() * arr.length)];
}

function runTests() {
  try {
    const keys = Object.keys(CHALLENGES);
    console.assert(keys.length === 6, "Expected 6 categories");
    for (const k of keys) {
      const len = CHALLENGES[k].length;
      console.assert(len >= 25, `Category ${k} should have at least 25 dares, got ${len}`);
    }
    const d1 = globalDailyChallenge("2025-01-01");
    const d2 = globalDailyChallenge("2025-01-01");
    console.assert(d1 === d2, "globalDailyChallenge should be deterministic per day");
    const sample = pickRandom([1, 2, 3, 4, 5]);
    console.assert([1, 2, 3, 4, 5].includes(sample), "pickRandom returns element from array");
    console.log("Smoke tests passed ✅");
  } catch (e) {
    console.warn("Smoke tests encountered an issue", e);
  }
}

export default function App() {
  const [category, setCategory] = useState("chaotic");
  const [isSpinning, setIsSpinning] = useState(false);
  const [spinDeg, setSpinDeg] = useState(0);
  const [result, setResult] = useState("");
  const [streak, setStreak] = useState(0);
  const [lastSpin, setLastSpin] = useState("");
  const today = dateKey();

  useEffect(() => {
    runTests();
    const s = parseInt(localStorage.getItem("spinquest_streak") || "0", 10);
    const l = localStorage.getItem("spinquest_last") || "";
    setStreak(Number.isFinite(s) ? s : 0);
    setLastSpin(l);
  }, []);

  useEffect(() => {
    localStorage.setItem("spinquest_streak", String(streak));
    localStorage.setItem("spinquest_last", lastSpin);
  }, [streak, lastSpin]);

  const daily = useMemo(() => globalDailyChallenge(today), [today]);

  function updateStreakOnSpin() {
    if (lastSpin === today) return;
    if (lastSpin === yesterdayKey()) setStreak((s) => s + 1);
    else setStreak(1);
    setLastSpin(today);
  }

  async function spin() {
    if (isSpinning) return;
    setIsSpinning(true);
    const newDeg = 360 * (5 + Math.floor(Math.random() * 4)) + Math.floor(Math.random() * 360);
    setSpinDeg((prev) => prev + newDeg);

    const selected = pickRandom(CHALLENGES[category]);

    setTimeout(() => {
      setResult(selected);
      updateStreakOnSpin();
      setIsSpinning(false);
    }, 1800);
  }

  async function share() {
    const text = `I just did today’s #DailySpinDare: ${result || daily}\nJoin in: dailyspindare.com 🎡`;
    try {
      if (navigator.share) {
        await navigator.share({ text });
      } else {
        await navigator.clipboard.writeText(text);
        alert("Copied share text! Paste anywhere with #DailySpinDare ✨");
      }
    } catch (e) {
      console.log(e);
    }
  }

  return (
    <div className="min-h-screen w-full bg-gradient-to-b from-yellow-200 via-pink-200 to-purple-300 text-slate-900 font-sans">
      <header className="max-w-4xl mx-auto px-6 pt-8 pb-4 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="h-10 w-10 rounded-2xl bg-gradient-to-r from-yellow-500 to-pink-700 text-white grid place-items-center shadow-md animate-bounce">
            <Sparkles className="h-5 w-5" />
          </div>
          <div>
            <h1 className="text-3xl font-extrabold leading-tight bg-gradient-to-r from-yellow-500 to-pink-700 bg-clip-text text-transparent">
              Daily Spin Dare
            </h1>
            <p className="text-sm text-slate-700">Spin. Do the dare. Post #DailySpinDare.</p>
          </div>
        </div>
        <div className="flex items-center gap-2 text-sm text-slate-700">
          <Trophy className="h-4 w-4" />
          <span>
            Streak: <b>{streak}</b>
          </span>
        </div>
      </header>

      <section className="max-w-4xl mx-auto px-6">
        <div className="flex flex-wrap items-center gap-2">
          {Object.keys(CHALLENGES).map((key) => (
            <button
              key={key}
              onClick={() => setCategory(key)}
              disabled={isSpinning}
              className={
                "px-4 py-2 rounded-2xl border text-sm shadow-md transition active:scale-95 " +
                (category === key
                  ? "bg-gradient-to-r from-yellow-500 to-pink-700 text-white border-transparent"
                  : "bg-white hover:bg-slate-50 border-slate-200")
              }
            >
              <span className="mr-1">{CATEGORY_META[key].emoji}</span>
              {CATEGORY_META[key].label}
            </button>
          ))}
        </div>
      </section>

      <section className="max-w-4xl mx-auto px-6 mt-6 grid md:grid-cols-2 gap-6 items-center">
        <div className="relative mx-auto aspect-square w-full max-w-sm">
          <motion.div
            animate={{ rotate: spinDeg }}
            transition={{ duration: 1.8, ease: "easeInOut" }}
            className="absolute inset-0 rounded-full shadow-xl"
            style={{
              background:
                "conic-gradient(from 0deg, #fde68a 0 20%, #f9a8d4 20% 40%, #d8b4fe 40% 60%, #fde68a 60% 80%, #f9a8d4 80% 100%)",
            }}
          />

          <div className="absolute inset-10 rounded-full bg-white/80 backdrop-blur grid place-items-center border border-slate-200">
            <div className="text-center px-6">
              <div className="text-xs uppercase tracking-wider text-slate-500">Category</div>
              <div className="text-lg font-semibold mt-1">
                {CATEGORY_META[category].emoji} {CATEGORY_META[category].label}
              </div>
              <button
                onClick={spin}
                disabled={isSpinning}
                className="mt-4 inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-white bg-gradient-to-r from-yellow-500 to-pink-700 hover:opacity-90 active:scale-95 shadow"
              >
                <RotateCw className={"h-4 w-4 " + (isSpinning ? "animate-spin" : "")} />
                {isSpinning ? "Spinning…" : "Spin the wheel"}
              </button>
            </div>
          </div>

          <div className="absolute -top-3 left-1/2 -translate-x-1/2">
            <div className="w-0 h-0 border-l-8 border-r-8 border-b-[18px] border-l-transparent border-r-transparent border-b-pink-700" />
          </div>
        </div>

        <div className="space-y-4">
          <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
            <div className="text-xs uppercase tracking-wider text-slate-500">Your Dare</div>
            <div className="text-xl font-semibold mt-1 min-h-[2.5rem]">{result || "Spin to get a dare!"}</div>
            <div className="mt-4 flex flex-wrap gap-2">
              <button
                onClick={share}
                disabled={!result && !daily}
                className="inline-flex items-center gap-2 px-4 py-2 rounded-xl border border-slate-200 bg-white hover:bg-slate-50 active:scale-95"
              >
                <Share2 className="h-4 w-4" />
                Share #DailySpinDare
              </button>
              <a
                href="https://www.tiktok.com/tag/dailyspindare"
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 px-4 py-2 rounded-xl border border-slate-200 bg-white hover:bg-slate-50"
              >
                <HashtagIcon className="h-4 w-4" />
                See #DailySpinDare
              </a>
            </div>
          </div>

          <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
            <div className="text-xs uppercase tracking-wider text-slate-500">Today’s Global Dare</div>
            <div className="text-lg mt-1">{daily}</div>
            <button
              onClick={() => setResult(daily)}
              className="mt-3 text-sm px-3 py-1.5 rounded-lg bg-gradient-to-r from-yellow-500 to-pink-700 text-white hover:opacity-90 active:scale-95"
            >
              Use this instead
            </button>
          </div>

          <p className="text-xs text-slate-600">
            Be smart & safe: keep it legal, don’t damage property, get consent where needed. Post with <b>#DailySpinDare</b> if you do it.
          </p>
        </div>
      </section>

      <footer className="max-w-4xl mx-auto px-6 py-10 text-center text-xs text-slate-600">
        Built for chaos • No login • Streaks saved locally
      </footer>
    </div>
  );
}

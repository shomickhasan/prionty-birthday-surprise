window.SURPRISE_CONFIG = Object.freeze({
  recipient: "Prionty Apu",
  birthday: {
    display: "03 DECEMBER 2026",
    short: "03 December 2026",
    numeric: "03 / 12 / 26"
  },
  loading: {
    messages: [
      "Initializing a special surprise...",
      "Loading a little happiness...",
      "Preparing something extraordinary...",
      "Recipient identified: Prionty Apu",
      "Special date: 03 December 2026",
      "Surprise ready."
    ],
    stepDuration: 570,
    reducedMotionDuration: 1300,
    captions: ["INITIALIZING", "GATHERING DETAILS", "ALMOST THERE", "READY"]
  },
  welcome: {
    titlePrefix: "Hello, ",
    titleSuffix: "!",
    lines: [
      "আজকের দিনটা একটু বিশেষ।",
      "তাই ভাবলাম, সাধারণভাবে Wish না করে একটু অন্যভাবে করা যাক।",
      "আপনার জন্য ছোট্ট একটা Surprise আছে!"
    ],
    button: "Let's Begin"
  },
  question: {
    prompt: "আপনি কি জানেন, আজকের দিনটা কেন এত বিশেষ?",
    options: [
      {
        label: "কারণ আজ আমার জন্মদিন!",
        response: "একদম ঠিক! তাহলে আজকের দিনটা আপনার মতোই বিশেষ হওয়াই তো উচিত।"
      },
      {
        label: "নিশ্চয়ই কোনো Surprise আছে!",
        response: "আপনার অনুমান একদম ঠিক—একটা ছোট্ট Surprise তো আছেই!"
      },
      {
        label: "আগে Surprise-টা দেখান!",
        response: "বেশ, আর অপেক্ষা নয়। চলুন, Surprise-টা দেখা যাক!"
      }
    ],
    continue: "দেখি তাহলে →"
  },
  portrait: {
    image: "pic.jpg",
    crop: { x: 0.445, y: 0.092, width: 0.162, height: 0.299 },
    message: "In a world full of zeros and ones, you are truly one of a kind.",
    birthdayMessage: "Happy Birthday, Prionty Apu!",
    fallback: "ছবিটি লোড করা যায়নি। তবে আপনার জন্য শুভেচ্ছাটা ঠিকই রইল।",
    replay: "Replay Animation",
    continue: "আরও একটু Surprise বাকি আছে!",
    cellSize: { desktop: 5.6, mobile: 4.8 },
    maxDevicePixelRatio: 1.5
  },
  cake: {
    wishButton: "Make a Wish",
    countdown: ["৩", "২", "১"],
    countdownInterval: 760,
    smokeDelay: 1250
  },
  celebration: {
    date: "03 December 2026",
    message: "আপনার জীবনের প্রতিটি দিন সুন্দর হোক, প্রতিটি স্বপ্ন পূরণ হোক, আর আপনার মুখের হাসিটা সবসময় এমনই থাকুক।",
    continue: "The Surprise Isn't Over Yet..."
  },
  reaction: {
    prompt: "আচ্ছা প্রিয়ন্তী আপু, Surprise-টা কেমন লাগছে?",
    options: [
      {
        label: "অনেক সুন্দর হয়েছে!",
        response: "এটা শুনে সত্যিই খুব ভালো লাগল, Prionty Apu! আপনার এই হাসিটুকুই ছিল সারপ্রাইজের সবচেয়ে সুন্দর অংশ।"
      },
      {
        label: "ভালোই তো!",
        response: "‘ভালোই তো’—এটাও দারুণ রিভিউ! আপনার জন্য ছোট্ট এই আয়োজনটা ভালো লেগেছে জেনে খুশি হলাম।"
      },
      {
        label: "এত কষ্ট করার কী দরকার ছিল?",
        response: "কোনো কষ্টই হয়নি, Prionty Apu—আপনার বিশেষ দিনটাকে একটু সুন্দর করে তুলতেই এই ছোট্ট আয়োজন।"
      }
    ],
    continue: "একটা ছোট্ট নোট আছে →"
  },
  letter: {
    openButton: "Open Letter",
    body: "প্রিয় Prionty Apu,\n\nআপনার জন্মদিনে রইল অনেক আন্তরিক শুভেচ্ছা। নতুন বছরটি আপনার জন্য বয়ে আনুক সুস্থতা, আনন্দ আর প্রিয় মানুষদের সঙ্গে সুন্দর অনেক মুহূর্ত।\n\nআপনার প্রতিটি নতুন সকাল হোক আশায় ভরা, আর প্রতিটি ছোট্ট সাফল্য এনে দিক বড় একটুখানি হাসি।",
    signoff: "অনেক শুভকামনায়,\nআপনার এই ছোট্ট সারপ্রাইজ",
    continue: "শেষের শুভেচ্ছাটা দেখি →"
  },
  ending: {
    replay: "Replay Experience"
  },
  motion: {
    stageTransition: 620,
    matrixDuration: 1550,
    portraitReveal: 3300,
    typingCharacterDelay: 39,
    birthdayMessageDelay: 500,
    matrixColumnsGap: 19,
    matrixTrailLength: 12,
    ambientParticleCount: 72,
    celebrationParticleCount: 150,
    reducedMotion: false
  },
  colors: {
    gold: "#D4AF37",
    goldLight: "#F0D98A",
    olive: "#829C36"
  }
});

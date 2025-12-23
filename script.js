// Stories Database
const stories = {
  english: [
    {
      name: "Brave Lion",
      content:
        "Once upon a time, there was a brave lion named Leo. He lived in a magical forest. Leo loved to help all the animals. One day, a little rabbit got lost. Leo helped the rabbit find its way home. All the animals loved Leo for his kindness!",
    },
    {
      name: "Magic Forest",
      content:
        "In a faraway land, there was a magical forest. The trees glowed with rainbow colors. Little fairies danced in the moonlight. Every flower had a special power. Children who entered the forest felt happy and safe. The magic forest protected all creatures.",
    },
    {
      name: "Space Quest",
      content:
        "Zoey was a brave astronaut. She flew her rocket to outer space. She saw beautiful planets and twinkling stars. She found a friendly alien named Zorp. Together they explored the moon and found treasure. They became best friends forever!",
    },
    {
      name: "Castle Mystery",
      content:
        "A long time ago, there was a beautiful castle. Inside, there lived a kind princess. One day, a mystery appeared in the castle. The princess found a hidden treasure room. Inside were toys, candies, and magical crystals. Everyone celebrated and had a big party!",
    },
  ],
  marathi: [
    {
      name: "साहसी सिंह",
      content:
        "एक वेळी एक साहसी सिंह होता ज्याचे नाव लिओ होते. तो एक जादुई जंगलात राहत होता. लिओला सर्व प्राण्यांची मदत करायला आवडायचे. एक दिवस एक छोटे सार्‍यने मार्ग हरवून गेला. लिओने सार्‍याला घर शोधून देण्यात मदत केली. सर्व प्राणी लिओला त्याच्या दयाळूपणासाठी प्रेम करत होते!",
    },
    {
      name: "जादुई जंगल",
      content:
        "एक दूरच्या देशात एक जादुई जंगल होता. झाडे इंद्रधनुष्य रंगांनी चमकत होती. लहान परीही चांदण्यात नाचत होत्या. प्रत्येक फूलाला विशेष शक्ती होती. जंगलात आलेल्या मुलांना खुशी वाटायची. जादुई जंगल सर्व प्राण्यांचे रक्षण करायचे.",
    },
    {
      name: "अंतराळ प्रवास",
      content:
        "झोई एक साहसी अंतराळ यात्री होती. तिने आपली रॉकेट बाहेरील अंतराळात उडवली. तिने सुंदर ग्रह आणि चमकत्या तारे पाहिले. तिला झोर्प नावाचा एक मैत्रीपूर्ण एलियन मिळाला. त्यांनी मिळून चंद्र शोधून काढला आणि खजिना शोधला. ते कायमस्वरूपी सर्वोत्तम मित्र बनले!",
    },
    {
      name: "किल्ल्याचे रहस्य",
      content:
        "बर्‍याच वर्षांपूर्वी एक सुंदर किल्ला होता. त्यात एक दयाळू राजकुमारी राहत होती. एक दिवस किल्ल्यात एक रहस्य दिसला. राजकुमारीने एक लपलेली खजिना खोली शोधून काढली. त्यात खेळणी, मिठाई आणि जादुई क्रिस्टल होती. सगळ्यांनी एक मोठी पार्टी साजली!",
    },
  ],
}

const countingEmojis = ["🍎", "🍊", "🍋", "🍌", "🍉", "🍓"]
const alphabetQuestions = {
  english: [
    { question: "Pick the letter A", correct: "A", options: ["A", "B", "C"] },
    { question: "Pick the letter B", correct: "B", options: ["A", "B", "C"] },
    { question: "Pick the letter C", correct: "C", options: ["A", "B", "C"] },
  ],
  marathi: [
    { question: "अ निवडा", correct: "अ", options: ["अ", "आ", "इ"] },
    { question: "आ निवडा", correct: "आ", options: ["अ", "आ", "इ"] },
    { question: "इ निवडा", correct: "इ", options: ["अ", "आ", "इ"] },
  ],
}

const memoryPairs = ["🌟", "🎨", "❤️", "🚀", "🌈", "😂", "🎵", "🌺"]

// Language and current story tracking
let currentLanguage = "english"
let currentStoryIndex = 0
let isSpeaking = false
let currentMemoryCards = []
let flippedCards = []

// Initialize
document.addEventListener("DOMContentLoaded", () => {
  updateLanguage()
  displayStory(0)
  setupNameInput()
  initializeMemoryGame()
})

// Language Toggle
document.getElementById("langBtn").addEventListener("click", () => {
  currentLanguage = currentLanguage === "english" ? "marathi" : "english"
  updateLanguage()
})

function updateLanguage() {
  const isMarathi = currentLanguage === "marathi"

  // Update button text
  document.getElementById("langBtn").textContent = isMarathi ? "English" : "हिंदी"

  // Update all labels
  document.getElementById("title").textContent = isMarathi ? "बालकांचे शिक्षण साहस" : "Kids Adventure Learning"
  document.getElementById("subtitle").textContent = isMarathi
    ? "मराठीत वाचा, ऐका आणि बोला"
    : "Read, Listen & Speak English"
  document.getElementById("selectStory").textContent = isMarathi ? "कहानी निवडा:" : "Select a Story:"
  document.getElementById("readingTitle").textContent = isMarathi ? "📖 वाचन" : "📖 Reading"
  document.getElementById("listeningTitle").textContent = isMarathi ? "🔊 ऐकणे" : "🔊 Listening"
  document.getElementById("listenText").textContent = isMarathi ? "कहानी ऐका" : "Listen to Story"
  document.getElementById("stopText").textContent = isMarathi ? "थांबा" : "Stop"
  document.getElementById("soundsTitle").textContent = isMarathi ? "🎵 आवाज" : "🎵 Sounds"
  document.getElementById("actionsTitle").textContent = isMarathi ? "🎉 मजेदार क्रिया" : "🎉 Fun Actions"

  document.getElementById("countingTitle").textContent = isMarathi ? "🔢 गणना खेळ" : "🔢 Counting Game"
  document.getElementById("countingInst").textContent = isMarathi
    ? "वस्तूंची गणना करण्यासाठी बटण दाबा!"
    : "Click the button to count objects!"
  document.getElementById("countBtnText").textContent = isMarathi ? "गणना सुरू करा" : "Start Counting"

  document.getElementById("alphabetTitle").textContent = isMarathi ? "🔤 अक्षर खेळ" : "🔤 Alphabet Game"
  document.getElementById("alphabetInst").textContent = isMarathi ? "योग्य अक्षर निवडा!" : "Pick the correct letter!"

  document.getElementById("memoryTitle").textContent = isMarathi ? "🎮 स्मृती जुळवा" : "🎮 Memory Match"
  document.getElementById("memoryInst").textContent = isMarathi ? "जोडी जुळवा!" : "Match the pairs!"

  document.getElementById("drawingTitle").textContent = isMarathi ? "🎨 इमोजी रेखाटन" : "🎨 Emoji Drawing"
  document.getElementById("drawingInst").textContent = isMarathi
    ? "मजेदार इमोजी संयोजन तयार करा!"
    : "Create fun emoji combinations!"

  document.getElementById("soundMatchTitle").textContent = isMarathi ? "🎵 ध्वनी जुळवा खेळ" : "🎵 Sound Match Game"
  document.getElementById("soundMatchInst").textContent = isMarathi
    ? "ध्वनी ऐका आणि जुळवा!"
    : "Listen and match the sound!"
  document.getElementById("playMatchText").textContent = isMarathi ? "ध्वनी चाला करा" : "Play Sound"

  document.getElementById("nameTitle").textContent = isMarathi ? "✏️ तुमचे नाव लिहा" : "✏️ Write Your Name"
  document.getElementById("colorTitle").textContent = isMarathi ? "🎨 पार्श्वभूमी बदला" : "🎨 Change Background"

  // Update story names
  stories[currentLanguage].forEach((story, index) => {
    document.getElementById(`story${index}Name`).textContent = story.name
  })

  // Update input placeholder
  document.getElementById("nameInput").placeholder = isMarathi ? "तुमचे नाव टाइप करा..." : "Type your name..."
  document.getElementById("clearText").textContent = isMarathi ? "साफ करा" : "Clear"

  // Redisplay current story
  displayStory(currentStoryIndex)
}

// Story Selection
document.querySelectorAll(".story-btn").forEach((btn) => {
  btn.addEventListener("click", function () {
    currentStoryIndex = Number.parseInt(this.dataset.story)
    displayStory(currentStoryIndex)
    animateChar("bounce")
  })
})

function displayStory(index) {
  const story = stories[currentLanguage][index]
  document.getElementById("storyContent").textContent = story.content
  currentStoryIndex = index
}

// Listen Button
document.getElementById("listenBtn").addEventListener("click", () => {
  const story = stories[currentLanguage][currentStoryIndex]
  speakText(story.content)
})

// Stop Button
document.getElementById("stopBtn").addEventListener("click", () => {
  window.speechSynthesis.cancel()
  isSpeaking = false
})

function speakText(text) {
  if (isSpeaking) {
    window.speechSynthesis.cancel()
    isSpeaking = false
    return
  }

  const utterance = new SpeechSynthesisUtterance(text)

  // Language-specific settings
  if (currentLanguage === "marathi") {
    utterance.lang = "mr-IN"
  } else {
    utterance.lang = "en-US"
  }

  utterance.rate = 0.9
  utterance.pitch = 1.2
  utterance.volume = 1

  utterance.onstart = () => {
    isSpeaking = true
  }

  utterance.onend = () => {
    isSpeaking = false
  }

  window.speechSynthesis.speak(utterance)
}

// Sound Effects using Web Audio API
function playSound(type) {
  const audioContext = new (window.AudioContext || window.webkitAudioContext)()
  const oscillator = audioContext.createOscillator()
  const gainNode = audioContext.createGain()

  oscillator.connect(gainNode)
  gainNode.connect(audioContext.destination)

  switch (type) {
    case "moo":
      oscillator.frequency.setValueAtTime(100, audioContext.currentTime)
      oscillator.frequency.exponentialRampToValueAtTime(50, audioContext.currentTime + 0.5)
      gainNode.gain.setValueAtTime(0.3, audioContext.currentTime)
      gainNode.gain.exponentialRampToValueAtTime(0.01, audioContext.currentTime + 0.5)
      oscillator.start(audioContext.currentTime)
      oscillator.stop(audioContext.currentTime + 0.5)
      break

    case "woof":
      oscillator.frequency.setValueAtTime(400, audioContext.currentTime)
      gainNode.gain.setValueAtTime(0.3, audioContext.currentTime)
      gainNode.gain.exponentialRampToValueAtTime(0.01, audioContext.currentTime + 0.2)
      oscillator.start(audioContext.currentTime)
      oscillator.stop(audioContext.currentTime + 0.2)
      break

    case "beep":
      oscillator.frequency.setValueAtTime(800, audioContext.currentTime)
      gainNode.gain.setValueAtTime(0.2, audioContext.currentTime)
      gainNode.gain.exponentialRampToValueAtTime(0.01, audioContext.currentTime + 0.1)
      oscillator.start(audioContext.currentTime)
      oscillator.stop(audioContext.currentTime + 0.1)
      break

    case "bell":
      oscillator.frequency.setValueAtTime(1200, audioContext.currentTime)
      gainNode.gain.setValueAtTime(0.2, audioContext.currentTime)
      gainNode.gain.exponentialRampToValueAtTime(0.01, audioContext.currentTime + 0.3)
      oscillator.start(audioContext.currentTime)
      oscillator.stop(audioContext.currentTime + 0.3)
      break
  }

  animateChar("spin")
}

// Fun Actions with Sound
function playAction(type) {
  const audioContext = new (window.AudioContext || window.webkitAudioContext)()
  const oscillator = audioContext.createOscillator()
  const gainNode = audioContext.createGain()

  oscillator.connect(gainNode)
  gainNode.connect(audioContext.destination)

  switch (type) {
    case "clap":
      gainNode.gain.setValueAtTime(0.3, audioContext.currentTime)
      gainNode.gain.exponentialRampToValueAtTime(0.01, audioContext.currentTime + 0.1)
      oscillator.frequency.setValueAtTime(200, audioContext.currentTime)
      oscillator.start(audioContext.currentTime)
      oscillator.stop(audioContext.currentTime + 0.1)
      animateChar("bounce")
      break

    case "dance":
      playNote(audioContext, 440, 0.1)
      playNote(audioContext, 550, 0.1)
      playNote(audioContext, 660, 0.1)
      animateChar("dance")
      break

    case "sing":
      playNote(audioContext, 500, 0.2)
      playNote(audioContext, 600, 0.2)
      animateChar("bounce")
      break
  }
}

function playNote(audioContext, frequency, duration) {
  const oscillator = audioContext.createOscillator()
  const gainNode = audioContext.createGain()

  oscillator.connect(gainNode)
  gainNode.connect(audioContext.destination)

  oscillator.frequency.setValueAtTime(frequency, audioContext.currentTime)
  gainNode.gain.setValueAtTime(0.2, audioContext.currentTime)
  gainNode.gain.exponentialRampToValueAtTime(0.01, audioContext.currentTime + duration)

  oscillator.start(audioContext.currentTime)
  oscillator.stop(audioContext.currentTime + duration)
}

function playCountingGame() {
  const randomCount = Math.floor(Math.random() * 5) + 1
  const objectsDiv = document.getElementById("countingObjects")
  objectsDiv.innerHTML = ""

  for (let i = 0; i < randomCount; i++) {
    const emoji = countingEmojis[Math.floor(Math.random() * countingEmojis.length)]
    const span = document.createElement("span")
    span.textContent = emoji
    objectsDiv.appendChild(span)
  }

  // Read the count aloud
  speakText(currentLanguage === "marathi" ? `${randomCount} वस्तू` : `${randomCount}`)
  animateChar("bounce")
}

function playAlphabetGame() {
  const questions = alphabetQuestions[currentLanguage]
  const randomQ = questions[Math.floor(Math.random() * questions.length)]

  document.getElementById("alphabetQuestion").textContent = randomQ.question

  const optionsDiv = document.getElementById("alphabetOptions")
  optionsDiv.innerHTML = ""

  randomQ.options.forEach((option) => {
    const btn = document.createElement("button")
    btn.className = "action-btn"
    btn.style.background = "linear-gradient(135deg, #667eea, #764ba2)"
    btn.style.color = "white"
    btn.textContent = option
    btn.onclick = () => checkAlphabetAnswer(option, randomQ.correct)
    optionsDiv.appendChild(btn)
  })
}

function checkAlphabetAnswer(selected, correct) {
  if (selected === correct) {
    speakText(currentLanguage === "marathi" ? "योग्य!" : "Correct!")
    animateChar("dance")
  } else {
    speakText(currentLanguage === "marathi" ? "पुन्हा प्रयत्न करा!" : "Try again!")
  }
}

function initializeMemoryGame() {
  const pairs = [...memoryPairs, ...memoryPairs]
  currentMemoryCards = pairs.sort(() => Math.random() - 0.5)
  renderMemoryGame()
}

function renderMemoryGame() {
  const grid = document.getElementById("memoryGrid")
  grid.innerHTML = ""

  currentMemoryCards.forEach((emoji, index) => {
    const card = document.createElement("div")
    card.className = "memory-card"
    card.dataset.index = index
    card.textContent = flippedCards.includes(index) ? emoji : "?"
    card.onclick = () => flipMemoryCard(index, emoji)
    grid.appendChild(card)
  })
}

function flipMemoryCard(index, emoji) {
  if (flippedCards.includes(index) || flippedCards.length >= 2) return

  flippedCards.push(index)
  renderMemoryGame()

  if (flippedCards.length === 2) {
    if (currentMemoryCards[flippedCards[0]] === currentMemoryCards[flippedCards[1]]) {
      speakText("Match!")
      setTimeout(() => {
        flippedCards = []
        renderMemoryGame()
      }, 1000)
    } else {
      setTimeout(() => {
        flippedCards = []
        renderMemoryGame()
      }, 1000)
    }
  }
}

function selectEmoji(emoji) {
  document.getElementById("selectedEmoji").textContent = emoji
  animateChar("spin")
}

function clearCanvas() {
  document.getElementById("selectedEmoji").textContent = "😊"
}

function playSoundMatchGame() {
  const sounds = ["moo", "woof", "beep", "bell"]
  const randomSound = sounds[Math.floor(Math.random() * sounds.length)]
  playSound(randomSound)

  const matchBtn = document.getElementById("matchResult")
  matchBtn.style.display = "inline-block"
  matchBtn.textContent = currentLanguage === "marathi" ? "सुनवून पहा!" : "Listen!"
}

// Name Input with Rainbow Animation
function setupNameInput() {
  document.getElementById("nameInput").addEventListener("input", function () {
    const name = this.value
    const rainbowName = document.getElementById("rainbowName")

    if (name.length === 0) {
      rainbowName.textContent = ""
      return
    }

    const colors = ["#FF6B6B", "#4ECDC4", "#FFE66D", "#95E1D3", "#FF8C94", "#A8E6CF"]

    rainbowName.innerHTML = name
      .split("")
      .map((char, index) => {
        const color = colors[index % colors.length]
        return `<span style="color: ${color}; animation: pulse 0.6s ease ${index * 0.1}s;">${char}</span>`
      })
      .join("")
  })
}

// Background Color Change
function changeBackground(color) {
  document.body.style.background = `linear-gradient(135deg, ${color}, ${adjustColor(color)})`
  animateChar("spin")
}

function adjustColor(color) {
  const num = Number.parseInt(color.replace("#", ""), 16)
  const amt = 30
  const usePound = true

  const R = Math.min(255, (num >> 16) + amt)
  const G = Math.min(255, ((num >> 8) & 0x00ff) + amt)
  const B = Math.min(255, (num & 0x0000ff) + amt)

  return (usePound ? "#" : "") + (0x1000000 + R * 0x10000 + G * 0x100 + B).toString(16).slice(1)
}

// Character Animation
function animateChar(animation) {
  const char = document.getElementById("animatedChar")
  char.style.animation = "none"
  setTimeout(() => {
    char.style.animation = `${animation} 0.6s ease`
  }, 10)
}

document.addEventListener("DOMContentLoaded", () => {
  playAlphabetGame()
})

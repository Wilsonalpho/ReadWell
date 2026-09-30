/* ReadWell — word family data.
   Each family is one flip book: a fixed rime (the right page) and a stack of
   onsets (the left flap). Every onset + rime here makes a real word a young
   reader can picture. */

const LEVELS = [
  { id: 1, name: 'Short a', hint: 'Start here!' },
  { id: 2, name: 'Short i', hint: '' },
  { id: 3, name: 'Short o', hint: '' },
  { id: 4, name: 'Short u', hint: '' },
  { id: 5, name: 'Short e', hint: '' },
  { id: 6, name: 'Big endings', hint: 'Two letters at the end' },
  { id: 7, name: 'Magic e & long sounds', hint: 'Sneaky long vowels' },
  { id: 8, name: 'Vowel teams', hint: 'Two vowels working together' },
];

const FAMILIES = [
  { rime: 'at', level: 1, color: '#ef4444', words: [
    { on: 'b', emoji: '🦇' }, { on: 'c', emoji: '🐱' }, { on: 'h', emoji: '🎩' },
    { on: 'm', emoji: '🧘' }, { on: 'p', emoji: '🤚' }, { on: 'r', emoji: '🐀' },
    { on: 's', emoji: '🪑' }, { on: 'f', emoji: '🍔' }, { on: 'fl', emoji: '🛞' },
    { on: 'ch', emoji: '💬' }, { on: 'th', emoji: '👉' },
  ]},
  { rime: 'an', level: 1, color: '#f97316', words: [
    { on: 'c', emoji: '🥫' }, { on: 'f', emoji: '🪭' }, { on: 'm', emoji: '👨' },
    { on: 'p', emoji: '🍳' }, { on: 'r', emoji: '🏃' }, { on: 't', emoji: '🟤' },
    { on: 'v', emoji: '🚐' }, { on: 'pl', emoji: '📋' }, { on: 'sc', emoji: '🖨️' },
    { on: 'br', emoji: '🌾' },
  ]},
  { rime: 'ap', level: 1, color: '#f59e0b', words: [
    { on: 'c', emoji: '🧢' }, { on: 'l', emoji: '🦵' }, { on: 'm', emoji: '🗺️' },
    { on: 'n', emoji: '😴' }, { on: 't', emoji: '🚰' }, { on: 'z', emoji: '⚡' },
    { on: 'g', emoji: '🕳️' }, { on: 'cl', emoji: '👏' }, { on: 'tr', emoji: '🪤' },
    { on: 'sn', emoji: '🫰' },
  ]},
  { rime: 'ag', level: 1, color: '#eab308', words: [
    { on: 'b', emoji: '👜' }, { on: 'r', emoji: '🧻' }, { on: 't', emoji: '🏷️' },
    { on: 'w', emoji: '🐕' }, { on: 'fl', emoji: '🚩' }, { on: 'dr', emoji: '🚛' },
  ]},
  { rime: 'ad', level: 1, color: '#84cc16', words: [
    { on: 'b', emoji: '👎' }, { on: 'd', emoji: '👨' }, { on: 'h', emoji: '🎒' },
    { on: 'm', emoji: '😠' }, { on: 's', emoji: '😢' }, { on: 'p', emoji: '📝' },
    { on: 'gl', emoji: '😄' },
  ]},

  { rime: 'in', level: 2, color: '#22c55e', words: [
    { on: 'b', emoji: '🗑️' }, { on: 'f', emoji: '🐟' }, { on: 'p', emoji: '📌' },
    { on: 't', emoji: '🥫' }, { on: 'w', emoji: '🏆' }, { on: 'ch', emoji: '🧒' },
    { on: 'sk', emoji: '🖐️' }, { on: 'sp', emoji: '🌀' }, { on: 'gr', emoji: '😁' },
    { on: 'tw', emoji: '👯' }, { on: 'th', emoji: '📏' },
  ]},
  { rime: 'ig', level: 2, color: '#10b981', words: [
    { on: 'b', emoji: '🐘' }, { on: 'd', emoji: '⛏️' }, { on: 'f', emoji: '🫐' },
    { on: 'p', emoji: '🐷' }, { on: 'w', emoji: '💇' }, { on: 'tw', emoji: '🌿' },
  ]},
  { rime: 'ip', level: 2, color: '#14b8a6', words: [
    { on: 'd', emoji: '🥣' }, { on: 'l', emoji: '👄' }, { on: 'r', emoji: '📄' },
    { on: 's', emoji: '🥤' }, { on: 't', emoji: '💡' }, { on: 'z', emoji: '🤐' },
    { on: 'ch', emoji: '🍟' }, { on: 'dr', emoji: '💧' }, { on: 'fl', emoji: '🔄' },
    { on: 'sk', emoji: '⏭️' }, { on: 'tr', emoji: '🧳' }, { on: 'sn', emoji: '✂️' },
  ]},
  { rime: 'it', level: 2, color: '#06b6d4', words: [
    { on: 'b', emoji: '🍪' }, { on: 'f', emoji: '💪' }, { on: 'h', emoji: '🏏' },
    { on: 'k', emoji: '🧰' }, { on: 'l', emoji: '🕯️' }, { on: 'p', emoji: '🕳️' },
    { on: 's', emoji: '🪑' }, { on: 'qu', emoji: '✋' },
  ]},
  { rime: 'id', level: 2, color: '#0ea5e9', words: [
    { on: 'k', emoji: '🧒' }, { on: 'l', emoji: '🍯' }, { on: 'd', emoji: '🎲' },
    { on: 'h', emoji: '🙈' }, { on: 'sl', emoji: '🛝' }, { on: 'gr', emoji: '▦' },
  ]},

  { rime: 'op', level: 3, color: '#3b82f6', words: [
    { on: 'h', emoji: '🐰' }, { on: 'm', emoji: '🧹' }, { on: 'p', emoji: '🍭' },
    { on: 't', emoji: '🔝' }, { on: 'c', emoji: '👮' }, { on: 'st', emoji: '🛑' },
    { on: 'dr', emoji: '💧' }, { on: 'sh', emoji: '🛍️' }, { on: 'ch', emoji: '🪓' },
  ]},
  { rime: 'ot', level: 3, color: '#6366f1', words: [
    { on: 'c', emoji: '🛏️' }, { on: 'd', emoji: '⚫' }, { on: 'h', emoji: '🔥' },
    { on: 'p', emoji: '🍲' }, { on: 'j', emoji: '✍️' }, { on: 'n', emoji: '🚫' },
    { on: 'pl', emoji: '🌱' }, { on: 'sh', emoji: '📸' }, { on: 'sp', emoji: '🔴' },
    { on: 'tr', emoji: '🐴' },
  ]},
  { rime: 'og', level: 3, color: '#8b5cf6', words: [
    { on: 'd', emoji: '🐶' }, { on: 'f', emoji: '🌫️' }, { on: 'h', emoji: '🐗' },
    { on: 'j', emoji: '🏃' }, { on: 'l', emoji: '🪵' }, { on: 'fr', emoji: '🐸' },
    { on: 'c', emoji: '⚙️' },
  ]},

  { rime: 'ug', level: 4, color: '#a855f7', words: [
    { on: 'b', emoji: '🐛' }, { on: 'h', emoji: '🤗' }, { on: 'j', emoji: '🫙' },
    { on: 'm', emoji: '☕' }, { on: 'r', emoji: '🧶' }, { on: 't', emoji: '🚜' },
    { on: 'pl', emoji: '🔌' }, { on: 'sl', emoji: '🐌' }, { on: 'sn', emoji: '🛏️' },
  ]},
  { rime: 'un', level: 4, color: '#d946ef', words: [
    { on: 'b', emoji: '🍞' }, { on: 'f', emoji: '🎉' }, { on: 'r', emoji: '🏃' },
    { on: 's', emoji: '☀️' }, { on: 'st', emoji: '😵' }, { on: 'sp', emoji: '🕸️' },
  ]},
  { rime: 'ut', level: 4, color: '#ec4899', words: [
    { on: 'c', emoji: '✂️' }, { on: 'h', emoji: '🛖' }, { on: 'n', emoji: '🥜' },
    { on: 'b', emoji: '👉' }, { on: 'sh', emoji: '🤫' },
  ]},
  { rime: 'ub', level: 4, color: '#f43f5e', words: [
    { on: 'c', emoji: '🐻' }, { on: 'r', emoji: '🧽' }, { on: 't', emoji: '🛁' },
    { on: 'cl', emoji: '🎉' }, { on: 'gr', emoji: '🐛' },
  ]},

  { rime: 'ed', level: 5, color: '#ef4444', words: [
    { on: 'b', emoji: '🛏️' }, { on: 'f', emoji: '🍽️' }, { on: 'r', emoji: '🔴' },
    { on: 'l', emoji: '🚦' }, { on: 'w', emoji: '💒' }, { on: 'sl', emoji: '🛷' },
    { on: 'sh', emoji: '🏚️' },
  ]},
  { rime: 'en', level: 5, color: '#f97316', words: [
    { on: 'h', emoji: '🐔' }, { on: 'p', emoji: '🖊️' }, { on: 't', emoji: '🔟' },
    { on: 'd', emoji: '🦁' }, { on: 'm', emoji: '👬' }, { on: 'wh', emoji: '❓' },
    { on: 'th', emoji: '➡️' },
  ]},
  { rime: 'et', level: 5, color: '#f59e0b', words: [
    { on: 'g', emoji: '🫳' }, { on: 'j', emoji: '✈️' }, { on: 'n', emoji: '🥅' },
    { on: 'p', emoji: '🐕' }, { on: 's', emoji: '🍽️' }, { on: 'w', emoji: '💧' },
    { on: 'v', emoji: '🩺' }, { on: 'l', emoji: '🔓' }, { on: 'm', emoji: '🤝' },
    { on: 'y', emoji: '⏳' },
  ]},

  { rime: 'ell', level: 6, color: '#84cc16', words: [
    { on: 'b', emoji: '🔔' }, { on: 's', emoji: '🏪' }, { on: 'w', emoji: '🌊' },
    { on: 'f', emoji: '🍂' }, { on: 't', emoji: '🗣️' }, { on: 'y', emoji: '📢' },
    { on: 'sh', emoji: '🐚' }, { on: 'sm', emoji: '👃' }, { on: 'sp', emoji: '✨' },
  ]},
  { rime: 'ick', level: 6, color: '#22c55e', words: [
    { on: 'k', emoji: '🦵' }, { on: 'l', emoji: '👅' }, { on: 'p', emoji: '⛏️' },
    { on: 's', emoji: '🤒' }, { on: 't', emoji: '✔️' }, { on: 'br', emoji: '🧱' },
    { on: 'ch', emoji: '🐤' }, { on: 'st', emoji: '🥢' }, { on: 'tr', emoji: '🎩' },
    { on: 'qu', emoji: '🐇' },
  ]},
  { rime: 'ock', level: 6, color: '#14b8a6', words: [
    { on: 'l', emoji: '🔒' }, { on: 'r', emoji: '🪨' }, { on: 's', emoji: '🧦' },
    { on: 'd', emoji: '⚓' }, { on: 'cl', emoji: '🕐' }, { on: 'bl', emoji: '🧱' },
    { on: 'fl', emoji: '🐑' }, { on: 'kn', emoji: '🚪' },
  ]},
  { rime: 'uck', level: 6, color: '#0ea5e9', words: [
    { on: 'd', emoji: '🦆' }, { on: 'l', emoji: '🍀' }, { on: 'b', emoji: '🪙' },
    { on: 't', emoji: '🛏️' }, { on: 'tr', emoji: '🚚' }, { on: 'st', emoji: '🪤' },
    { on: 'cl', emoji: '🐔' },
  ]},
  { rime: 'ing', level: 6, color: '#3b82f6', words: [
    { on: 'k', emoji: '👑' }, { on: 'r', emoji: '💍' }, { on: 's', emoji: '🎤' },
    { on: 'w', emoji: '🪽' }, { on: 'br', emoji: '🎁' }, { on: 'sw', emoji: '🛝' },
    { on: 'st', emoji: '🐝' }, { on: 'th', emoji: '📦' }, { on: 'spr', emoji: '🌸' },
  ]},
  { rime: 'and', level: 6, color: '#6366f1', words: [
    { on: 'b', emoji: '🎸' }, { on: 'h', emoji: '✋' }, { on: 'l', emoji: '🛬' },
    { on: 's', emoji: '🏖️' }, { on: 'st', emoji: '🧍' }, { on: 'gr', emoji: '👵' },
  ]},

  { rime: 'ake', level: 7, color: '#8b5cf6', words: [
    { on: 'c', emoji: '🎂' }, { on: 'l', emoji: '🏞️' }, { on: 'r', emoji: '🍂' },
    { on: 'b', emoji: '🥖' }, { on: 'm', emoji: '🔨' }, { on: 't', emoji: '🤲' },
    { on: 'w', emoji: '⏰' }, { on: 'sn', emoji: '🐍' }, { on: 'sh', emoji: '🤝' },
    { on: 'fl', emoji: '❄️' }, { on: 'br', emoji: '🛑' },
  ]},
  { rime: 'ice', level: 7, color: '#a855f7', words: [
    { on: 'm', emoji: '🐭' }, { on: 'r', emoji: '🍚' }, { on: 'n', emoji: '👍' },
    { on: 'd', emoji: '🎲' }, { on: 'sl', emoji: '🍕' }, { on: 'tw', emoji: '2️⃣' },
    { on: 'pr', emoji: '🏷️' },
  ]},
  { rime: 'ine', level: 7, color: '#d946ef', words: [
    { on: 'n', emoji: '9️⃣' }, { on: 'l', emoji: '📏' }, { on: 'p', emoji: '🌲' },
    { on: 'v', emoji: '🍇' }, { on: 'sh', emoji: '✨' }, { on: 'm', emoji: '⛏️' },
    { on: 'f', emoji: '👌' }, { on: 'd', emoji: '🍽️' }, { on: 'sp', emoji: '🦴' },
  ]},
  { rime: 'ail', level: 7, color: '#ec4899', words: [
    { on: 'm', emoji: '📬' }, { on: 'n', emoji: '💅' }, { on: 'p', emoji: '🪣' },
    { on: 's', emoji: '⛵' }, { on: 't', emoji: '🐈' }, { on: 'r', emoji: '🚂' },
    { on: 'h', emoji: '🧊' }, { on: 'sn', emoji: '🐌' }, { on: 'tr', emoji: '🥾' },
  ]},
  { rime: 'eep', level: 7, color: '#f43f5e', words: [
    { on: 'sh', emoji: '🐑' }, { on: 'd', emoji: '🌊' }, { on: 'j', emoji: '🚙' },
    { on: 'k', emoji: '🤲' }, { on: 'p', emoji: '👀' }, { on: 'b', emoji: '📣' },
    { on: 'w', emoji: '😢' }, { on: 'sl', emoji: '😴' }, { on: 'sw', emoji: '🧹' },
    { on: 'cr', emoji: '🐛' }, { on: 'st', emoji: '🪜' },
  ]},
  { rime: 'ay', level: 7, color: '#f59e0b', words: [
    { on: 'd', emoji: '☀️' }, { on: 'h', emoji: '🌾' }, { on: 'p', emoji: '💰' },
    { on: 's', emoji: '🗣️' }, { on: 'w', emoji: '🛣️' }, { on: 'm', emoji: '🌷' },
    { on: 'cl', emoji: '🧱' }, { on: 'pl', emoji: '🧸' }, { on: 'tr', emoji: '🍽️' },
    { on: 'st', emoji: '🏠' }, { on: 'gr', emoji: '🐘' },
  ]},

  { rime: 'ain', level: 8, color: '#0ea5e9', words: [
    { on: 'r', emoji: '🌧️' }, { on: 'tr', emoji: '🚂' }, { on: 'ch', emoji: '⛓️' },
    { on: 'br', emoji: '🧠' }, { on: 'gr', emoji: '🌾' }, { on: 'pl', emoji: '📄' },
    { on: 'm', emoji: '⭐' }, { on: 'st', emoji: '🟤' }, { on: 'dr', emoji: '🚿' },
  ]},
  { rime: 'eat', level: 8, color: '#14b8a6', words: [
    { on: 'm', emoji: '🥩' }, { on: 's', emoji: '💺' }, { on: 'b', emoji: '🥁' },
    { on: 'h', emoji: '🔥' }, { on: 'n', emoji: '✨' }, { on: 'tr', emoji: '🍬' },
    { on: 'wh', emoji: '🌾' },
  ]},
  { rime: 'eed', level: 8, color: '#10b981', words: [
    { on: 's', emoji: '🌱' }, { on: 'f', emoji: '🍽️' }, { on: 'n', emoji: '🙏' },
    { on: 'w', emoji: '🌿' }, { on: 'sp', emoji: '🏎️' }, { on: 'r', emoji: '🪈' },
  ]},
  { rime: 'ee', level: 8, color: '#22c55e', words: [
    { on: 'b', emoji: '🐝' }, { on: 's', emoji: '👀' }, { on: 'tr', emoji: '🌳' },
    { on: 'thr', emoji: '3️⃣' }, { on: 'kn', emoji: '🦵' }, { on: 'fr', emoji: '🆓' },
    { on: 'fl', emoji: '🏃' },
  ]},
  { rime: 'oat', level: 8, color: '#f59e0b', words: [
    { on: 'b', emoji: '⛵' }, { on: 'c', emoji: '🧥' }, { on: 'g', emoji: '🐐' },
    { on: 'fl', emoji: '🎈' }, { on: 'thr', emoji: '🗣️' }, { on: 'm', emoji: '🏰' },
  ]},
  { rime: 'ight', level: 8, color: '#6366f1', words: [
    { on: 'l', emoji: '💡' }, { on: 'n', emoji: '🌙' }, { on: 'r', emoji: '➡️' },
    { on: 's', emoji: '👁️' }, { on: 'm', emoji: '💪' }, { on: 'f', emoji: '🥊' },
    { on: 't', emoji: '🤏' }, { on: 'br', emoji: '☀️' }, { on: 'fl', emoji: '✈️' },
    { on: 'kn', emoji: '🛡️' },
  ]},
  { rime: 'ool', level: 8, color: '#3b82f6', words: [
    { on: 'c', emoji: '🧊' }, { on: 'p', emoji: '🏊' }, { on: 't', emoji: '🔧' },
    { on: 'sch', emoji: '🏫' }, { on: 'st', emoji: '🪑' }, { on: 'dr', emoji: '💧' },
    { on: 'sp', emoji: '🧵' },
  ]},
  { rime: 'oon', level: 8, color: '#8b5cf6', words: [
    { on: 'm', emoji: '🌙' }, { on: 's', emoji: '⏳' }, { on: 'sp', emoji: '🥄' },
    { on: 'n', emoji: '🕛' }, { on: 'ball', emoji: '🎈' }, { on: 'cart', emoji: '📺' },
  ]},
];

FAMILIES.forEach((f, i) => {
  f.id = f.rime;
  f.index = i;
  f.words.forEach(w => { w.text = w.on + f.rime; w.family = f.rime; });
});

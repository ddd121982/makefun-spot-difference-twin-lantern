// Twin Lantern: six hand-placed scenes, eight differences each (48 total).
// Revised after counting: seven altered objects plus one right-only extra.
// Every object is drawn by render.js from this data; the right-hand picture
// applies each object's `alt` (recolour / hide / move / resize / flip), and
// `extras` exist only on the right. Coordinates live in a 600x380 panel.

export const PANEL_W = 600;
export const PANEL_H = 380;

const o = (t, x, y, s, c, alt) => ({ t, x, y, s, c, alt });
const hide = { hide: true };
const recolor = (c) => ({ c });
const move = (dx, dy) => ({ dx, dy });
const grow = (ds) => ({ ds });
const flip = { flip: true };

export const SCENES = [
  {
    id: "market", name: "Lantern Market", sub: "Dusk over the night stalls",
    sky: ["#2b2350", "#7a3b69", "#e88ca0"], ground: "#3a2b4f", groundY: 300,
    deco: "stars", time: 150,
    objects: [
      o("moon", 520, 62, 34, "#ffe9b8", recolor("#ffb8c9")),
      o("lantern", 90, 120, 26, "#ff5d5d", recolor("#ffd166")),
      o("lantern", 210, 96, 22, "#ffb84d"),
      o("lantern", 340, 118, 26, "#ff7ab6", hide),
      o("lantern", 460, 92, 20, "#7be0c3"),
      o("stall", 130, 292, 92, "#b5526d", recolor("#5d8fb5")),
      o("stall", 330, 292, 100, "#c97b4a"),
      o("stall", 510, 292, 84, "#7a5fb5"),
      o("cat", 238, 322, 30, "#2e2440", move(46, 0)),
      o("crate", 64, 330, 34, "#8a5a3b"),
      o("crate", 420, 334, 30, "#8a5a3b", grow(16)),
      o("sign", 282, 210, 44, "#ffd166", flip),
      o("bird", 150, 58, 16, "#1d1836"),
      o("bird", 400, 48, 13, "#1d1836"),
      o("flower", 560, 344, 18, "#ff7ab6"),
      o("flower", 30, 350, 15, "#ffd166"),
    ],
    extras: [o("lantern", 276, 150, 18, "#9be7ff")],
  },
  {
    id: "harbor", name: "Harbor Dawn", sub: "Fishing boats before the bell",
    sky: ["#8fd0e8", "#cdeffd", "#fff3d6"], ground: "#2e7fa8", groundY: 268,
    deco: "clouds", time: 150,
    objects: [
      o("sun", 96, 70, 36, "#ffd166", grow(-14)),
      o("cloud", 300, 60, 46, "#ffffff"),
      o("cloud", 492, 92, 38, "#ffffff", hide),
      o("lighthouse", 528, 238, 96, "#e4572e", recolor("#2e7fa8")),
      o("boat", 150, 300, 86, "#c94f4f", flip),
      o("boat", 360, 322, 70, "#3f7fbf"),
      o("sail", 150, 238, 52, "#fff7e6", recolor("#ffd166")),
      o("sail", 360, 268, 42, "#e8f6ff"),
      o("bird", 220, 110, 15, "#33566b", move(-52, 22)),
      o("bird", 430, 140, 12, "#33566b"),
      o("fish", 90, 348, 24, "#ffb84d", hide),
      o("fish", 470, 352, 20, "#ff7ab6"),
      o("crate", 250, 344, 30, "#8a5a3b"),
      o("buoy", 300, 300, 20, "#e4572e"),
    ],
    extras: [o("bird", 540, 52, 14, "#33566b")],
  },
  {
    id: "cabin", name: "Pine Cabin Snow", sub: "One warm window in the pines",
    sky: ["#16283f", "#33506e", "#7fa8c9"], ground: "#eef4fb", groundY: 292,
    deco: "snow", time: 160,
    objects: [
      o("moon", 84, 64, 30, "#f4f7ff"),
      o("pine", 60, 280, 120, "#1f4d3a"),
      o("pine", 150, 286, 96, "#27634a", grow(28)),
      o("pine", 470, 282, 116, "#1f4d3a", recolor("#7a4d8f")),
      o("pine", 552, 290, 92, "#27634a"),
      o("cabin", 308, 292, 150, "#7a4a2b"),
      o("window", 268, 248, 30, "#ffd166", recolor("#9be7ff")),
      o("window", 348, 248, 30, "#ffd166"),
      o("snowman", 448, 322, 44, "#ffffff", hide),
      o("sled", 150, 340, 52, "#c94f4f", flip),
      o("lantern", 308, 196, 20, "#ffb84d"),
      o("cat", 206, 338, 26, "#3a3a4a", move(-58, 0)),
      o("star", 250, 60, 14, "#ffe9b8"),
      o("star", 420, 44, 11, "#ffe9b8", hide),
    ],
    extras: [o("gift", 392, 344, 26, "#c94f4f")],
  },
  {
    id: "oasis", name: "Desert Oasis", sub: "Palms, dunes and one lost camel",
    sky: ["#f7c873", "#fde8c0", "#fff7e0"], ground: "#edc07a", groundY: 280,
    deco: "heat", time: 160,
    objects: [
      o("sun", 520, 66, 38, "#ff9f43"),
      o("palm", 110, 286, 128, "#2e8b57", flip),
      o("palm", 486, 290, 112, "#35a065"),
      o("pond", 300, 332, 150, "#4db6d9", recolor("#7be0c3")),
      o("camel", 392, 288, 74, "#c98d4b", move(-64, 0)),
      o("tent", 196, 300, 84, "#b5526d", hide),
      o("cactus", 56, 316, 52, "#2e8b57"),
      o("cactus", 556, 322, 44, "#35a065", grow(20)),
      o("bird", 250, 80, 15, "#7a4a2b"),
      o("bird", 340, 58, 12, "#7a4a2b", hide),
      o("flower", 238, 352, 16, "#ff7ab6"),
      o("crate", 452, 348, 28, "#8a5a3b"),
      o("sign", 140, 240, 40, "#8a5a3b", recolor("#c94f4f")),
    ],
    extras: [o("fish", 300, 330, 22, "#ff7ab6")],
  },
  {
    id: "rooftop", name: "Rooftop Garden", sub: "Tomatoes above the evening city",
    sky: ["#3d3a6e", "#8a5a8f", "#f2a65a"], ground: "#4a3f5e", groundY: 306,
    deco: "stars", time: 170,
    objects: [
      o("moon", 540, 58, 28, "#ffe9b8", hide),
      o("building", 70, 300, 110, "#2e2a4a"),
      o("building", 530, 300, 100, "#35305a", recolor("#5e3a5e")),
      o("window", 52, 210, 18, "#ffd166"),
      o("window", 88, 246, 18, "#ffd166", hide),
      o("window", 516, 226, 18, "#9be7ff"),
      o("greenhouse", 300, 302, 170, "#9be7ff"),
      o("plant", 220, 316, 54, "#35a065", grow(22)),
      o("plant", 382, 316, 54, "#2e8b57"),
      o("cat", 452, 330, 30, "#f2a65a", flip),
      o("lantern", 150, 150, 20, "#ff7ab6"),
      o("lantern", 300, 128, 22, "#ffd166", recolor("#7be0c3")),
      o("lantern", 450, 150, 20, "#9be7ff"),
      o("bird", 200, 70, 14, "#1d1836", move(70, 18)),
      o("flower", 120, 348, 18, "#ff7ab6"),
      o("crate", 330, 350, 30, "#8a5a3b"),
    ],
    extras: [o("star", 120, 52, 15, "#ffe9b8")],
  },
  {
    id: "reef", name: "Coral Reef", sub: "A turtle counts the anemones",
    sky: ["#0b3d5c", "#14608a", "#2e9db8"], ground: "#e8d8a8", groundY: 330,
    deco: "bubbles", time: 170,
    objects: [
      o("turtle", 300, 170, 84, "#35a065", flip),
      o("fish", 120, 110, 34, "#ffb84d", recolor("#ff7ab6")),
      o("fish", 470, 96, 30, "#ff7ab6"),
      o("fish", 520, 200, 26, "#ffd166", hide),
      o("fish", 84, 220, 24, "#7be0c3"),
      o("coral", 90, 330, 76, "#ff7a7a"),
      o("coral", 510, 332, 84, "#ff9f43", grow(-26)),
      o("coral", 300, 340, 60, "#c97bd9"),
      o("shell", 190, 352, 28, "#ffe9f2", move(58, 0)),
      o("starfish", 410, 354, 28, "#ff9f43"),
      o("seaweed", 160, 322, 66, "#2e8b57"),
      o("seaweed", 448, 318, 58, "#35a065", hide),
      o("bubble", 240, 80, 14, "#cdeffd"),
      o("bubble", 380, 60, 11, "#cdeffd"),
      o("crab", 356, 350, 34, "#e4572e", recolor("#3f7fbf")),
    ],
    extras: [o("fish", 210, 150, 22, "#9be7ff")],
  },
];

// The difference list of a scene: every altered object plus every extra.
export function differences(scene) {
  const list = [];
  scene.objects.forEach((obj, i) => {
    if (obj.alt) list.push({ key: "o" + i, x: obj.x, y: obj.y, r: Math.max(26, obj.s * 0.62), obj });
  });
  scene.extras.forEach((obj, i) => {
    list.push({ key: "x" + i, x: obj.x, y: obj.y, r: Math.max(26, obj.s * 0.9), obj });
  });
  return list;
}

export const TOTAL_DIFFS = SCENES.reduce((n, s) => n + differences(s).length, 0);

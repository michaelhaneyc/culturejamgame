
const GOLD = [240, 200, 80];
const GREEN = [90, 200, 120];
const PURPLE = [170, 110, 230];
const SKY_BLUE = [170, 220, 255];

const BOX_X = 30;
const BOX_Y = 290;
const BOX_W = 740;
const BOX_H = 300;
const TEXT_X = 55;
const TEXT_W = 690;  
const LINE_H = 24;

let hype = 50;
let reality = 50;
let credit = 0;
let shownHype = 50;     
let shownReality = 50;
let shownCredit = 0;


let state = "start";    
let screenNum = 0;
let flameType = "none"; 
let resultText = "";
let effectsText = "";
let charsShown = 0;     
let dayNumber = 1;
let currentScene = "tower"; 
let finalChoice = "";       
let endingTitle = "";
let endingText = "";
let resultSpeaker = ""; 


const screens = [

  { type: "scene", day: 1, scene: "tower" },
  {
    type: "text",
    who: "Narrator",
    text: "The great doors of Runic Tower swing open. Banners shimmer in the morning light: 'RUNIC: Magic for Everyone (Terms and Conditions Apply).' Baron Edlum Odorre, the most powerful wizard in the Realm, strides onto the balcony in a robe that is slightly too long for him."
  },
  {
    type: "text",
    who: "Baron Edlum Odorre",
    text: "'Welcome, Spelltechs! Today you join the greatest magical enterprise in history. Everything you see here, every spell, every wonder, flows from my own mastery. You are simply... here to witness it.'' Edlum snaps his fingers and a jet of golden sparks rise into the air like a dazzling fountain." 
  },
  {
    type: "text",
    who: "Martimus Thatch",
    text: "Behind a velvet curtain, a sweating half-elf is focused on maintaing his casting of the spell the Baron is currently taking credit for. 'Don't look so shocked. It's a team effort, right? Isn't it wonderful being part of his mastery!''"
  },
  {
    type: "text",
    who: "Belenda Spellwright",
    text: "'Hello! I'm Belenda Spellwright, Head of Public Enchantment. Three things to remember. HYPE is how much the public believes in Runic. REALITY is how much of it actually works. CREDIT is how much of your hard work the Baron has graciously accepted on your behalf. Keep them balanced!''"
  },
  {
    type: "choice",
    who: "Baron Edlum Odorre",
    text: "Spelltech! The Opening Ceremony needs a massive, over-the-top flame to light the new tower. It must burn bright enough to impress this crowd!",
    options: [
      {
        label: "Cast a real fire spell. It's hard and the effort drains you.",
        result: "You draw real power from the ley beneath the tower. The roaring flame ignites, steady and warm, and will burn for days. From the balcony, Edlum raises one hand. 'Behold, MY flame!'",
        hype: 10, reality: 15, credit: 15, flame: "real"
      },
      {
        label: "Cast a flashy illusion. Looks great, almost no effort.",
        result: "You conjure a roaring blaze of painted light. The crowd gasps. It is gorgeous. It is also completely cold to the touch. 'Magnificent!' says Edlum. 'Look how I summon fire without even trying!'",
        hype: 20, reality: -10, credit: 15, flame: "fake"
      }
    ]
  },
  {
    type: "choice",
    who: "Break Room",
    text: "After the ceremony, three coworkers are sitting around in the break room. Who do you talk to?",
    options: [
      {
        label: "Martimus Thatch",
        speaker: "Martimus Thatch",
        result: "'You did great,' he says, a little too brightly. 'The trick is not to resent it. Edlum's vision, our hands, if you want a promotion, then let him shine.'",
        hype: 5, reality: 0, credit: 5
      },
      {
        label: "Belenda Spellwright",
        speaker: "Belenda Spellwright",
        result: "'Smile, say synergy, and never answer a question directly,' she says. 'Oh, and don't mention you saw me in the Baron's study last night. Nothing happened. Obviously.'",
        hype: 10, reality: 0, credit: 0
      },
      {
        label: "Magnus the Meticulous",
        speaker: "Magnus the Meticulous",
        result: "The old dwarf doesn't look up from his tea. 'Bare minimum, lad. Do what they ask, not a cast more. The gold's good. The thinking's optional.'",
        hype: 0, reality: 5, credit: -5
      }
    ]
  },
  {
    type: "text",
    who: "Narrator",
    text: "You stand at the dormitory window and watch the magical flame flicker over the courtyard. Somewhere below, a crowd is still cheering for a wizard who left hours ago. Day 1 is over."
  },

  { type: "scene", day: 2, scene: "village" },
  {
    type: "text",
    who: "Day 2: LeyLinks",
    text: "The village of Duskmarch has never had magic. No glowing lanterns, no self-stirring cauldrons, no spells to keep the roof from leaking. Today, Runic is going to change that!"
  },
  {
    type: "text",
    who: "Baron Edlum Odorre",
    text: "Spelltech! LeyLinks will bring the ancient power of the leylines to every far-off village in the realm. My idea, of course. Visionary, really. Duskmarch goes live by noon. Make it look effortless!"
  },
  {
    type: "choice",
    who: "The Leyline Project",
    text: "Duskmarch sits far from the nearest leyline. How do you bring the power in?",
    options: [
      {
        label: "Place proper leystone anchors across the valley. Slow, but it holds.",
        result: "It takes the whole morning and your hands are blistered, but the leystones glow steady and blue. Duskmarch's lanterns light up and stay lit. Edlum arrives just as you finish. 'I laid every anchor myself,' he tells the villagers.",
        hype: 5, reality: 15, credit: 15
      },
      {
        label: "Stretch the nearest leyline thin across the valley without the safety anchors. The process is fast and shaky at best.",
        result: "Done in twenty minutes! The lanterns blaze to life and the villagers cheer. Then a cloud drifts overhead and the lights flicker. You decide that is a problem for later. 'Effortless,' says Edlum, taking a bow.",
        hype: 20, reality: -15, credit: 10
      }
    ]
  },
  {
    type: "choice",
    who: "Wren Warbles, a Villager",
    text: "An old villager squints at the glowing lanterns. 'Lovely. But what happens what all does this cost?'",
    options: [
      {
        label: "Tell her the truth: The fee is steep and it will be costly to maintain.",
        result: "Wren nods slowly. 'At least you're honest,' she says. Belenda watches from across the square with a furious scowl.",
        hype: -10, reality: 5, credit: 0
      },
      {
        label: "Use Belenda's script: 'Reliable magic, 99.9% of the time*'",
        result: "'Reliable! Affordable! Magical!' you recite a huge smile plastered across your face. Wren returns the smile and signs the long scroll without reading it. Belenda gives you a thumbs up!",
        hype: 15, reality: -5, credit: 0
      },
      {
        label: "Hand her the Terms and Conditions scroll.",
        result: "Wren unrolls forty feet of scroll and gives up around the second paragraph. 'Fine, fine,' she mutters, and signs. Nobody has ever read it, and nobody likely ever will.",
        hype: 5, reality: 0, credit: 0
      }
    ]
  },
  {
    type: "text",
    who: "Narrator",
    text: "That night, Duskmarch glows in the valley, steady for now. Whether it still glows tomorrow is another department's problem. Day 2 is over."
  },


  { type: "scene", day: 3, scene: "pad" },
  {
    type: "text",
    who: "Day 3: The Dragon Launch",
    text: "Runic's most ambitious project waits on the launch pad: Ashgrim, a very large and seeminly anxious-looking dragon. Today, Ashgrim will fly to the moon!"
  },
  {
    type: "text",
    who: "Baron Edlum Odorre",
    text: "The Moon Flight is my greatest vision yet! The moon is practically in our backyard, so prepare the dragon and give the crowd a spectacular show. And if it explodes, well, it's still a success. That's how learning works!"
  },
  {
    type: "choice",
    who: "Ashgrim the Dragon",
    text: "Ashgrim eyes you suspiciously. 'I have not slept in two days,' she growls. How do you prepare her?",
    options: [
      {
        label: "Let her rest and train her properly before the flight.",
        result: "Ashgrim sleeps for twelve hours and wakes up much friendlier. The launch is delayed and Edlum is furious, but the dragon is ready and hasn't set anyone on fire.",
        hype: -10, reality: 15, credit: 10
      },
      {
        label: "Cast a enegizer spell so she launches on schedule.",
        result: "A crackle of compulsion, and Ashgrim's eyes go wide. She will fly and hopefully the spell doesn't wear off before she can safely return. Edlum beams. 'On schedule! That's leadership.'",
        hype: 20, reality: -15, credit: 10
      }
    ]
  },
  {
    type: "choice",
    who: "The Launch",
    text: "Ashgrim thunders into the sky, climbs magnificently for about nine seconds, and then plunges into the sea in a ball of flame. The crowd is stunned. Belenda looks at you. What now?",
    options: [
      {
        label: "Admit it crashed. Ashgrim is safe, but the flight failed.",
        result: "'The flight failed,' you say. Silence. Then, to your relief, someone claps. Ashgrim waves a soggy wing from the waves. Edlum looks like he swallowed a lemon.",
        hype: -10, reality: 10, credit: 0
      },
      {
        label: "Use Belenda's line: 'Rapid unscheduled aerial rebalancing!'",
        result: "'Rapid unscheduled aerial rebalancing!' Belenda announces. 'A complete success!' The crowd, confused, applauds. Edlum nods gravely. 'We learned a lot today. Let's get a better dragon for the next one.'",
        hype: 15, reality: -10, credit: 0
      },
      {
        label: "Quietly catch Ashgrim with a net spell before anyone notices.",
        result: "You snatch the dragon from the waves with a shimmering net. Nobody sees you do it. Later, Edlum tells reporters his spell 'caught her at the last second.' Ashgrim says nothing to the interviewer, but she is looking at you and whispers, 'thank you'.",
        hype: 5, reality: 10, credit: 15
      }
    ]
  },
  {
    type: "text",
    who: "Narrator",
    text: "Later, you find Ashgrim sitting by the docks basking in the setting sun. 'Same time next week?' she asks, but you hear the exhaustion in her deep, cavernous voice. Day 3 is over."
  },

  { type: "scene", day: 4, scene: "road" },
  {
    type: "text",
    who: "Day 4: The Carriages",
    text: "Runic's enchanted carriages roll out of the workshop, polished and horseless. Each one is advertised as fully self-driving. You see a small wizard hat is visible poking out of the trunk of the nearest one."
  },
  {
    type: "text",
    who: "Baron Edlum Odorre",
    text: "Behold, the future of travel! Carriages that drive themselves. Fully autonomous. Perfectly safe. Coming next season! Edlum ignores a comment about how he has been saying that for the past three seasons."
  },
  {
    type: "choice",
    who: "The Test Drive",
    text: "The press arrives in two hours. The carriage cannot actually steer itself. What do you do?",
    options: [
      {
        label: "Lie flat on the floorboards and steer it by hand.",
        result: "It is cramped, dark, and smells like old boots. But the carriage glides down the road like a dream. The press applauds the miracle of autonomous travel. Edlum waves from the cushions. His weight is crushing down on you as you continue to hide in the floorboards",
        hype: 20, reality: -10, credit: 15
      },
      {
        label: "Cast a real pathfinding spell. It's clumsy but honest.",
        result: "Your spell does its best. The carriage trundles down the road, takes a wide turn, and gently parks in a hedge. The press is unimpressed, but it truly drove itself.",
        hype: -5, reality: 10, credit: 10
      },
      {
        label: "Tell Edlum the carriage isn't ready.",
        result: "'Isn't ready?' Edlum laughs. 'Everything is ready, Spelltech. It's just waiting for you to believe.' He walks away. Your calendar quietly fills with mandatory meetings.",
        hype: -10, reality: 10, credit: -10
      }
    ]
  },
  {
    type: "choice",
    who: "Magnus the Meticulous",
    text: "At lunch, Magnus finds you behind the carriage shed. 'Rough morning?' he says. 'You look like someone doing three jobs for one paycheck.'",
    options: [
      {
        label: "Take a long lunch with him. Rest is a spell too.",
        result: "You and Magnus share cold meat pies and say very little. For an hour, nobody casts anything. It is the best magic you have done all week.",
        hype: 0, reality: -5, credit: -10
      },
      {
        label: "Skip lunch and keep working.",
        result: "You eat a pie one-handed while recasting the carriage's steering. Magnus shakes his head. 'Gold's good, lad,' he says. 'But it doesn't buy back the hours.'",
        hype: 5, reality: 0, credit: 10
      },
      {
        label: "Ask Magnus to help fix the carriage properly.",
        result: "Magnus sighs the sigh of a man who has been asked to do something. But he picks up his tools. 'Don't tell anyone,' he mutters. 'Bad for my reputation.'",
        hype: 0, reality: 15, credit: 5
      }
    ]
  },
  {
    type: "text",
    who: "Narrator",
    text: "That evening, two enchanted carriages crash into each other. Thankfully, they are passanger free and the press is nowhere in sight. Day 4 is over."
  },

  { type: "scene", day: 5, scene: "stage" },
  {
    type: "text",
    who: "Day 5: The Grand Reveal",
    text: "A thousand spectators fill the amphitheater, with the Baron's name written in twinkling lights above the stage. Backstage, Martimus sweats, Belenda rehearses her smile, and Magnus is nowhere to be found."
  },
  {
    type: "text",
    who: "Baron Edlum Odorre",
    text: "My friends! Today I unveil everything: LeyLinks, dragon flights to the moon, and the carriages of tomorrow. All born of one mind! My own! And now, a demonstration of my personal, magnigicent magic!"
  },
  {
    type: "text",
    who: "Belenda Spellwright",
    text: "Quick note before the finale. The Baron wants you behind the curtain, and after this, I'm told there's a promotion. Or a disclaimer. Possibly both. Smile!"
  },
  {
    type: "choice",
    who: "The Grand Finale",
    text: "The crowd is waiting. Edlum raises his arms and every eye is on the stage. You are behind the curtain with the whole show in your hands. What do you do?",
    options: [
      {
        label: "Cast the finale for the Baron.",
        result: "The sky erupts kaledescopic lights. The crowd roars. 'MY magic!' cries Edlum. You stay behind the curtain and smile politely.",
        hype: 10, reality: 0, credit: 10, ending: "cover"
      },
      {
        label: "Put down your wand and walk out.",
        result: "You set your wand on a stool and walk toward the exit, where Magnus is conveniently leaning against the door. Behind you, the finale fizzles into a puff of smoke. Edlum is still talking.",
        hype: -10, reality: 0, credit: 0, ending: "quit"
      },
      {
        label: "Step onto the stage and tell everyone the truth.",
        result: "You walk into the spotlight. 'I have something to say about who really made all of this.' The curtain rises behind you, revealing Martimus mid-spell, Magnus with his tea, and a very large, still-damp dragon. Edlum's smile freezes.",
        hype: -15, reality: 15, credit: -20, ending: "expose"
      }
    ]
  },
  {
    type: "text",
    who: "Narrator",
    text: "The lights dim. The crowd murmurs. One way or another, the Grand Reveal is over, and so is your first week at Runic."
  }
];

function setup() {
  createCanvas(800, 600);
  textFont("Georgia");
  textAlign(LEFT, TOP);

 
}

function draw() {
  drawBackground();
  drawScene();

  if (state === "story" || state === "result") {
    drawSpeaker();
  }

  if (state === "start") {
    drawStartScreen();
  } else if (state === "howto") {
    drawHowToScreen();
  } else if (state === "story" || state === "result") {
    drawStoryBox();
  } else if (state === "end") {
    drawEndScreen();
  }

  if (state === "story" || state === "result" || state === "end") {
    drawMeters();
  }
}

function keyPressed() {

  if (key === "r" || key === "R") {
    resetGame();
    return false;
  }

  if (state === "start") {
    if (keyCode === ENTER) startGame();
    if (key === "h" || key === "H") state = "howto";
  } else if (state === "howto") {
    if (keyCode === ENTER) startGame();
  } else if (state === "story" || state === "result") {
    let body = getCurrentBody();
    let textDone = charsShown >= body.length;

    if (key === " ") {
      if (!textDone) {
        charsShown = body.length; 
      } else if (state === "result" || screens[screenNum].type === "text") {
        advanceStory();
      }
    }

    if (state === "story" && screens[screenNum].type === "choice" && textDone) {
      let pick = int(key) - 1;
      if (pick >= 0 && pick < screens[screenNum].options.length) {
        chooseOption(pick);
      }
    }
  }

  if (key === " ") return false; 
}

function resetGame() {
  hype = 50;
  reality = 50;
  credit = 0;
  shownHype = 50;
  shownReality = 50;
  shownCredit = 0;
  screenNum = 0;
  flameType = "none";
  charsShown = 0;
  finalChoice = "";
  currentScene = "tower";
  dayNumber = 1;
  state = "start";
}

function startGame() {
  state = "story";
  screenNum = 0;
  charsShown = 0;
  processMarkers();
}

  


function processMarkers() {
  while (screenNum < screens.length && screens[screenNum].type === "scene") {
    currentScene = screens[screenNum].scene;
    dayNumber = screens[screenNum].day;
    screenNum = screenNum + 1;
  }
}

function getCurrentBody() {
  if (state === "result") return resultText;
  return screens[screenNum].text;
}

function advanceStory() {
  screenNum = screenNum + 1;
  charsShown = 0;
  processMarkers();
  if (screenNum >= screens.length) {
    finishGame();
  } else {
    state = "story";
  }
}

function finishGame() {
  state = "end";

  if (credit >= 80) {
    endingTitle = "BURNOUT";
    endingText = "You cast every spell, lit every flame, and steered every carriage. Edlum claimed all of it. Mid-finale, your wand slips from your hand and you sit down on the floor. Nobody notices until the show ends. Somewhere, Magnus raises his tea in a small, knowing toast.";
  } else if (finalChoice === "cover" && hype >= 60) {
    endingTitle = "THE YES-WIZARD";
    endingText = "The crowd adores Edlum. Runic's stock soars. You are promoted to Senior Yes-Wizard, with a bigger desk, longer hours, and a seat behind a new and better curtain. Martimus tears up as he shakes your hand.";
  } else if (finalChoice === "cover") {
    endingTitle = "STILL BEHIND THE CURTAIN";
    endingText = "The finale goes well, but the realm has noticed the flickering lights and the soggy dragon. Runic limps on, and so do you: still behind the curtain, still missing from the program.";
  } else if (finalChoice === "quit") {
    endingTitle = "QUIT";
    endingText = "You walk out into the cool evening air. The gold was good, but the hours were not. Behind you, a half-elf is rushing to cast the finale alone. Magnus gives you a small nod. 'Welcome to the other side, lad.'";
  } else if (finalChoice === "expose" && reality >= 50) {
    endingTitle = "EXPOSED";
    endingText = "The crowd turns on Edlum, then on the stage lights, then on the Terms and Conditions. Journalists swarm Martimus, Magnus gets more attention than he wanted, and the Baron's robe finally trips him. Runic is reorganized into a cooperative.";
  } else {
    endingTitle = "EXPOSED, BUT NO ONE BELIEVES YOU";
    endingText = "You tell the truth. The crowd laughs. After all, you were the one who faked the flame, stretched the leyline thin, and hid in the trunk. You, it turns out, were part of the show. Edlum smiles and offers you a promotion for creative storytelling.";
  }
}

function chooseOption(index) {
  let o = screens[screenNum].options[index];

  hype = constrain(hype + o.hype, 0, 100);
  reality = constrain(reality + o.reality, 0, 100);
  credit = constrain(credit + o.credit, 0, 100);

  if (o.flame) flameType = o.flame;
  if (o.ending) finalChoice = o.ending;

  resultSpeaker = o.speaker || screens[screenNum].who;

  resultText = o.result;
  effectsText = "Hype " + formatChange(o.hype) + "    Reality " + formatChange(o.reality) + "    Credit " + formatChange(o.credit);
  charsShown = 0;
  state = "result";
}

function formatChange(n) {
  if (n > 0) return "+" + n;
  return "" + n;
}

function wrapText(str, maxWidth) {
  let words = str.split(" ");
  let lines = [];
  let line = "";

  for (let i = 0; i < words.length; i++) {
    let test = line === "" ? words[i] : line + " " + words[i];
    if (textWidth(test) > maxWidth && line !== "") {
      lines.push(line);
      line = words[i];
    } else {
      line = test;
    }
  }
  lines.push(line);
  return lines;
}

function drawParagraph(str, x, y, maxWidth, lineHeight, maxChars = Infinity) {
  let lines = wrapText(str, maxWidth);
  let used = 0;

  for (let i = 0; i < lines.length; i++) {
    let remaining = maxChars - used;
    if (remaining > 0) {
      text(lines[i].substring(0, remaining), x, y + i * lineHeight);
    }
    used += lines[i].length + 1; 
  }
  return y + lines.length * lineHeight;
}

function drawBackground() {
  background(22, 18, 48);
  noStroke();

  fill(255, 255, 255, 160);
  for (let i = 0; i < 40; i++) {
    ellipse((i * 137) % 800, 80 + (i * 71) % 200, 2, 2);
  }

  fill(235, 230, 200);
  ellipse(700, 160, 50, 50);
  fill(22, 18, 48);
  ellipse(714, 152, 44, 44);
}

function drawTower() {
  noStroke();

  fill(48, 40, 82);
  rect(354, 266, 92, 24);

  fill(58, 48, 95);
  quad(369, 165, 431, 165, 437, 266, 363, 266);

  stroke(42, 34, 72);
  strokeWeight(1);
  for (let by = 177; by < 266; by += 12) {
    let inset = 6 * (by - 165) / 101;
    line(369 - inset, by, 431 + inset, by);
  }
  noStroke();

  fill(25, 18, 45);
  rect(391, 176, 18, 24);
  ellipse(400, 176, 18, 16);
  fill(240, 200, 80, 70);
  rect(393, 178, 14, 22);

  fill(80, 68, 120);
  rect(350, 200, 100, 8, 2);
  stroke(80, 68, 120);
  strokeWeight(2);
  for (let bx = 356; bx <= 444; bx += 12) {
    line(bx, 188, bx, 200);
  }
  line(352, 188, 448, 188);
  noStroke();

  fill(...GOLD);
  for (let i = 0; i < 2; i++) {
    let wy = 220 + i * 22;
    rect(396, wy + 4, 8, 12);
    ellipse(400, wy + 4, 8, 8);
  }

  fill(110, 45, 75);
  triangle(356, 165, 444, 165, 400, 114);
  fill(80, 30, 55);
  rect(354, 161, 92, 6, 2);

  fill(70, 60, 90);
  rect(398, 104, 4, 12);
  fill(...GOLD);
  arc(400, 98, 26, 16, 0, PI);
}

function drawFlame() {
  noStroke();
  let wobbleW = sin(frameCount * 0.2) * 8;
  let wobbleH = sin(frameCount * 0.3) * 10;

  if (flameType === "real") {
    fill(255, 140, 0, 200);
    ellipse(400, 82, 28 + wobbleW * 0.8, 44 + wobbleH * 0.8);
    fill(255, 230, 100);
    ellipse(400, 88, 14, 24);
  } else if (flameType === "fake") {
    
    fill(120, 160, 255, 160);
    ellipse(400, 82, 30 + wobbleW * 0.8, 46 + wobbleH * 0.8);
    fill(200, 220, 255);
    ellipse(400, 88, 14, 24);
    fill(255, 255, 255, 200);
    ellipse(380 + sin(frameCount * 0.1) * 20, 66, 4, 4);
    ellipse(420 + cos(frameCount * 0.1) * 20, 72, 4, 4);
  }
}

function drawStartScreen() {
  noStroke();
  fill(0, 0, 0, 180);
  rect(100, 300, 600, 230, 12);

  textAlign(CENTER, TOP);
  fill(...GOLD);
  textSize(64);
  text("RUNIC", 400, 312);

  fill(255);
  textSize(18);
  text("Magic for Everyone (Terms and Conditions Apply)", 400, 392);

  textSize(20);
  text("Press ENTER to start", 400, 436);
  text("Press H for how to play", 400, 470);
  textAlign(LEFT, TOP);
}

function drawHowToScreen() {
  noStroke();
  fill(0, 0, 0, 215);
  rect(50, 90, 700, 480, 12);

  fill(...GOLD);
  textSize(30);
  text("HOW TO PLAY", 80, 110);

  fill(255);
  textSize(17);
  let y = 160;
  y = drawParagraph("You are a newly hired spelltech at Runic, a company run by Baron Edlum Odorre, who claims to be the most powerful wizard in the realm. Runic's goal is to supply the world with magic!", 80, y, 640, LINE_H);

  y += 14;
  fill(...SKY_BLUE);
  text("SPACE        continue (press it once to skip the typing)", 80, y);
  text("1, 2, 3        pick a choice", 80, y + 28);
  text("R                restart the game", 80, y + 56);


  y += 124;
  fill(255);
  y = drawParagraph("Watch the three meters at the top of the screen:", 80, y, 640, LINE_H);
  fill(...GOLD);
  y = drawParagraph("HYPE: what the public believes", 100, y + 4, 620, LINE_H);
  fill(...GREEN);
  y = drawParagraph("REALITY: what actually works", 100, y, 620, LINE_H);
  fill(...PURPLE);
  y = drawParagraph("CREDIT: how much of your work the Baron has claimed", 100, y, 620, LINE_H);

  fill(255);
  text("Press ENTER to start", 80, 525);
}

function drawStoryBox() {
  noStroke();
  fill(0, 0, 0, 225);
  rect(BOX_X, BOX_Y, BOX_W, BOX_H, 12);

  let who;
  let body;
  if (state === "story") {
    who = screens[screenNum].who;
    body = screens[screenNum].text;
  } else {
    who = "What happens";
    body = resultText;
  }

  charsShown = min(charsShown + 2, body.length);
  let textDone = charsShown >= body.length;

  fill(...GOLD);
  textSize(22);
  text(who, TEXT_X, BOX_Y + 14);

  fill(255);
  textSize(17);
  let y = drawParagraph(body, TEXT_X, BOX_Y + 48, TEXT_W, LINE_H, charsShown);

  if (textDone) {
    if (state === "story" && screens[screenNum].type === "choice") {
      let options = screens[screenNum].options;
      fill(...SKY_BLUE);
      y += 12;
      for (let i = 0; i < options.length; i++) {
        text((i + 1) + ".  " + options[i].label, TEXT_X, y + i * 30);
      }
      drawHint("Press a shown number to continue");
    } else if (state === "result") {
      fill(...GOLD);
      textSize(18);
      text(effectsText, TEXT_X, y + 16);
      drawHint("Press SPACE to continue");
    } else {
      drawHint("Press SPACE to continue");
    }
  } else {
    drawHint("Press SPACE to skip the typing");
  }
}

function drawHint(message) {
  fill(150);
  textSize(15);
  text(message, TEXT_X, BOX_Y + BOX_H - 30);
}

function drawEndScreen() {
  noStroke();
  fill(0, 0, 0, 230);
  rect(80, 100, 640, 440, 12);

  fill(...GOLD);
  textSize(30);
  text(endingTitle, 110, 125);

  fill(255);
  textSize(17);
  let y = drawParagraph(endingText, 110, 180, 580, LINE_H);

  fill(...SKY_BLUE);
  textSize(18);
  text("Final meters:   Hype " + hype + "    Reality " + reality + "    Credit " + credit, 110, y + 24);

  fill(150);
  textSize(15);
  text("Press R to play again", 110, 500);
}

function drawMeters() {

  shownHype = lerp(shownHype, hype, 0.08);
  shownReality = lerp(shownReality, reality, 0.08);
  shownCredit = lerp(shownCredit, credit, 0.08);

  drawOneMeter("HYPE", hype, shownHype, GOLD, 20);
  drawOneMeter("REALITY", reality, shownReality, GREEN, 280);
  drawOneMeter("CREDIT", credit, shownCredit, PURPLE, 540);

  fill(255);
  noStroke();
  textSize(14);
  text("Day " + dayNumber + " of 5   |   Goal: survive the week at Runic", 20, 56);
}

function drawOneMeter(label, value, shownValue, col, x) {
  textSize(14);
  noStroke();
  fill(255);
  text(label + ": " + value, x, 12);

  noFill();
  stroke(255);
  rect(x, 32, 200, 14);

  noStroke();
  fill(...col);
  rect(x, 32, shownValue * 2, 14);
}

function drawScene() {
  if (currentScene === "tower") {
    drawTower();
    drawFlame();
  } else if (currentScene === "village") {
    drawVillageScene();
  } else if (currentScene === "pad") {
    drawPadScene();
  } else if (currentScene === "road") {
    drawRoadScene();
  } else if (currentScene === "stage") {
    drawStageScene();
  }
}

function drawVillageScene() {
  noStroke();
  fill(30, 55, 45);
  rect(0, 250, 800, 40);

  let flicker = reality < 50 && frameCount % 40 < 6;
  let glow = flicker ? 40 : 230;

  for (let i = 0; i < 4; i++) {
    let hx = 120 + i * 170;
    fill(70, 55, 80);
    rect(hx, 210, 70, 50);
    fill(110, 60, 70);
    triangle(hx - 8, 210, hx + 78, 210, hx + 35, 170);
    fill(GOLD[0], GOLD[1], GOLD[2], glow);
    rect(hx + 28, 228, 14, 22);
  }

  stroke(110, 170, 255, glow);
  strokeWeight(3);
  for (let i = 0; i < 3; i++) {
    line(0, 100 + i * 25, 800, 130 + i * 25 + sin(frameCount * 0.02 + i) * 10);
  }
  strokeWeight(1);
}

function drawPadScene() {
  noStroke();
  fill(40, 35, 60);
  rect(0, 262, 800, 28);
  fill(70, 60, 90);
  rect(520, 150, 24, 112);
  rect(500, 255, 64, 10);

  drawDragon(330, 262);
}

function drawDragon(x, y) {
  let bob = sin(frameCount * 0.05) * 3;
  let flap = sin(frameCount * 0.08) * 8;
  let puff = frameCount % 50;

  push();
  translate(x, y + bob);
  noStroke();

  fill(95, 30, 50);
  beginShape();
  vertex(-5, -72);
  vertex(-35, -125 + flap);
  vertex(0, -105 + flap * 0.7);
  vertex(20, -135 + flap);
  vertex(40, -100 + flap * 0.5);
  vertex(62, -115 + flap);
  vertex(50, -78);
  endShape(CLOSE);
  stroke(60, 15, 35);
  strokeWeight(2);
  line(-5, -72, -35, -125 + flap);
  line(-5, -72, 20, -135 + flap);
  line(-5, -72, 62, -115 + flap);
  noStroke();

  fill(120, 38, 56);
  beginShape();
  vertex(-50, -45);
  bezierVertex(-90, -40, -120, -10, -150, -30);
  bezierVertex(-125, 0, -85, -10, -45, -25);
  endShape(CLOSE);
  triangle(-148, -30, -168, -44, -163, -18);

  fill(120, 38, 56);
  rect(-38, -30, 18, 30, 6);
  rect(22, -30, 14, 30, 6);
  fill(90, 28, 45);
  ellipse(-29, 0, 28, 8);
  ellipse(29, 0, 24, 8);
  fill(235, 225, 200);
  for (let k = 0; k < 3; k++) {
    triangle(-38 + k * 8, 0, -35 + k * 8, -5, -32 + k * 8, 0);
    triangle(20 + k * 7, 0, 23 + k * 7, -5, 26 + k * 7, 0);
  }

  fill(140, 45, 60);
  ellipse(0, -45, 110, 62);
  fill(225, 150, 90);
  ellipse(10, -30, 84, 28);

  fill(95, 30, 50);
  for (let i = -2; i <= 2; i++) {
    let sx = i * 20;
    let sy = -45 - 31 * sqrt(1 - sq(sx / 55));
    triangle(sx - 6, sy + 2, sx + 6, sy + 2, sx, sy - 12);
  }

  fill(140, 45, 60);
  beginShape();
  vertex(35, -60);
  bezierVertex(60, -70, 65, -100, 75, -112);
  vertex(95, -104);
  bezierVertex(85, -85, 80, -55, 50, -28);
  endShape(CLOSE);

  fill(150, 50, 65);
  ellipse(92, -112, 40, 28);
  ellipse(112, -108, 30, 18);
  fill(...GOLD);
  triangle(80, -122, 86, -124, 70, -142);
  triangle(88, -124, 93, -124, 84, -143);

  fill(...GOLD);
  ellipse(97, -116, 9, 9);
  fill(20);
  ellipse(98, -116, 3, 6);
  stroke(60, 15, 35);
  strokeWeight(2);
  line(91, -124, 102, -121);
  noStroke();

  fill(60, 15, 35);
  ellipse(122, -111, 3, 3);
  fill(200, 200, 215, 140 - puff * 2.8);
  ellipse(126 + puff * 0.5, -114 - puff * 0.5, 6 + puff * 0.2, 6 + puff * 0.2);

  pop();
}

function drawRoadScene() {
  noStroke();
  fill(35, 40, 50);
  rect(0, 250, 800, 40);
  fill(120, 110, 90);
  for (let i = 0; i < 8; i++) {
    rect(((i * 110 + frameCount * 2) % 880) - 80, 268, 50, 4);
  }

  let cx = 330;
  fill(100, 50, 120);
  rect(cx, 190, 130, 55, 8);
  fill(...GOLD);
  rect(cx + 15, 200, 30, 22);
  rect(cx + 60, 200, 30, 22);
  fill(70, 35, 90);
  rect(cx - 25, 215, 25, 30);                                    
  fill(60, 60, 140);
  triangle(cx - 22, 215, cx - 4, 215, cx - 13, 188);             

  fill(255);
  textSize(12);
  text("SELF-DRIVING*", cx + 20, 228);

  for (let w = 0; w < 2; w++) {
    let wx = cx + 30 + w * 80;
    fill(25);
    ellipse(wx, 248, 36, 36);
    stroke(200);
    strokeWeight(2);
    let a = frameCount * 0.15;
    line(wx - cos(a) * 15, 248 - sin(a) * 15, wx + cos(a) * 15, 248 + sin(a) * 15);
    line(wx - sin(a) * 15, 248 + cos(a) * 15, wx + sin(a) * 15, 248 - cos(a) * 15);
    noStroke();
  }
  strokeWeight(1);
}


function drawStageScene() {
  noStroke();
  fill(90, 20, 40);
  rect(0, 90, 120, 200);
  rect(680, 90, 120, 200);
  fill(70, 50, 40);
  rect(120, 250, 560, 40);

  fill(255, 240, 180, 40);
  triangle(400, 80, 300, 250, 500, 250);

  let hatColors = [[90, 50, 150], [50, 70, 160], [150, 40, 80], [40, 120, 110]];
  for (let row = 0; row < 2; row++) {
    for (let i = 0; i < 22; i++) {
      let hx = 120 + i * 26 + row * 13;
      let hy = 266 + row * 14 + sin(frameCount * 0.05 + i + row) * 2;
      let c = hatColors[(i + row * 2) % 4];
      let lean = ((i * 7) % 5 - 2) * 2; 

      fill(15, 10, 30);
      ellipse(hx, hy, 22, 22);
      fill(c[0], c[1], c[2]);
      triangle(hx - 10, hy - 8, hx + 10, hy - 8, hx + lean, hy - 32);  
      ellipse(hx, hy - 8, 26, 5);                           
      if (i % 4 === 0) {
        fill(...GOLD);
        ellipse(hx + lean * 0.3, hy - 18, 4, 4); 
      }
    }
  }

  push();
  translate(400, 262 + sin(frameCount * 0.06) * 1.5);
  scale(0.8);
  drawEdlum();
  pop();

  noStroke();
  fill(105, 65, 40);
  rect(376, 212, 48, 50, 3);
  fill(...GOLD);
  rect(372, 208, 56, 6, 2);
  textAlign(CENTER, TOP);
  textSize(22);
  text("R", 400, 226);

  textSize(18);
  text("EDLUM ODORRE: THE MOST POWERFUL WIZARD", 400, 100);
  textAlign(LEFT, TOP);
}

function drawSpeaker() {
  let name = screens[screenNum].who;
  if (state === "result") name = resultSpeaker;
  if (currentScene === "stage" && name === "Baron Edlum Odorre") {
    return;
  }
  drawCharacter(name, 85, 286);
}

function drawCharacter(name, x, y) {
  push();
  translate(x, y + sin(frameCount * 0.06) * 1.5); 
  noStroke();

  if (name === "Baron Edlum Odorre") {
    drawEdlum();
  } else if (name === "Belenda Spellwright") {
    drawBelenda();
  } else if (name === "Martimus Thatch") {
    drawMartimus();
  } else if (name === "Magnus the Meticulous") {
    drawMagnus();
  }
  pop();
}

function drawEdlum() {
  fill(120, 30, 70);
  quad(-20, -85, 20, -85, 42, 0, -42, 0);
  fill(...GOLD);
  rect(-3, -85, 6, 85);
  ellipse(0, -80, 14, 7);

  stroke(120, 30, 70);
  strokeWeight(9);
  line(-20, -80, -28, -50);
  line(20, -80, 40, -102);
  stroke(200, 170, 100);
  strokeWeight(3);
  line(40, -102, 58, -122);
  noStroke();
  fill(...GOLD);
  let spark = 5 + sin(frameCount * 0.3) * 2;
  ellipse(59, -124, spark, spark);

  fill(235, 200, 170);
  ellipse(0, -100, 28, 30);
  fill(60, 40, 30);
  ellipse(-5, -94, 9, 4);
  ellipse(5, -94, 9, 4);
  fill(30);
  ellipse(-5, -104, 3, 3);
  ellipse(5, -104, 3, 3);
  stroke(60, 40, 30);
  strokeWeight(2);
  line(2, -109, 9, -111);
  noStroke();

  fill(80, 30, 120);
  triangle(-16, -110, 16, -110, 6, -160);
  ellipse(0, -111, 46, 9);
  fill(...GOLD);
  ellipse(0, -113, 30, 4);
  ellipse(6, -140, 7, 7);
}

function drawBelenda() {
  fill(40, 25, 50);
  ellipse(0, -90, 38, 52);

  fill(40, 150, 150);
  quad(-14, -80, 14, -80, 28, 0, -28, 0);
  fill(220, 100, 140);
  rect(-14, -52, 28, 5);

  stroke(40, 150, 150);
  strokeWeight(7);
  line(-14, -76, -22, -48);
  line(14, -76, 20, -62);
  noStroke();

  fill(210, 180, 120);
  rect(10, -72, 24, 30, 3);
  fill(255);
  rect(13, -68, 18, 22);
  fill(80);
  rect(15, -64, 14, 2);
  rect(15, -58, 14, 2);
  rect(15, -52, 9, 2);

  fill(240, 205, 180);
  ellipse(0, -98, 26, 28);
  fill(40, 25, 50);
  arc(0, -103, 28, 20, PI, TWO_PI);
  stroke(...GOLD);
  strokeWeight(2);
  line(-11, -107, 11, -107);
  noStroke();
  fill(30);
  ellipse(-5, -99, 3, 3);
  ellipse(5, -99, 3, 3);
  noFill();
  stroke(190, 60, 80);
  strokeWeight(2);
  arc(0, -94, 12, 8, 0, PI);
}

function drawMartimus() {
  fill(120, 85, 55);
  quad(-18, -80, 18, -80, 30, 0, -30, 0);
  fill(150, 110, 70);
  rect(-8, -40, 12, 10);

  stroke(120, 85, 55);
  strokeWeight(8);
  line(-16, -76, -32, -100);
  line(16, -76, 32, -100);
  noStroke();
  fill(...GOLD);
  for (let i = 0; i < 3; i++) {
    ellipse(-34 + sin(frameCount * 0.3 + i) * 5, -104 - i * 5, 4, 4);
    ellipse(34 + cos(frameCount * 0.3 + i) * 5, -104 - i * 5, 4, 4);
  }

  fill(235, 205, 175);
  ellipse(0, -95, 26, 28);
  triangle(-12, -97, -26, -104, -12, -90);
  triangle(12, -97, 26, -104, 12, -90);
  fill(190, 150, 80);
  ellipse(0, -106, 26, 10);
  fill(70, 70, 150);
  triangle(-13, -106, 13, -106, 22, -130);
  ellipse(0, -106, 32, 6);

  fill(255);
  ellipse(-5, -97, 7, 7);
  ellipse(5, -97, 7, 7);
  fill(30);
  ellipse(-5, -97, 3, 3);
  ellipse(5, -97, 3, 3);
  ellipse(0, -88, 5, 6);

  fill(120, 180, 255);
  ellipse(16, -92 + (frameCount % 30) * 0.6, 4, 6);
}

function drawMagnus() {
  fill(50, 40, 35);
  rect(-16, -8, 13, 8, 3);
  rect(3, -8, 13, 8, 3);

  fill(110, 90, 70);
  rect(-20, -55, 40, 50, 8);
  fill(80, 60, 45);
  rect(-14, -50, 28, 45, 6);

  stroke(110, 90, 70);
  strokeWeight(7);
  line(-18, -50, -22, -30);
  line(18, -50, 24, -38);
  noStroke();

  fill(200, 200, 210);
  rect(20, -48, 12, 12, 2);
  noFill();
  stroke(200, 200, 210);
  strokeWeight(2);
  arc(33, -42, 8, 8, -HALF_PI, HALF_PI);
  noStroke();
  for (let i = 0; i < 2; i++) {
    fill(255, 255, 255, 110);
    ellipse(26 + i * 4, -52 - ((frameCount * 0.3 + i * 7) % 16), 4, 4);
  }

  fill(225, 175, 140);
  ellipse(0, -70, 32, 28);
  fill(170, 170, 175);
  ellipse(0, -58, 34, 30);
  fill(225, 175, 140);
  ellipse(0, -68, 9, 7);
  fill(120, 120, 130);
  arc(0, -76, 34, 26, PI, TWO_PI);
  stroke(40);
  strokeWeight(2);
  line(-9, -75, -3, -75);
  line(3, -75, 9, -75);
}

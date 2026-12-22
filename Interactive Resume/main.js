
const GAME_WIDTH = 960;
const GAME_HEIGHT = 540;

const resumeEntries = [
  {
    id: "about",
    x: 180,
    y: 170,
    label: "PROFILE",
    icon: "✦",
    title: "About Me",
    body: "I am Reszelle Rain M. Bolina, a Computer Engineering student who is eager to explore and learn new skills. I value communication, positive relationships, teamwork, and staying composed under pressure. I am proactive, self-motivated, and happy to share what I know.",
  },
  {
    id: "skills",
    x: 480,
    y: 145,
    label: "SKILLS",
    icon: "⌘",
    title: "Skills & Tools",
    body: "C++ · Python · R Studio · Computer-Aided Drafting · Digital Logic · Circuit Design.",
  },
  {
    id: "experience",
    x: 770,
    y: 175,
    label: "CONTACT",
    icon: "▣",
    title: "Contact Information",
    body: "email:reszellerain06@gmail.com, phone number: +63 926 575 0866, Address: Las Piñas City, Philippines.",
  },
  {
    id: "projects",
    x: 300,
    y: 380,
    label: "PROJECTS",
    icon: "⚙",
    title: "Projects",
    body: "Integrating Coding in Circuit Analysis · Automation of Gauss-Jordan Elimination and its application to simplifying mesh analysis. Tomo-chan · A Contemporary Tamagotchi Model Integrating Concepts from Discrete Mathematics.",
  },
  {
    id: "education",
    x: 665,
    y: 380,
    label: "EDUCATION",
    icon: "▤",
    title: "Education",
    body: "Bachelor of Science in Computer Engineering (2024 — Present) - Polytechnic University of the Philippines, Parañaque City Campus.",
  },
];

class CareerScene extends Phaser.Scene {
  constructor() {
    super("career");
  }

  preload() {
    this.load.image("profilePhoto", "assets/ID Pic with name 2x2.jpg");
  }

  create() {
    this.discovered = new Set();
    this.dialogOpen = false;
    this.resumeDialogOpen = false;

    this.drawRoom();
    this.createStations();
    this.createPlayer();

    this.keys = this.input.keyboard.addKeys({
      up: "W",
      down: "S",
      left: "A",
      right: "D",
      up2: "UP",
      down2: "DOWN",
      left2: "LEFT",
      right2: "RIGHT",
      interact: "E",
      esc: "ESC",
    });

    this.prompt = this.add
      .text(GAME_WIDTH / 2, 475, "WALK TO A STATION  •  PRESS E TO INTERACT", {
        fontFamily: "monospace",
        fontSize: "15px",
        color: "#ffffff",
        backgroundColor: "#a83f72dd",
        padding: { x: 12, y: 8 },
      })
      .setOrigin(0.5)
      .setDepth(20);

    this.dialog = this.add.container(0, 0).setDepth(50).setVisible(false);

    const panel = this.add
      .rectangle(GAME_WIDTH / 2, GAME_HEIGHT / 2, 690, 210, 0x552344, 0.97)
      .setStrokeStyle(3, 0xff9fca);

    this.dialogTitle = this.add.text(170, 190, "", {
      fontFamily: "monospace",
      fontSize: "24px",
      color: "#ffafd3",
      fontStyle: "bold",
    });

    this.dialogBody = this.add.text(170, 238, "", {
      fontFamily: "monospace",
      fontSize: "17px",
      color: "#fff0f7",
      wordWrap: { width: 620 },
      lineSpacing: 8,
    });

    this.dialogHint = this.add
      .text(790, 330, "PRESS ESC OR E TO CLOSE", {
        fontFamily: "monospace",
        fontSize: "11px",
        color: "#ffd1e5",
      })
      .setOrigin(1, 0);

    this.dialog.add([
      panel,
      this.dialogTitle,
      this.dialogBody,
      this.dialogHint,
    ]);

    this.createResumeDialog();

    this.input.keyboard.on("keydown-E", () => {
      if (this.resumeDialogOpen) this.closeResumeDialog();
      else if (this.dialogOpen) this.closeDialog();
      else this.interact();
    });

    this.input.keyboard.on("keydown-ESC", () => {
      if (this.resumeDialogOpen) this.closeResumeDialog();
      else this.closeDialog();
    });
  }

  createResumeDialog() {
    this.resumeDialog = this.add.container(0, 0).setDepth(100).setVisible(false);

    const overlay = this.add.rectangle(
      GAME_WIDTH / 2,
      GAME_HEIGHT / 2,
      GAME_WIDTH,
      GAME_HEIGHT,
      0x24101d,
      0.72,
    );

    const panel = this.add.rectangle(
      GAME_WIDTH / 2,
      GAME_HEIGHT / 2,
      700,
      350,
      0xffe6f0,
      0.99,
    ).setStrokeStyle(4, 0xd65b91);

    const photoFrame = this.add.rectangle(
      310,
      260,
      174,
      174,
      0xffffff,
      1,
    ).setStrokeStyle(3, 0xe58bab);

    const photo = this.add.image(310, 260, "profilePhoto")
      .setDisplaySize(160, 160);

    const heading = this.add.text(420, 145, "MY PERSONAL RESUME", {
      fontFamily: "monospace",
      fontSize: "23px",
      color: "#a83f72",
      fontStyle: "bold",
    });

    const name = this.add.text(420, 195, "RESZELLE RAIN M. BOLINA", {
      fontFamily: "monospace",
      fontSize: "18px",
      color: "#552344",
      fontStyle: "bold",
    });

    const degree = this.add.text(
      420,
      230,
      "Bachelor of Science in\nComputer Engineering",
      {
        fontFamily: "monospace",
        fontSize: "15px",
        color: "#713d59",
        lineSpacing: 7,
      },
    );

    const instruction = this.add.text(
      420,
      295,
      "Open my PDF resume to view my\neducation, skills, and achievements.",
      {
        fontFamily: "monospace",
        fontSize: "13px",
        color: "#713d59",
        lineSpacing: 7,
      },
    );

    const pdfButton = this.add.rectangle(
      565,
      365,
      250,
      48,
      0xd65b91,
      1,
    ).setStrokeStyle(2, 0xa83f72).setInteractive({ useHandCursor: true });

    const pdfButtonText = this.add.text(
      565,
      365,
      "OPEN PDF RESUME",
      {
        fontFamily: "monospace",
        fontSize: "15px",
        color: "#ffffff",
        fontStyle: "bold",
      },
    ).setOrigin(0.5);

    pdfButton.on("pointerover", () => pdfButton.setFillStyle(0xb9477d));

    pdfButton.on("pointerout", () => pdfButton.setFillStyle(0xd65b91));

    pdfButton.on("pointerdown", () => {
      window.open("assets/Resume_Bolina, Reszelle Rain M..pdf", "_blank");
    });

    const closeHint = this.add.text(
      GAME_WIDTH / 2,
      430,
      "PRESS E OR ESC TO CLOSE",
      {
        fontFamily: "monospace",
        fontSize: "12px",
        color: "#a83f72",
      },
    ).setOrigin(0.5);

    this.resumeDialog.add([
      overlay,
      panel,
      photoFrame,
      photo,
      heading,
      name,
      degree,
      instruction,
      pdfButton,
      pdfButtonText,
      closeHint,
    ]);
  }

  isNearDoor() {
    return Phaser.Math.Distance.Between(
      this.player.x,
      this.player.y,
      480,
      520,
    ) < 75;
  }

  openResumeDialog() {
    this.resumeDialogOpen = true;
    this.player.body.setVelocity(0);
    this.resumeDialog.setVisible(true);
  }

  closeResumeDialog() {
    if (!this.resumeDialogOpen) return;

    this.resumeDialogOpen = false;
    this.resumeDialog.setVisible(false);
  }

  drawRoom() {
    const g = this.add.graphics();

    // Pastel pink floor tiles
    for (let y = 0; y < GAME_HEIGHT; y += 32) {
      for (let x = 0; x < GAME_WIDTH; x += 32) {
        g.fillStyle(
          (x / 32 + y / 32) % 2 ? 0xf2a7c6 : 0xffc1dc,
          1,
        );

        g.fillRect(x, y, 32, 32);

        g.lineStyle(1, 0xffe0ed, 0.65);
        g.strokeRect(x, y, 32, 32);
      }
    }

    // Pink outer walls and wall trim
    g.fillStyle(0xc76b96);
    g.fillRect(0, 0, GAME_WIDTH, 42);

    g.fillStyle(0x9e4c75);
    g.fillRect(0, 0, GAME_WIDTH, 12);

    g.fillStyle(0xc76b96);
    g.fillRect(0, 0, 24, GAME_HEIGHT);
    g.fillRect(GAME_WIDTH - 24, 0, 24, GAME_HEIGHT);

    g.fillStyle(0xc76b96);
    g.fillRect(0, GAME_HEIGHT - 24, GAME_WIDTH, 24);

    // Pink rugs and desk zones
    g.fillStyle(0xc76b96, 1);
    g.fillRect(70, 75, 820, 390);

    g.fillStyle(0xffb6d2, 1);
    g.fillRect(82, 87, 796, 366);

    g.lineStyle(4, 0xffe0ed, 1);
    g.strokeRect(70, 75, 820, 390);

    // Decorative plants
    this.drawPlant(g, 58, 65);
    this.drawPlant(g, 900, 65);

    this.add
      .text(480, 58, "Bolina's Interactive Resume", {
        fontFamily: "monospace",
        fontSize: "18px",
        color: "#a200ffa9",
        fontStyle: "bold",
      })
      .setOrigin(0.5);

    // Pink door
    g.fillStyle(0xb65d86);
    g.fillRect(440, 500, 80, 40);

    g.fillStyle(0xffd1e5);
    g.fillCircle(510, 520, 4);
  }

  drawPlant(g, x, y) {
    g.fillStyle(0xb87996);
    g.fillRect(x - 11, y + 12, 22, 18);

    g.fillStyle(0x6ab77d);
    g.fillCircle(x, y, 15);

    g.fillStyle(0x91d58f);
    g.fillCircle(x - 7, y - 7, 7);
    g.fillCircle(x + 8, y - 6, 7);
  }

  createStations() {
    this.stations = resumeEntries.map((entry, index) => {
      const colors = [
        0xff78b5,
        0xd887c2,
        0xf19bbd,
        0xc27acb,
        0xe58bab,
      ];

      const shadow = this.add.rectangle(
        entry.x,
        entry.y + 24,
        94,
        15,
        0x8e4168,
        0.35,
      );

      const base = this.add
        .rectangle(entry.x, entry.y + 8, 86, 48, 0xb65d86)
        .setStrokeStyle(3, 0x793d5b);

      const top = this.add
        .rectangle(entry.x, entry.y - 5, 78, 35, colors[index])
        .setStrokeStyle(2, 0xffe0ed);

      const icon = this.add
        .text(entry.x, entry.y - 7, entry.icon, {
          fontFamily: "monospace",
          fontSize: "25px",
          color: "#ffffff",
          fontStyle: "bold",
        })
        .setOrigin(0.5);

      const label = this.add
        .text(entry.x, entry.y + 48, entry.label, {
          fontFamily: "monospace",
          fontSize: "12px",
          color: "#ffffff",
          backgroundColor: "#a83f72dd",
          padding: { x: 5, y: 3 },
        })
        .setOrigin(0.5);

      const glow = this.add
        .circle(entry.x, entry.y - 5, 51, 0xffafd3, 0.08)
        .setStrokeStyle(2, 0xffafd3, 0.65);

      this.tweens.add({
        targets: glow,
        alpha: { from: 0.25, to: 0.75 },
        scale: { from: 0.95, to: 1.08 },
        duration: 950,
        yoyo: true,
        repeat: -1,
      });

      return { ...entry, parts: [shadow, base, top, icon, label, glow] };
    });
  }

  createPlayer() {
    this.player = this.add.container(480, 275);

    // Character shadow
    const shadow = this.add.ellipse(0, 15, 27, 10, 0x9b5275, 0.35);

    // Long blonde hair behind the body
    const backHair = this.add
      .ellipse(0, -13, 30, 48, 0xf5c542)
      .setStrokeStyle(2, 0xc28b27);

    // Legs
    const leftLeg = this.add.rectangle(-6, 20, 6, 13, 0xf4c6a5);
    const rightLeg = this.add.rectangle(6, 20, 6, 13, 0xf4c6a5);

    // Arms
    const leftArm = this.add
      .rectangle(-15, -3, 7, 19, 0xf4c6a5)
      .setStrokeStyle(1, 0xc58b70)
      .setAngle(-12);

    const rightArm = this.add
      .rectangle(15, -3, 7, 19, 0xf4c6a5)
      .setStrokeStyle(1, 0xc58b70)
      .setAngle(12);

    // Pink dress
    const dress = this.add
      .triangle(0, 1, -13, -10, 13, -10, 0, 22, 0xff69b4)
      .setStrokeStyle(2, 0xd93687);

    // Hair
    const hair = this.add
      .ellipse(0, -21, 25, 16, 0xffd75e)
      .setStrokeStyle(1, 0xc28b27);

    // Face
    const head = this.add
      .ellipse(0, -15, 19, 21, 0xf4c6a5)
      .setStrokeStyle(1, 0xc58b70);

    // Eyes
    const leftEye = this.add.circle(-4, -16, 1.5, 0x352333);
    const rightEye = this.add.circle(4, -16, 1.5, 0x352333);

    // Smile
    const smile = this.add
      .arc(0, -10, 4, 15, 165, false, 0xd95c79)
      .setStrokeStyle(1.5, 0xd95c79);

    // Pink hair bow
    const bow = this.add.star(9, -27, 4, 2, 5, 0xff69b4);

    this.player.add([
      shadow,
      backHair,
      leftLeg,
      rightLeg,
      leftArm,
      rightArm,
      dress,
      hair,
      head,
      leftEye,
      rightEye,
      smile,
      bow,
    ]);

    this.physics.world.setBounds(30, 55, GAME_WIDTH - 60, GAME_HEIGHT - 100);

    this.physics.add.existing(this.player);
    this.player.body.setCollideWorldBounds(true);
    this.player.body.setSize(20, 25);
  }

  update() {
    if (this.dialogOpen || this.resumeDialogOpen) {
      this.player.body.setVelocity(0);
      return;
    }

    const speed = 190;
    let vx = 0,
      vy = 0;

    if (this.keys.left.isDown || this.keys.left2.isDown) vx = -speed;
    else if (this.keys.right.isDown || this.keys.right2.isDown) vx = speed;

    if (this.keys.up.isDown || this.keys.up2.isDown) vy = -speed;
    else if (this.keys.down.isDown || this.keys.down2.isDown) vy = speed;

    if (vx && vy) {
      vx *= 0.707;
      vy *= 0.707;
    }

    this.player.body.setVelocity(vx, vy);

    const nearby = this.getNearbyStation();
    const nearDoor = this.isNearDoor();

    this.prompt.setText(
      nearDoor
        ? "PRESS E TO VIEW MY PHOTO & RESUME"
        : nearby
          ? `PRESS E TO EXPLORE: ${nearby.label}`
          : "WALK TO A STATION  •  PRESS E TO INTERACT",
    );
  }

  getNearbyStation() {
    return this.stations.find(
      (s) =>
        Phaser.Math.Distance.Between(this.player.x, this.player.y, s.x, s.y) <
        78,
    );
  }

  interact() {
    if (this.isNearDoor()) {
      this.openResumeDialog();
      return;
    }

    const station = this.getNearbyStation();

    if (!station) {
      this.prompt.setText("MOVE CLOSER TO A STATION");
      return;
    }

    this.dialogOpen = true;
    this.player.body.setVelocity(0);
    this.dialogTitle.setText(station.title);
    this.dialogBody.setText(station.body);
    this.dialog.setVisible(true);

    if (!this.discovered.has(station.id)) {
      this.discovered.add(station.id);

      document.getElementById("progress").textContent =
        `DISCOVERED: ${this.discovered.size} / ${resumeEntries.length}`;
    }
  }

  closeDialog() {
    if (!this.dialogOpen) return;

    this.dialogOpen = false;
    this.dialog.setVisible(false);
  }
}

const config = {
  type: Phaser.AUTO,
  parent: "game",
  width: GAME_WIDTH,
  height: GAME_HEIGHT,
  backgroundColor: "#ffc1dc",
  pixelArt: true,
  antialias: false,
  physics: { default: "arcade", arcade: { debug: false } },
  scale: { mode: Phaser.Scale.FIT, autoCenter: Phaser.Scale.CENTER_BOTH },
  scene: [CareerScene],
};

new Phaser.Game(config);

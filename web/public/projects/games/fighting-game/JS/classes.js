class Sprite {
  constructor({
    position,
    imageSrc,
    scale = 1,
    framesMax = 1,
    offset = { x: 0, y: 0 },
    fillWidth = null,
    fillHeight = null,
    framesHold = 6,
  }) {
    this.position = position;
    this.image = new Image();
    this.image.src = imageSrc;
    this.scale = scale;
    this.framesMax = framesMax;
    this.framesCurrent = 0;
    this.framesElapsed = 0;
    this.framesHold = framesHold;
    this.offset = offset;
    this.fillWidth = fillWidth;
    this.fillHeight = fillHeight;
  }

  draw() {
    if (!this.image.complete || !this.image.naturalWidth) return;
    const frameW = this.image.width / this.framesMax;
    const frameH = this.image.height;
    const drawW = this.fillWidth ?? frameW * this.scale;
    const drawH = this.fillHeight ?? frameH * this.scale;

    c.drawImage(
      this.image,
      this.framesCurrent * frameW,
      0,
      frameW,
      frameH,
      this.position.x - this.offset.x,
      this.position.y - this.offset.y,
      drawW,
      drawH
    );
  }

  animateFrames() {
    this.framesElapsed++;
    if (this.framesElapsed % this.framesHold === 0) {
      if (this.framesCurrent < this.framesMax - 1) {
        this.framesCurrent++;
      } else {
        this.framesCurrent = 0;
      }
    }
  }

  update() {
    this.draw();
    this.animateFrames();
  }
}

class Fighter extends Sprite {
  constructor({
    position,
    velocity,
    imageSrc,
    scale = 1,
    framesMax = 1,
    offset = { x: 0, y: 0 },
    sprites,
    attackBox = { width: 145, height: 56, yOffset: 44 },
    nativeFacing = 1,
    facing = 1,
    isAi = false,
  }) {
    super({
      position,
      imageSrc,
      scale,
      framesMax,
      offset,
      framesHold: 5,
    });
    this.startPosition = { x: position.x, y: position.y };
    this.velocity = velocity;
    this.width = 52;
    this.height = 150;
    this.lastKey = '';
    this.nativeFacing = nativeFacing;
    this.initialFacing = facing;
    this.facing = facing;
    this.isAi = isAi;
    this.isGrounded = false;
    this.isAttacking = false;
    this.attackType = 'attack1';
    this.attackCooldown = 0;
    this.hitFrame = 4;
    this.health = 100;
    this.dead = false;
    this.sprites = sprites;

    this.attackBox = {
      position: { x: this.position.x, y: this.position.y },
      width: attackBox.width,
      height: attackBox.height,
      yOffset: attackBox.yOffset ?? 44,
    };

    for (const key in this.sprites) {
      this.sprites[key].image = new Image();
      this.sprites[key].image.src = this.sprites[key].imageSrc;
    }
  }

  reset() {
    this.position.x = this.startPosition.x;
    this.position.y = this.startPosition.y;
    this.velocity.x = 0;
    this.velocity.y = 0;
    this.facing = this.initialFacing;
    this.isGrounded = false;
    this.isAttacking = false;
    this.attackCooldown = 0;
    this.health = 100;
    this.dead = false;
    this.image = this.sprites.idle.image;
    this.framesMax = this.sprites.idle.framesMax;
    this.framesCurrent = 0;
    this.framesElapsed = 0;
    this.lastKey = '';
  }

  drawFighter() {
    if (!this.image.complete || !this.image.naturalWidth) return;
    const frameW = this.image.width / this.framesMax;
    const frameH = this.image.height;
    const drawW = frameW * this.scale;
    const drawH = frameH * this.scale;

    // Ground shadow ellipse
    const groundY = canvas.height - 96;
    const heightRatio = Math.max(0.4, 1 - (groundY - (this.position.y + this.height)) / 260);
    c.save();
    c.fillStyle = `rgba(0, 0, 0, ${0.38 * heightRatio})`;
    c.beginPath();
    c.ellipse(
      this.position.x + this.width / 2,
      groundY + 2,
      34 * heightRatio,
      8 * heightRatio,
      0,
      0,
      Math.PI * 2
    );
    c.fill();
    c.restore();

    const needsFlip = this.facing !== this.nativeFacing;
    if (!needsFlip) {
      c.drawImage(
        this.image,
        this.framesCurrent * frameW,
        0,
        frameW,
        frameH,
        this.position.x - this.offset.x,
        this.position.y - this.offset.y,
        drawW,
        drawH
      );
      return;
    }

    c.save();
    const centerX = this.position.x + this.width / 2;
    c.translate(centerX, 0);
    c.scale(-1, 1);
    c.translate(-centerX, 0);
    c.drawImage(
      this.image,
      this.framesCurrent * frameW,
      0,
      frameW,
      frameH,
      this.position.x - this.offset.x,
      this.position.y - this.offset.y,
      drawW,
      drawH
    );
    c.restore();
  }

  update() {
    this.drawFighter();
    if (!this.dead) {
      this.animateFrames();
    }
    if (this.attackCooldown > 0) {
      this.attackCooldown--;
    }

    // Position attack box dynamically based on facing direction
    if (this.facing === 1) {
      this.attackBox.position.x = this.position.x + 28;
    } else {
      this.attackBox.position.x = this.position.x + this.width - this.attackBox.width - 28;
    }
    this.attackBox.position.y = this.position.y + this.attackBox.yOffset;

    this.position.x += this.velocity.x;
    this.position.y += this.velocity.y;

    // Arena boundary clamping
    const minX = 18;
    const maxX = canvas.width - this.width - 18;
    if (this.position.x < minX) this.position.x = minX;
    if (this.position.x > maxX) this.position.x = maxX;

    // Ground collision + gravity
    const floorTop = canvas.height - 96 - this.height;
    if (this.position.y + this.velocity.y >= floorTop) {
      this.velocity.y = 0;
      this.position.y = floorTop;
      this.isGrounded = true;
    } else {
      this.velocity.y += gravity;
      this.isGrounded = false;
    }
  }

  attack(kind = 'attack1') {
    if (this.dead || this.attackCooldown > 0 || this.isAttacking) return;
    if (
      this.image === this.sprites.takeHit.image &&
      this.framesCurrent < this.sprites.takeHit.framesMax - 1
    ) {
      return;
    }
    this.attackType = kind;
    this.hitFrame = kind === 'attack2' ? this.sprites[kind].framesMax - 2 : Math.floor(this.sprites[kind].framesMax / 2);
    this.switchSprite(kind);
    this.isAttacking = true;
    this.attackCooldown = kind === 'attack2' ? 36 : 24;
  }

  takeHit(damage = 14) {
    if (this.dead) return;
    this.health = Math.max(0, this.health - damage);
    this.isAttacking = false;
    if (this.health <= 0) {
      this.switchSprite('death');
    } else {
      this.switchSprite('takeHit');
    }
  }

  switchSprite(sprite) {
    if (this.image === this.sprites.death.image) {
      if (this.framesCurrent === this.sprites.death.framesMax - 1) {
        this.dead = true;
      }
      return;
    }

    if (
      (this.image === this.sprites.attack1.image &&
        this.framesCurrent < this.sprites.attack1.framesMax - 1) ||
      (this.image === this.sprites.attack2.image &&
        this.framesCurrent < this.sprites.attack2.framesMax - 1) ||
      (this.image === this.sprites.takeHit.image &&
        this.framesCurrent < this.sprites.takeHit.framesMax - 1)
    ) {
      return;
    }

    const target = this.sprites[sprite];
    if (!target || this.image === target.image) return;

    this.image = target.image;
    this.framesMax = target.framesMax;
    this.framesCurrent = 0;
  }
}

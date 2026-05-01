class Enemy {
    constructor(x, y, type, game) {
        this.game = game;
        this.x = x;
        this.y = y;
        this.type = type;
        this.active = true;
        
        this.setStatsByType();
        
        this.shootTimer = 0;
        this.movePattern = this.getMovePattern();
        this.patternTimer = 0;
        this.startX = x;
        
        this.hitFlash = 0;
    }
    
    setStatsByType() {
        const difficulty = this.game.difficulty;
        
        switch (this.type) {
            case 'normal':
                this.width = 35;
                this.height = 35;
                this.health = 30 * difficulty;
                this.speed = 1.2 + difficulty * 0.15;
                this.scoreValue = 100;
                this.color = '#ff4444';
                this.canShoot = false;
                break;
                
            case 'fast':
                this.width = 30;
                this.height = 30;
                this.health = 20 * difficulty;
                this.speed = 2 + difficulty * 0.25;
                this.scoreValue = 150;
                this.color = '#ffaa00';
                this.canShoot = false;
                break;
                
            case 'heavy':
                this.width = 50;
                this.height = 50;
                this.health = 100 * difficulty;
                this.speed = 0.8 + difficulty * 0.1;
                this.scoreValue = 300;
                this.color = '#aa44ff';
                this.canShoot = true;
                this.shootInterval = 120;
                break;
                
            case 'boss':
                this.width = 80;
                this.height = 80;
                this.health = 500 * difficulty;
                this.speed = 0.6 + difficulty * 0.05;
                this.scoreValue = 2000;
                this.color = '#ff0066';
                this.canShoot = true;
                this.shootInterval = 90;
                this.attackPattern = 0;
                break;
                
            default:
                this.width = 35;
                this.height = 35;
                this.health = 30;
                this.speed = 1.2;
                this.scoreValue = 100;
                this.color = '#ff4444';
                this.canShoot = false;
        }
    }
    
    getMovePattern() {
        switch (this.type) {
            case 'normal':
                return 'straight';
            case 'fast':
                return Math.random() < 0.5 ? 'zigzag' : 'straight';
            case 'heavy':
                return 'slow_straight';
            case 'boss':
                return 'boss_pattern';
            default:
                return 'straight';
        }
    }
    
    update() {
        this.move();
        this.shoot();
        this.updateHitFlash();
        
        if (this.y > this.game.height + 100) {
            this.active = false;
        }
    }
    
    move() {
        this.patternTimer++;
        
        switch (this.movePattern) {
            case 'straight':
                this.y += this.speed;
                break;
                
            case 'zigzag':
                this.y += this.speed;
                this.x = this.startX + Math.sin(this.patternTimer * 0.1) * 50;
                break;
                
            case 'slow_straight':
                this.y += this.speed;
                this.x = this.startX + Math.sin(this.patternTimer * 0.05) * 30;
                break;
                
            case 'boss_pattern':
                if (this.y < 100) {
                    this.y += this.speed;
                } else {
                    this.x = this.startX + Math.sin(this.patternTimer * 0.03) * 100;
                    if (this.x < this.width / 2) this.x = this.width / 2;
                    if (this.x > this.game.width - this.width / 2) this.x = this.game.width - this.width / 2;
                }
                break;
        }
        
        if (this.x < 0) this.x = 0;
        if (this.x + this.width > this.game.width) this.x = this.game.width - this.width;
    }
    
    shoot() {
        if (!this.canShoot) return;
        
        this.shootTimer++;
        
        if (this.shootTimer >= this.shootInterval) {
            this.shootTimer = 0;
            this.createEnemyBullets();
        }
    }
    
    createEnemyBullets() {
        const centerX = this.x + this.width / 2;
        const bottomY = this.y + this.height;
        
        if (this.type === 'boss') {
            this.bossAttackPattern();
        } else {
            this.game.enemyBullets.push(new Bullet(centerX, bottomY, 0, 5, 10, '#ff4444', 'enemy'));
        }
    }
    
    bossAttackPattern() {
        const centerX = this.x + this.width / 2;
        const bottomY = this.y + this.height;
        
        this.attackPattern = (this.attackPattern + 1) % 3;
        
        switch (this.attackPattern) {
            case 0:
                for (let i = -2; i <= 2; i++) {
                    this.game.enemyBullets.push(new Bullet(
                        centerX + i * 15,
                        bottomY,
                        i * 0.5,
                        4,
                        15,
                        '#ff00ff',
                        'enemy'
                    ));
                }
                break;
                
            case 1:
                this.game.enemyBullets.push(new Bullet(
                    centerX - 20,
                    bottomY,
                    -1,
                    3,
                    15,
                    '#ff0066',
                    'enemy'
                ));
                this.game.enemyBullets.push(new Bullet(
                    centerX + 20,
                    bottomY,
                    1,
                    3,
                    15,
                    '#ff0066',
                    'enemy'
                ));
                break;
                
            case 2:
                if (this.game.player) {
                    const dx = this.game.player.x + this.game.player.width / 2 - centerX;
                    const dy = this.game.player.y - centerY;
                    const dist = Math.sqrt(dx * dx + dy * dy);
                    const vx = (dx / dist) * 4;
                    const vy = (dy / dist) * 4;
                    
                    this.game.enemyBullets.push(new Bullet(
                        centerX,
                        bottomY,
                        vx,
                        vy,
                        20,
                        '#ffff00',
                        'enemy'
                    ));
                }
                break;
        }
    }
    
    takeDamage(amount) {
        this.health -= amount;
        this.hitFlash = 5;
        
        if (this.health <= 0) {
            this.active = false;
            this.game.createExplosion(this.x + this.width / 2, this.y + this.height / 2);
        }
    }
    
    updateHitFlash() {
        if (this.hitFlash > 0) {
            this.hitFlash--;
        }
    }
    
    draw(ctx) {
        ctx.save();
        ctx.translate(this.x + this.width / 2, this.y + this.height / 2);
        
        if (this.hitFlash > 0) {
            ctx.globalAlpha = 0.7 + Math.sin(Date.now() / 50) * 0.3;
        }
        
        switch (this.type) {
            case 'normal':
                this.drawNormalEnemy(ctx);
                break;
            case 'fast':
                this.drawFastEnemy(ctx);
                break;
            case 'heavy':
                this.drawHeavyEnemy(ctx);
                break;
            case 'boss':
                this.drawBossEnemy(ctx);
                break;
        }
        
        ctx.restore();
    }
    
    drawNormalEnemy(ctx) {
        const gradient = ctx.createLinearGradient(0, -this.height / 2, 0, this.height / 2);
        gradient.addColorStop(0, '#cc3333');
        gradient.addColorStop(1, '#660000');
        
        ctx.fillStyle = gradient;
        
        ctx.beginPath();
        ctx.moveTo(0, this.height / 2);
        ctx.lineTo(-this.width / 2, -this.height / 3);
        ctx.lineTo(0, -this.height / 2);
        ctx.lineTo(this.width / 2, -this.height / 3);
        ctx.closePath();
        ctx.fill();
        
        ctx.strokeStyle = '#ff4444';
        ctx.lineWidth = 2;
        ctx.stroke();
        
        ctx.fillStyle = '#ff6666';
        ctx.beginPath();
        ctx.arc(0, 0, 6, 0, Math.PI * 2);
        ctx.fill();
    }
    
    drawFastEnemy(ctx) {
        const gradient = ctx.createLinearGradient(0, -this.height / 2, 0, this.height / 2);
        gradient.addColorStop(0, '#ffaa00');
        gradient.addColorStop(1, '#885500');
        
        ctx.fillStyle = gradient;
        
        ctx.beginPath();
        ctx.moveTo(0, this.height / 2);
        ctx.lineTo(-this.width / 2, 0);
        ctx.lineTo(0, -this.height / 2);
        ctx.lineTo(this.width / 2, 0);
        ctx.closePath();
        ctx.fill();
        
        ctx.strokeStyle = '#ffcc00';
        ctx.lineWidth = 2;
        ctx.stroke();
        
        ctx.fillStyle = '#ffdd66';
        ctx.beginPath();
        ctx.ellipse(0, 0, 4, 8, 0, 0, Math.PI * 2);
        ctx.fill();
    }
    
    drawHeavyEnemy(ctx) {
        const gradient = ctx.createLinearGradient(0, -this.height / 2, 0, this.height / 2);
        gradient.addColorStop(0, '#8833ff');
        gradient.addColorStop(1, '#4400aa');
        
        ctx.fillStyle = gradient;
        
        ctx.beginPath();
        ctx.moveTo(0, this.height / 2);
        ctx.lineTo(-this.width / 2, this.height / 4);
        ctx.lineTo(-this.width / 3, -this.height / 3);
        ctx.lineTo(0, -this.height / 2);
        ctx.lineTo(this.width / 3, -this.height / 3);
        ctx.lineTo(this.width / 2, this.height / 4);
        ctx.closePath();
        ctx.fill();
        
        ctx.strokeStyle = '#aa44ff';
        ctx.lineWidth = 3;
        ctx.stroke();
        
        ctx.fillStyle = '#cc88ff';
        ctx.fillRect(-15, -5, 30, 10);
        
        ctx.fillStyle = '#ff44ff';
        ctx.beginPath();
        ctx.arc(-this.width / 3, this.height / 4, 5, 0, Math.PI * 2);
        ctx.fill();
        ctx.beginPath();
        ctx.arc(this.width / 3, this.height / 4, 5, 0, Math.PI * 2);
        ctx.fill();
    }
    
    drawBossEnemy(ctx) {
        const gradient = ctx.createRadialGradient(0, 0, 0, 0, 0, this.width / 2);
        gradient.addColorStop(0, '#ff3366');
        gradient.addColorStop(0.5, '#cc0044');
        gradient.addColorStop(1, '#660022');
        
        ctx.fillStyle = gradient;
        
        ctx.beginPath();
        ctx.moveTo(0, this.height / 2);
        ctx.lineTo(-this.width / 2, this.height / 4);
        ctx.lineTo(-this.width / 2, -this.height / 4);
        ctx.lineTo(-this.width / 4, -this.height / 2);
        ctx.lineTo(this.width / 4, -this.height / 2);
        ctx.lineTo(this.width / 2, -this.height / 4);
        ctx.lineTo(this.width / 2, this.height / 4);
        ctx.closePath();
        ctx.fill();
        
        ctx.strokeStyle = '#ff6688';
        ctx.lineWidth = 4;
        ctx.stroke();
        
        ctx.fillStyle = '#ff00ff';
        ctx.shadowColor = '#ff00ff';
        ctx.shadowBlur = 10;
        ctx.beginPath();
        ctx.arc(0, 0, 15, 0, Math.PI * 2);
        ctx.fill();
        ctx.shadowBlur = 0;
        
        ctx.fillStyle = '#ff4444';
        ctx.beginPath();
        ctx.arc(-this.width / 3, 0, 10, 0, Math.PI * 2);
        ctx.fill();
        ctx.beginPath();
        ctx.arc(this.width / 3, 0, 10, 0, Math.PI * 2);
        ctx.fill();
        
        ctx.fillStyle = '#ffff00';
        ctx.beginPath();
        ctx.arc(-this.width / 3, 0, 5, 0, Math.PI * 2);
        ctx.fill();
        ctx.beginPath();
        ctx.arc(this.width / 3, 0, 5, 0, Math.PI * 2);
        ctx.fill();
    }
}

class Player {
    constructor(x, y, game) {
        this.game = game;
        this.x = x;
        this.y = y;
        this.width = 40;
        this.height = 50;
        
        this.speed = 6;
        this.health = 100;
        this.maxHealth = 100;
        this.powerLevel = 1;
        this.maxPowerLevel = 5;
        
        this.active = true;
        this.invincible = false;
        this.invincibleTimer = 0;
        this.invincibleDuration = 60;
        
        this.shootTimer = 0;
        this.shootInterval = 10;
        
        this.skills = {
            shield: { available: false, cooldown: 0, maxCooldown: 300 },
            bomb: { available: false, cooldown: 0, maxCooldown: 600 },
            rage: { available: false, cooldown: 0, maxCooldown: 480, active: false, duration: 0 }
        };
        
        this.engineParticles = [];
    }
    
    update() {
        this.move();
        this.shoot();
        this.updateInvincibility();
        this.updateSkills();
        this.updateEngineParticles();
        
        if (this.x < 0) this.x = 0;
        if (this.x + this.width > this.game.width) this.x = this.game.width - this.width;
        if (this.y < 0) this.y = 0;
        if (this.y + this.height > this.game.height) this.y = this.game.height - this.height;
    }
    
    move() {
        if (Input.left) {
            this.x -= this.speed;
        }
        if (Input.right) {
            this.x += this.speed;
        }
        if (Input.up) {
            this.y -= this.speed;
        }
        if (Input.down) {
            this.y += this.speed;
        }
    }
    
    shoot() {
        this.shootTimer++;
        
        if (this.shootTimer >= this.shootInterval) {
            this.shootTimer = 0;
            this.createBullets();
        }
    }
    
    createBullets() {
        const centerX = this.x + this.width / 2;
        const topY = this.y;
        const damage = 10 + this.powerLevel * 5;
        
        switch (this.powerLevel) {
            case 1:
                this.game.playerBullets.push(new Bullet(centerX - 3, topY, 0, -10, damage, '#00ffff', 'player'));
                break;
                
            case 2:
                this.game.playerBullets.push(new Bullet(centerX - 10, topY, 0, -10, damage, '#00ffff', 'player'));
                this.game.playerBullets.push(new Bullet(centerX + 4, topY, 0, -10, damage, '#00ffff', 'player'));
                break;
                
            case 3:
                this.game.playerBullets.push(new Bullet(centerX - 3, topY, 0, -10, damage, '#00ffff', 'player'));
                this.game.playerBullets.push(new Bullet(centerX - 15, topY + 10, -1, -10, damage, '#0088ff', 'player'));
                this.game.playerBullets.push(new Bullet(centerX + 9, topY + 10, 1, -10, damage, '#0088ff', 'player'));
                break;
                
            case 4:
                this.game.playerBullets.push(new Bullet(centerX - 10, topY, 0, -10, damage, '#00ffff', 'player'));
                this.game.playerBullets.push(new Bullet(centerX + 4, topY, 0, -10, damage, '#00ffff', 'player'));
                this.game.playerBullets.push(new Bullet(centerX - 20, topY + 15, -1.5, -10, damage, '#0088ff', 'player'));
                this.game.playerBullets.push(new Bullet(centerX + 14, topY + 15, 1.5, -10, damage, '#0088ff', 'player'));
                break;
                
            case 5:
                this.game.playerBullets.push(new Bullet(centerX - 3, topY, 0, -12, damage * 1.5, '#ffff00', 'player', true));
                this.game.playerBullets.push(new Bullet(centerX - 18, topY + 10, 0, -10, damage, '#00ffff', 'player'));
                this.game.playerBullets.push(new Bullet(centerX + 12, topY + 10, 0, -10, damage, '#00ffff', 'player'));
                this.game.playerBullets.push(new Bullet(centerX - 30, topY + 20, -2, -10, damage, '#0088ff', 'player'));
                this.game.playerBullets.push(new Bullet(centerX + 24, topY + 20, 2, -10, damage, '#0088ff', 'player'));
                break;
        }
    }
    
    takeDamage(amount) {
        if (this.invincible) return;
        
        this.health -= amount;
        this.invincible = true;
        this.invincibleTimer = this.invincibleDuration;
        
        this.game.updateUI();
        
        if (this.health <= 0) {
            this.health = 0;
            this.active = false;
            this.game.createExplosion(this.x + this.width / 2, this.y + this.height / 2);
        }
    }
    
    updateInvincibility() {
        if (this.invincible) {
            this.invincibleTimer--;
            if (this.invincibleTimer <= 0) {
                this.invincible = false;
            }
        }
    }
    
    updateSkills() {
        for (let skill in this.skills) {
            if (this.skills[skill].cooldown > 0) {
                this.skills[skill].cooldown--;
            }
            
            if (skill === 'rage' && this.skills[skill].active) {
                this.skills[skill].duration--;
                if (this.skills[skill].duration <= 0) {
                    this.skills[skill].active = false;
                    this.shootInterval = 10;
                }
            }
        }
        
        this.updateSkillUI();
    }
    
    updateSkillUI() {
        const skill1 = document.getElementById('skill-1');
        const skill2 = document.getElementById('skill-2');
        const skill3 = document.getElementById('skill-3');
        
        if (this.skills.shield.available && this.skills.shield.cooldown <= 0) {
            skill1.classList.add('active');
        } else {
            skill1.classList.remove('active');
        }
        
        if (this.skills.bomb.available && this.skills.bomb.cooldown <= 0) {
            skill2.classList.add('active');
        } else {
            skill2.classList.remove('active');
        }
        
        if (this.skills.rage.available && this.skills.rage.cooldown <= 0) {
            skill3.classList.add('active');
        } else {
            skill3.classList.remove('active');
        }
    }
    
    useShield() {
        if (!this.skills.shield.available || this.skills.shield.cooldown > 0) return;
        
        this.invincible = true;
        this.invincibleTimer = 180;
        this.skills.shield.cooldown = this.skills.shield.maxCooldown;
    }
    
    useBomb() {
        if (!this.skills.bomb.available || this.skills.bomb.cooldown > 0) return;
        
        for (let enemy of this.game.enemies) {
            if (enemy.active) {
                this.game.score += enemy.scoreValue;
                this.game.createExplosion(enemy.x + enemy.width / 2, enemy.y + enemy.height / 2);
            }
            enemy.active = false;
        }
        
        for (let bullet of this.game.enemyBullets) {
            bullet.active = false;
        }
        
        this.skills.bomb.cooldown = this.skills.bomb.maxCooldown;
        this.game.updateUI();
    }
    
    useRage() {
        if (!this.skills.rage.available || this.skills.rage.cooldown > 0) return;
        
        this.skills.rage.active = true;
        this.skills.rage.duration = 300;
        this.shootInterval = 5;
        this.skills.rage.cooldown = this.skills.rage.maxCooldown;
    }
    
    upgradePower() {
        if (this.powerLevel < this.maxPowerLevel) {
            this.powerLevel++;
            this.game.updateUI();
        }
    }
    
    heal(amount) {
        this.health = Math.min(this.health + amount, this.maxHealth);
        this.game.updateUI();
    }
    
    unlockSkill(skillName) {
        if (this.skills[skillName]) {
            this.skills[skillName].available = true;
        }
    }
    
    updateEngineParticles() {
        if (Math.random() < 0.5) {
            this.engineParticles.push({
                x: this.x + this.width / 2 + (Math.random() - 0.5) * 10,
                y: this.y + this.height,
                size: Math.random() * 4 + 2,
                life: 10,
                maxLife: 10
            });
        }
        
        for (let i = this.engineParticles.length - 1; i >= 0; i--) {
            const p = this.engineParticles[i];
            p.y += 2;
            p.life--;
            p.size *= 0.95;
            
            if (p.life <= 0) {
                this.engineParticles.splice(i, 1);
            }
        }
    }
    
    draw(ctx) {
        if (this.invincible && Math.floor(this.invincibleTimer / 5) % 2 === 0) {
            ctx.globalAlpha = 0.5;
        }
        
        this.drawEngineParticles(ctx);
        
        ctx.save();
        ctx.translate(this.x + this.width / 2, this.y + this.height / 2);
        
        const gradient = ctx.createLinearGradient(0, -this.height / 2, 0, this.height / 2);
        gradient.addColorStop(0, '#00aaff');
        gradient.addColorStop(0.5, '#0066cc');
        gradient.addColorStop(1, '#003366');
        
        ctx.fillStyle = gradient;
        
        ctx.beginPath();
        ctx.moveTo(0, -this.height / 2);
        ctx.lineTo(-this.width / 2, this.height / 3);
        ctx.lineTo(-this.width / 4, this.height / 2);
        ctx.lineTo(0, this.height / 3);
        ctx.lineTo(this.width / 4, this.height / 2);
        ctx.lineTo(this.width / 2, this.height / 3);
        ctx.closePath();
        ctx.fill();
        
        ctx.strokeStyle = '#00ffff';
        ctx.lineWidth = 2;
        ctx.stroke();
        
        ctx.fillStyle = '#00ffff';
        ctx.globalAlpha = 0.6;
        ctx.beginPath();
        ctx.ellipse(0, -this.height / 6, 8, 12, 0, 0, Math.PI * 2);
        ctx.fill();
        
        if (this.skills.rage.active) {
            ctx.globalAlpha = 0.3 + Math.sin(Date.now() / 100) * 0.2;
            ctx.fillStyle = '#ff00ff';
            ctx.beginPath();
            ctx.arc(0, 0, this.width, 0, Math.PI * 2);
            ctx.fill();
        }
        
        ctx.restore();
        ctx.globalAlpha = 1;
    }
    
    drawEngineParticles(ctx) {
        for (let p of this.engineParticles) {
            const alpha = p.life / p.maxLife;
            const gradient = ctx.createRadialGradient(p.x, p.y, 0, p.x, p.y, p.size);
            gradient.addColorStop(0, `rgba(255, 200, 0, ${alpha})`);
            gradient.addColorStop(0.5, `rgba(255, 100, 0, ${alpha * 0.7})`);
            gradient.addColorStop(1, `rgba(255, 0, 0, 0)`);
            
            ctx.fillStyle = gradient;
            ctx.beginPath();
            ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
            ctx.fill();
        }
    }
}

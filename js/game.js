class Game {
    constructor() {
        this.canvas = document.getElementById('gameCanvas');
        this.ctx = this.canvas.getContext('2d');
        this.width = this.canvas.width;
        this.height = this.canvas.height;
        
        this.state = 'start';
        this.score = 0;
        this.highScore = this.getHighScore();
        
        this.player = null;
        this.enemies = [];
        this.playerBullets = [];
        this.enemyBullets = [];
        this.powerups = [];
        this.particles = [];
        
        this.enemySpawnTimer = 0;
        this.enemySpawnInterval = 60;
        this.difficulty = 1;
        this.wave = 1;
        this.waveTimer = 0;
        this.waveInterval = 600;
        
        this.backgroundStars = [];
        this.initBackgroundStars();
        
        this.lastTime = 0;
        this.deltaTime = 0;
        
        this.gameLoop = this.gameLoop.bind(this);
    }
    
    initBackgroundStars() {
        for (let i = 0; i < 100; i++) {
            this.backgroundStars.push({
                x: Math.random() * this.width,
                y: Math.random() * this.height,
                size: Math.random() * 2 + 0.5,
                speed: Math.random() * 1 + 0.5,
                opacity: Math.random() * 0.5 + 0.5
            });
        }
    }
    
    updateBackgroundStars() {
        for (let star of this.backgroundStars) {
            star.y += star.speed;
            if (star.y > this.height) {
                star.y = 0;
                star.x = Math.random() * this.width;
            }
        }
    }
    
    drawBackgroundStars() {
        this.ctx.fillStyle = '#fff';
        for (let star of this.backgroundStars) {
            this.ctx.globalAlpha = star.opacity;
            this.ctx.beginPath();
            this.ctx.arc(star.x, star.y, star.size, 0, Math.PI * 2);
            this.ctx.fill();
        }
        this.ctx.globalAlpha = 1;
    }
    
    init() {
        this.player = new Player(this.width / 2, this.height - 80, this);
        this.enemies = [];
        this.playerBullets = [];
        this.enemyBullets = [];
        this.powerups = [];
        this.particles = [];
        this.score = 0;
        this.difficulty = 1;
        this.wave = 1;
        this.waveTimer = 0;
        this.enemySpawnTimer = 0;
        
        this.updateUI();
    }
    
    start() {
        this.state = 'playing';
        this.init();
        this.hideScreens();
        document.getElementById('game-ui').classList.remove('hidden');
        requestAnimationFrame(this.gameLoop);
    }
    
    gameLoop(currentTime) {
        if (this.state !== 'playing') return;
        
        this.deltaTime = (currentTime - this.lastTime) / 16.67;
        this.lastTime = currentTime;
        
        this.update();
        this.render();
        
        requestAnimationFrame(this.gameLoop);
    }
    
    update() {
        this.updateBackgroundStars();
        
        if (this.player && this.player.active) {
            this.player.update();
        }
        
        this.updateEnemies();
        this.updateBullets();
        this.updatePowerups();
        this.updateParticles();
        
        this.checkCollisions();
        
        this.spawnEnemies();
        this.updateDifficulty();
        
        this.checkGameOver();
    }
    
    render() {
        this.ctx.fillStyle = '#000';
        this.ctx.fillRect(0, 0, this.width, this.height);
        
        this.drawBackgroundStars();
        this.drawBaseLine();
        
        if (this.player && this.player.active) {
            this.player.draw(this.ctx);
        }
        
        for (let enemy of this.enemies) {
            if (enemy.active) {
                enemy.draw(this.ctx);
            }
        }
        
        for (let bullet of this.playerBullets) {
            if (bullet.active) {
                bullet.draw(this.ctx);
            }
        }
        
        for (let bullet of this.enemyBullets) {
            if (bullet.active) {
                bullet.draw(this.ctx);
            }
        }
        
        for (let powerup of this.powerups) {
            if (powerup.active) {
                powerup.draw(this.ctx);
            }
        }
        
        for (let particle of this.particles) {
            if (particle.active) {
                particle.draw(this.ctx);
            }
        }
        
        this.drawWaveInfo();
    }
    
    drawBaseLine() {
        this.ctx.strokeStyle = 'rgba(255, 0, 0, 0.3)';
        this.ctx.lineWidth = 2;
        this.ctx.setLineDash([10, 5]);
        this.ctx.beginPath();
        this.ctx.moveTo(0, this.height - 50);
        this.ctx.lineTo(this.width, this.height - 50);
        this.ctx.stroke();
        this.ctx.setLineDash([]);
    }
    
    drawWaveInfo() {
        this.ctx.fillStyle = 'rgba(255, 255, 255, 0.7)';
        this.ctx.font = '14px Courier New';
        this.ctx.textAlign = 'right';
        this.ctx.fillText(`第 ${this.wave} 波`, this.width - 10, 60);
    }
    
    updateEnemies() {
        for (let i = this.enemies.length - 1; i >= 0; i--) {
            const enemy = this.enemies[i];
            if (enemy.active) {
                enemy.update();
            } else {
                this.enemies.splice(i, 1);
            }
        }
    }
    
    updateBullets() {
        for (let i = this.playerBullets.length - 1; i >= 0; i--) {
            const bullet = this.playerBullets[i];
            if (bullet.active) {
                bullet.update();
            } else {
                this.playerBullets.splice(i, 1);
            }
        }
        
        for (let i = this.enemyBullets.length - 1; i >= 0; i--) {
            const bullet = this.enemyBullets[i];
            if (bullet.active) {
                bullet.update();
            } else {
                this.enemyBullets.splice(i, 1);
            }
        }
    }
    
    updatePowerups() {
        for (let i = this.powerups.length - 1; i >= 0; i--) {
            const powerup = this.powerups[i];
            if (powerup.active) {
                powerup.update();
            } else {
                this.powerups.splice(i, 1);
            }
        }
    }
    
    updateParticles() {
        for (let i = this.particles.length - 1; i >= 0; i--) {
            const particle = this.particles[i];
            if (particle.active) {
                particle.update();
            } else {
                this.particles.splice(i, 1);
            }
        }
    }
    
    checkCollisions() {
        if (!this.player || !this.player.active) return;
        
        for (let bullet of this.playerBullets) {
            if (!bullet.active) continue;
            
            for (let enemy of this.enemies) {
                if (!enemy.active) continue;
                
                if (this.rectCollision(bullet, enemy)) {
                    bullet.active = false;
                    enemy.takeDamage(bullet.damage);
                    
                    this.createHitEffect(bullet.x, bullet.y);
                    
                    if (!enemy.active) {
                        this.score += enemy.scoreValue;
                        this.updateUI();
                        
                        if (Math.random() < 0.15) {
                            this.spawnPowerup(enemy.x, enemy.y);
                        }
                    }
                }
            }
        }
        
        for (let bullet of this.enemyBullets) {
            if (!bullet.active) continue;
            
            if (this.rectCollision(bullet, this.player)) {
                bullet.active = false;
                this.player.takeDamage(bullet.damage);
                this.createHitEffect(bullet.x, bullet.y, '#ff0000');
            }
        }
        
        for (let enemy of this.enemies) {
            if (!enemy.active) continue;
            
            if (this.rectCollision(enemy, this.player)) {
                this.player.takeDamage(30);
                enemy.takeDamage(enemy.health);
                this.createExplosion(enemy.x, enemy.y);
            }
            
            if (enemy.y + enemy.height > this.height - 50) {
                this.gameOver();
                return;
            }
        }
        
        for (let powerup of this.powerups) {
            if (!powerup.active) continue;
            
            if (this.rectCollision(powerup, this.player)) {
                powerup.apply(this.player);
                powerup.active = false;
                this.createCollectEffect(powerup.x, powerup.y, powerup.color);
            }
        }
    }
    
    rectCollision(rect1, rect2) {
        return rect1.x < rect2.x + rect2.width &&
               rect1.x + rect1.width > rect2.x &&
               rect1.y < rect2.y + rect2.height &&
               rect1.y + rect1.height > rect2.y;
    }
    
    spawnEnemies() {
        this.enemySpawnTimer++;
        
        if (this.enemySpawnTimer >= this.enemySpawnInterval) {
            this.enemySpawnTimer = 0;
            
            const enemyType = this.getRandomEnemyType();
            const x = Math.random() * (this.width - 50) + 25;
            const enemy = new Enemy(x, -50, enemyType, this);
            this.enemies.push(enemy);
        }
    }
    
    getRandomEnemyType() {
        const rand = Math.random();
        const waveBonus = Math.min(this.wave * 0.05, 0.4);
        
        if (this.wave % 5 === 0 && this.enemies.filter(e => e.type === 'boss').length === 0) {
            return 'boss';
        }
        
        if (rand < 0.5 - waveBonus) {
            return 'normal';
        } else if (rand < 0.75) {
            return 'fast';
        } else {
            return 'heavy';
        }
    }
    
    spawnPowerup(x, y) {
        const types = ['weapon', 'shield', 'health', 'score', 'skill'];
        const type = types[Math.floor(Math.random() * types.length)];
        const powerup = new Powerup(x, y, type, this);
        this.powerups.push(powerup);
    }
    
    createHitEffect(x, y, color = '#ffff00') {
        for (let i = 0; i < 5; i++) {
            this.particles.push(new Particle(x, y, color, 'hit'));
        }
    }
    
    createExplosion(x, y) {
        for (let i = 0; i < 15; i++) {
            this.particles.push(new Particle(x, y, '#ff6600', 'explosion'));
        }
        for (let i = 0; i < 10; i++) {
            this.particles.push(new Particle(x, y, '#ffff00', 'explosion'));
        }
    }
    
    createCollectEffect(x, y, color) {
        for (let i = 0; i < 8; i++) {
            this.particles.push(new Particle(x, y, color, 'collect'));
        }
    }
    
    updateDifficulty() {
        this.waveTimer++;
        
        if (this.waveTimer >= this.waveInterval) {
            this.waveTimer = 0;
            this.wave++;
            this.difficulty = 1 + this.wave * 0.1;
            this.enemySpawnInterval = Math.max(30, 60 - this.wave * 2);
        }
    }
    
    checkGameOver() {
        if (this.player && !this.player.active) {
            this.gameOver();
        }
    }
    
    gameOver() {
        this.state = 'gameover';
        
        if (this.score > this.highScore) {
            this.highScore = this.score;
            this.setHighScore(this.score);
        }
        
        document.getElementById('final-score').textContent = this.score;
        document.getElementById('game-over-screen').classList.remove('hidden');
        document.getElementById('game-ui').classList.add('hidden');
    }
    
    updateUI() {
        document.getElementById('score').textContent = this.score;
        
        if (this.player) {
            document.getElementById('health').textContent = this.player.health;
            document.getElementById('power').textContent = this.player.powerLevel;
            
            const healthPercent = (this.player.health / this.player.maxHealth) * 100;
            document.getElementById('health-fill').style.width = healthPercent + '%';
        }
    }
    
    hideScreens() {
        document.getElementById('start-screen').classList.add('hidden');
        document.getElementById('game-over-screen').classList.add('hidden');
        document.getElementById('tutorial-screen').classList.add('hidden');
    }
    
    getHighScore() {
        const score = localStorage.getItem('thunderFighterHighScore');
        return score ? parseInt(score) : 0;
    }
    
    setHighScore(score) {
        localStorage.setItem('thunderFighterHighScore', score.toString());
    }
}

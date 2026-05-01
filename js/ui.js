class UI {
    constructor(game) {
        this.game = game;
        this.initEventListeners();
    }
    
    initEventListeners() {
        const startBtn = document.getElementById('start-btn');
        if (startBtn) {
            startBtn.addEventListener('click', () => {
                this.game.start();
            });
        }
        
        const tutorialBtn = document.getElementById('tutorial-btn');
        if (tutorialBtn) {
            tutorialBtn.addEventListener('click', () => {
                this.showTutorial();
            });
        }
        
        const restartBtn = document.getElementById('restart-btn');
        if (restartBtn) {
            restartBtn.addEventListener('click', () => {
                this.game.start();
            });
        }
        
        const menuBtn = document.getElementById('menu-btn');
        if (menuBtn) {
            menuBtn.addEventListener('click', () => {
                this.showMainMenu();
            });
        }
        
        const backBtn = document.getElementById('back-btn');
        if (backBtn) {
            backBtn.addEventListener('click', () => {
                this.showMainMenu();
            });
        }
        
        document.addEventListener('keydown', (e) => {
            if (e.key === 'Enter' || e.key === ' ') {
                if (this.game.state === 'start') {
                    this.game.start();
                    e.preventDefault();
                } else if (this.game.state === 'gameover') {
                    this.game.start();
                    e.preventDefault();
                }
            }
        });
    }
    
    showMainMenu() {
        this.game.state = 'start';
        
        document.getElementById('start-screen').classList.remove('hidden');
        document.getElementById('game-over-screen').classList.add('hidden');
        document.getElementById('tutorial-screen').classList.add('hidden');
        document.getElementById('game-ui').classList.add('hidden');
    }
    
    showTutorial() {
        document.getElementById('start-screen').classList.add('hidden');
        document.getElementById('game-over-screen').classList.add('hidden');
        document.getElementById('tutorial-screen').classList.remove('hidden');
    }
    
    updateScore(score) {
        const scoreElement = document.getElementById('score');
        if (scoreElement) {
            scoreElement.textContent = score;
        }
    }
    
    updateHealth(health, maxHealth) {
        const healthElement = document.getElementById('health');
        const healthFill = document.getElementById('health-fill');
        
        if (healthElement) {
            healthElement.textContent = Math.max(0, health);
        }
        
        if (healthFill) {
            const percentage = Math.max(0, Math.min(100, (health / maxHealth) * 100));
            healthFill.style.width = percentage + '%';
            
            if (percentage < 25) {
                healthFill.style.background = 'linear-gradient(180deg, #ff0000 0%, #aa0000 100%)';
            } else if (percentage < 50) {
                healthFill.style.background = 'linear-gradient(180deg, #ff6600 0%, #cc4400 100%)';
            } else {
                healthFill.style.background = 'linear-gradient(180deg, #ff4444 0%, #cc0000 100%)';
            }
        }
    }
    
    updatePowerLevel(powerLevel) {
        const powerElement = document.getElementById('power');
        if (powerElement) {
            powerElement.textContent = powerLevel;
        }
    }
    
    updateFinalScore(score) {
        const finalScoreElement = document.getElementById('final-score');
        if (finalScoreElement) {
            finalScoreElement.textContent = score;
        }
    }
    
    updateSkillIcons(skills) {
        const skill1 = document.getElementById('skill-1');
        const skill2 = document.getElementById('skill-2');
        const skill3 = document.getElementById('skill-3');
        
        if (skill1) {
            if (skills.shield.available && skills.shield.cooldown <= 0) {
                skill1.classList.add('active');
                skill1.style.opacity = '1';
            } else if (skills.shield.available) {
                skill1.classList.remove('active');
                skill1.style.opacity = '0.5';
            } else {
                skill1.classList.remove('active');
                skill1.style.opacity = '0.3';
            }
        }
        
        if (skill2) {
            if (skills.bomb.available && skills.bomb.cooldown <= 0) {
                skill2.classList.add('active');
                skill2.style.opacity = '1';
            } else if (skills.bomb.available) {
                skill2.classList.remove('active');
                skill2.style.opacity = '0.5';
            } else {
                skill2.classList.remove('active');
                skill2.style.opacity = '0.3';
            }
        }
        
        if (skill3) {
            if (skills.rage.available && skills.rage.cooldown <= 0) {
                skill3.classList.add('active');
                skill3.style.opacity = '1';
            } else if (skills.rage.available) {
                skill3.classList.remove('active');
                skill3.style.opacity = '0.5';
            } else {
                skill3.classList.remove('active');
                skill3.style.opacity = '0.3';
            }
        }
    }
    
    flashScreen(color = 'rgba(255, 255, 255, 0.3)') {
        const canvas = document.getElementById('gameCanvas');
        if (canvas) {
            const ctx = canvas.getContext('2d');
            ctx.save();
            ctx.fillStyle = color;
            ctx.fillRect(0, 0, canvas.width, canvas.height);
            ctx.restore();
        }
    }
}

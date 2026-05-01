class Powerup {
    constructor(x, y, type, game) {
        this.game = game;
        this.x = x;
        this.y = y;
        this.type = type;
        this.active = true;
        
        this.width = 25;
        this.height = 25;
        this.speed = 2;
        
        this.rotation = 0;
        this.rotationSpeed = 0.05;
        this.pulseScale = 1;
        this.pulseDirection = 1;
        
        this.setPropertiesByType();
    }
    
    setPropertiesByType() {
        switch (this.type) {
            case 'weapon':
                this.color = '#ff4444';
                this.glowColor = '#ff0000';
                this.name = '武器升级';
                break;
            case 'shield':
                this.color = '#4444ff';
                this.glowColor = '#0000ff';
                this.name = '护盾';
                break;
            case 'health':
                this.color = '#44ff44';
                this.glowColor = '#00ff00';
                this.name = '生命恢复';
                break;
            case 'score':
                this.color = '#ffff44';
                this.glowColor = '#ffff00';
                this.name = '额外分数';
                break;
            case 'skill':
                this.color = '#ff44ff';
                this.glowColor = '#ff00ff';
                this.name = '技能解锁';
                break;
            default:
                this.color = '#ffffff';
                this.glowColor = '#ffffff';
                this.name = '未知';
        }
    }
    
    update() {
        this.y += this.speed;
        this.rotation += this.rotationSpeed;
        
        this.pulseScale += this.pulseDirection * 0.02;
        if (this.pulseScale > 1.2) {
            this.pulseDirection = -1;
        } else if (this.pulseScale < 0.8) {
            this.pulseDirection = 1;
        }
        
        if (this.y > this.game.height + 50) {
            this.active = false;
        }
    }
    
    apply(player) {
        switch (this.type) {
            case 'weapon':
                player.upgradePower();
                break;
            case 'shield':
                player.unlockSkill('shield');
                player.useShield();
                break;
            case 'health':
                player.heal(30);
                break;
            case 'score':
                this.game.score += 500;
                this.game.updateUI();
                break;
            case 'skill':
                const skills = ['bomb', 'rage', 'shield'];
                const randomSkill = skills[Math.floor(Math.random() * skills.length)];
                player.unlockSkill(randomSkill);
                break;
        }
    }
    
    draw(ctx) {
        ctx.save();
        ctx.translate(this.x + this.width / 2, this.y + this.height / 2);
        ctx.rotate(this.rotation);
        ctx.scale(this.pulseScale, this.pulseScale);
        
        ctx.shadowColor = this.glowColor;
        ctx.shadowBlur = 20;
        
        const gradient = ctx.createRadialGradient(0, 0, 0, 0, 0, this.width / 2);
        gradient.addColorStop(0, '#ffffff');
        gradient.addColorStop(0.3, this.color);
        gradient.addColorStop(1, this.glowColor);
        
        ctx.fillStyle = gradient;
        
        ctx.beginPath();
        for (let i = 0; i < 6; i++) {
            const angle = (i * Math.PI * 2) / 6 - Math.PI / 2;
            const x = Math.cos(angle) * (this.width / 2);
            const y = Math.sin(angle) * (this.width / 2);
            
            if (i === 0) {
                ctx.moveTo(x, y);
            } else {
                ctx.lineTo(x, y);
            }
        }
        ctx.closePath();
        ctx.fill();
        
        ctx.shadowBlur = 0;
        
        ctx.fillStyle = '#ffffff';
        ctx.font = '14px Arial';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        
        switch (this.type) {
            case 'weapon':
                ctx.fillText('W', 0, 0);
                break;
            case 'shield':
                ctx.fillText('S', 0, 0);
                break;
            case 'health':
                ctx.fillText('+', 0, 0);
                break;
            case 'score':
                ctx.fillText('$', 0, 0);
                break;
            case 'skill':
                ctx.fillText('?', 0, 0);
                break;
        }
        
        ctx.restore();
    }
}

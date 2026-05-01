class Bullet {
    constructor(x, y, vx, vy, damage, color, owner, isLaser = false) {
        this.x = x;
        this.y = y;
        this.vx = vx;
        this.vy = vy;
        this.damage = damage;
        this.color = color;
        this.owner = owner;
        this.isLaser = isLaser;
        this.active = true;
        
        if (isLaser) {
            this.width = 8;
            this.height = 30;
        } else {
            this.width = 6;
            this.height = 12;
        }
    }
    
    update() {
        this.x += this.vx;
        this.y += this.vy;
        
        if (this.y < -50 || this.y > 850 || this.x < -50 || this.x > 530) {
            this.active = false;
        }
    }
    
    draw(ctx) {
        ctx.save();
        
        if (this.owner === 'player') {
            this.drawPlayerBullet(ctx);
        } else {
            this.drawEnemyBullet(ctx);
        }
        
        ctx.restore();
    }
    
    drawPlayerBullet(ctx) {
        ctx.translate(this.x + this.width / 2, this.y + this.height / 2);
        
        if (this.isLaser) {
            const gradient = ctx.createLinearGradient(0, -this.height / 2, 0, this.height / 2);
            gradient.addColorStop(0, '#ffffff');
            gradient.addColorStop(0.3, this.color);
            gradient.addColorStop(0.7, this.color);
            gradient.addColorStop(1, 'rgba(255, 255, 0, 0)');
            
            ctx.fillStyle = gradient;
            ctx.shadowColor = this.color;
            ctx.shadowBlur = 15;
            
            ctx.fillRect(-this.width / 2, -this.height / 2, this.width, this.height);
            
            ctx.fillStyle = 'rgba(255, 255, 255, 0.8)';
            ctx.fillRect(-this.width / 4, -this.height / 2, this.width / 2, this.height);
        } else {
            const gradient = ctx.createLinearGradient(0, -this.height / 2, 0, this.height / 2);
            gradient.addColorStop(0, '#ffffff');
            gradient.addColorStop(0.5, this.color);
            gradient.addColorStop(1, 'rgba(0, 255, 255, 0)');
            
            ctx.fillStyle = gradient;
            ctx.shadowColor = this.color;
            ctx.shadowBlur = 10;
            
            ctx.beginPath();
            ctx.moveTo(0, -this.height / 2);
            ctx.lineTo(-this.width / 2, this.height / 2);
            ctx.lineTo(this.width / 2, this.height / 2);
            ctx.closePath();
            ctx.fill();
        }
        
        ctx.shadowBlur = 0;
    }
    
    drawEnemyBullet(ctx) {
        ctx.translate(this.x + this.width / 2, this.y + this.height / 2);
        
        const gradient = ctx.createRadialGradient(0, 0, 0, 0, 0, this.width);
        gradient.addColorStop(0, '#ffffff');
        gradient.addColorStop(0.3, this.color);
        gradient.addColorStop(1, 'rgba(255, 0, 0, 0)');
        
        ctx.fillStyle = gradient;
        ctx.shadowColor = this.color;
        ctx.shadowBlur = 8;
        
        ctx.beginPath();
        ctx.arc(0, 0, this.width, 0, Math.PI * 2);
        ctx.fill();
        
        ctx.fillStyle = 'rgba(255, 255, 255, 0.8)';
        ctx.beginPath();
        ctx.arc(0, 0, this.width / 3, 0, Math.PI * 2);
        ctx.fill();
        
        ctx.shadowBlur = 0;
    }
}

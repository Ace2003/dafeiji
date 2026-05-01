class Particle {
    constructor(x, y, color, type) {
        this.x = x;
        this.y = y;
        this.color = color;
        this.type = type;
        this.active = true;
        
        this.setPropertiesByType();
    }
    
    setPropertiesByType() {
        switch (this.type) {
            case 'hit':
                this.vx = (Math.random() - 0.5) * 6;
                this.vy = (Math.random() - 0.5) * 6;
                this.size = Math.random() * 4 + 2;
                this.life = 20;
                this.maxLife = 20;
                this.decay = 0.95;
                break;
                
            case 'explosion':
                const angle = Math.random() * Math.PI * 2;
                const speed = Math.random() * 8 + 2;
                this.vx = Math.cos(angle) * speed;
                this.vy = Math.sin(angle) * speed;
                this.size = Math.random() * 8 + 3;
                this.life = 40;
                this.maxLife = 40;
                this.decay = 0.98;
                break;
                
            case 'collect':
                const collectAngle = Math.random() * Math.PI * 2;
                const collectSpeed = Math.random() * 4 + 1;
                this.vx = Math.cos(collectAngle) * collectSpeed;
                this.vy = Math.sin(collectAngle) * collectSpeed;
                this.size = Math.random() * 6 + 3;
                this.life = 30;
                this.maxLife = 30;
                this.decay = 0.96;
                break;
                
            default:
                this.vx = (Math.random() - 0.5) * 4;
                this.vy = (Math.random() - 0.5) * 4;
                this.size = Math.random() * 3 + 1;
                this.life = 30;
                this.maxLife = 30;
                this.decay = 0.95;
        }
    }
    
    update() {
        this.x += this.vx;
        this.y += this.vy;
        this.vx *= this.decay;
        this.vy *= this.decay;
        this.life--;
        this.size *= 0.97;
        
        if (this.life <= 0 || this.size < 0.5) {
            this.active = false;
        }
    }
    
    draw(ctx) {
        const alpha = this.life / this.maxLife;
        
        ctx.save();
        ctx.globalAlpha = alpha;
        
        if (this.type === 'explosion') {
            const gradient = ctx.createRadialGradient(
                this.x, this.y, 0,
                this.x, this.y, this.size
            );
            gradient.addColorStop(0, '#ffffff');
            gradient.addColorStop(0.3, this.color);
            gradient.addColorStop(1, 'rgba(255, 100, 0, 0)');
            
            ctx.fillStyle = gradient;
            ctx.beginPath();
            ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
            ctx.fill();
        } else {
            ctx.fillStyle = this.color;
            ctx.shadowColor = this.color;
            ctx.shadowBlur = 5;
            
            ctx.beginPath();
            ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
            ctx.fill();
            
            ctx.shadowBlur = 0;
        }
        
        ctx.restore();
    }
}

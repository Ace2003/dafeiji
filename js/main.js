window.addEventListener('load', function() {
    Input.init();
    audioManager.init();
    
    const game = new Game();
    const ui = new UI(game);
    
    window.game = game;
    window.ui = ui;
    
    game.state = 'start';
    
    function startBackgroundAnimation() {
        function animate() {
            if (game.state !== 'playing') {
                game.updateBackgroundStars();
                drawStartScreen();
            }
            requestAnimationFrame(animate);
        }
        animate();
    }
    
    function drawStartScreen() {
        const ctx = game.ctx;
        ctx.fillStyle = '#000';
        ctx.fillRect(0, 0, game.width, game.height);
        
        game.drawBackgroundStars();
    }
    
    startBackgroundAnimation();
    
    console.log('雷霆战机游戏已加载完成！');
    console.log('操作说明：');
    console.log('  - 方向键/WASD：移动战机');
    console.log('  - 空格键：开始/重试');
    console.log('  - 数字键1：护盾技能（需解锁）');
    console.log('  - 数字键2：炸弹技能（需解锁）');
    console.log('  - 数字键3：狂暴技能（需解锁）');
});

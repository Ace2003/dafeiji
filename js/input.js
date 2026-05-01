const Input = {
    left: false,
    right: false,
    up: false,
    down: false,
    space: false,
    shift: false,
    
    init: function() {
        window.addEventListener('keydown', this.onKeyDown.bind(this));
        window.addEventListener('keyup', this.onKeyUp.bind(this));
    },
    
    onKeyDown: function(event) {
        switch (event.key) {
            case 'ArrowLeft':
            case 'a':
            case 'A':
                this.left = true;
                break;
            case 'ArrowRight':
            case 'd':
            case 'D':
                this.right = true;
                break;
            case 'ArrowUp':
            case 'w':
            case 'W':
                this.up = true;
                break;
            case 'ArrowDown':
            case 's':
            case 'S':
                this.down = true;
                break;
            case ' ':
                this.space = true;
                event.preventDefault();
                break;
            case 'Shift':
                this.shift = true;
                break;
            case '1':
                if (window.game && window.game.player) {
                    window.game.player.useShield();
                }
                break;
            case '2':
                if (window.game && window.game.player) {
                    window.game.player.useBomb();
                }
                break;
            case '3':
                if (window.game && window.game.player) {
                    window.game.player.useRage();
                }
                break;
        }
    },
    
    onKeyUp: function(event) {
        switch (event.key) {
            case 'ArrowLeft':
            case 'a':
            case 'A':
                this.left = false;
                break;
            case 'ArrowRight':
            case 'd':
            case 'D':
                this.right = false;
                break;
            case 'ArrowUp':
            case 'w':
            case 'W':
                this.up = false;
                break;
            case 'ArrowDown':
            case 's':
            case 'S':
                this.down = false;
                break;
            case ' ':
                this.space = false;
                break;
            case 'Shift':
                this.shift = false;
                break;
        }
    },
    
    reset: function() {
        this.left = false;
        this.right = false;
        this.up = false;
        this.down = false;
        this.space = false;
        this.shift = false;
    }
};

// Инициализация игры
document.addEventListener('DOMContentLoaded', () => {
    // Получаем элементы DOM
    const canvas = document.getElementById('gameCanvas');
    const ctx = canvas.getContext('2d');
    const startButton = document.getElementById('startButton');
    const gameMessage = document.getElementById('gameMessage');
    const messageTitle = document.getElementById('messageTitle');
    const messageText = document.getElementById('messageText');
    
    // Элементы для отображения состояния игры
    const levelElement = document.getElementById('level');
    const livesElement = document.getElementById('lives');
    const scoreElement = document.getElementById('score');
    const enemiesElement = document.getElementById('enemies');
    const highScoreElement = document.getElementById('highScore');
    
    // Звуковые эффекты
    const shootSound = document.getElementById('shootSound');
    const explosionSound = document.getElementById('explosionSound');
    const powerupSound = document.getElementById('powerupSound');
    
    // Настройки игры
    const TILE_SIZE = 32;
    const GRID_WIDTH = 20;
    const GRID_HEIGHT = 20;
    const PLAYER_SPEED = 2;
    const ENEMY_SPEED = 1;
    const BULLET_SPEED = 5;
    
    // База данных уровней
    const LEVELS = [
        {
            name: "Уровень 1: Тренировка",
            enemies: 10,
            layout: [
                "####################",
                "#                  #",
                "#  ##      ##  ##  #",
                "#  ##      ##  ##  #",
                "#                  #",
                "#     ##    ##     #",
                "#     ##    ##     #",
                "#                  #",
                "#  ##          ##  #",
                "#  ##          ##  #",
                "#                  #",
                "#     ##    ##     #",
                "#     ##    ##     #",
                "#                  #",
                "#  ##  ##  ##  ##  #",
                "#  ##  ##  ##  ##  #",
                "#                  #",
                "#                  #",
                "#                  #",
                "####################"
            ],
            wallTypes: {
                '#': 'brick',
                '@': 'steel',
                '~': 'water',
                '%': 'forest'
            }
        },
        {
            name: "Уровень 2: Крепость",
            enemies: 15,
            layout: [
                "####################",
                "#@@@@@@@@@@@@@@@@@@#",
                "#@  ##      ##    @#",
                "#@  ##      ##    @#",
                "#@                @#",
                "#@     ~~~~~~     @#",
                "#@     ~~~~~~     @#",
                "#@                @#",
                "#@  ######  ######@#",
                "#@  ######  ######@#",
                "#@                @#",
                "#@     ~~~~~~     @#",
                "#@     ~~~~~~     @#",
                "#@                @#",
                "#@  ##      ##    @#",
                "#@  ##      ##    @#",
                "#@                @#",
                "#@@@@@@@@@@@@@@@@@@#",
                "#                  #",
                "####################"
            ],
            wallTypes: {
                '#': 'brick',
                '@': 'steel',
                '~': 'water',
                '%': 'forest'
            }
        },
        {
            name: "Уровень 3: Лабиринт",
            enemies: 20,
            layout: [
                "####################",
                "#  %%%%      %%%%  #",
                "#  %  %      %  %  #",
                "#  %  %      %  %  #",
                "#      ######      #",
                "#####  #    #  #####",
                "#      #    #      #",
                "#  ##  #    #  ##  #",
                "#  ##  ######  ##  #",
                "#                  #",
                "#  ######  ######  #",
                "#  #    #  #    #  #",
                "#  #    #  #    #  #",
                "#####  ######  #####",
                "#      #    #      #",
                "#  ##  #    #  ##  #",
                "#  ##  ######  ##  #",
                "#                  #",
                "#  %%%%      %%%%  #",
                "####################"
            ],
            wallTypes: {
                '#': 'brick',
                '@': 'steel',
                '~': 'water',
                '%': 'forest'
            }
        },
        {
            name: "Уровень 4: Водный мир",
            enemies: 18,
            layout: [
                "####################",
                "#~~~~~~~~~~~~~~~~~~#",
                "#~~##~~~~~~~~~~##~~#",
                "#~~##~~~~~~~~~~##~~#",
                "#~~~~~~~~~~~~~~~~~~#",
                "#~~##############~~#",
                "#~~#            #~~#",
                "#~~#  ~~~~~~    #~~#",
                "#~~#  ~~~~~~    #~~#",
                "#~~#            #~~#",
                "#~~#    ~~~~~~  #~~#",
                "#~~#    ~~~~~~  #~~#",
                "#~~#            #~~#",
                "#~~##############~~#",
                "#~~~~~~~~~~~~~~~~~~#",
                "#~~##~~~~~~~~~~##~~#",
                "#~~##~~~~~~~~~~##~~#",
                "#~~~~~~~~~~~~~~~~~~#",
                "#~~~~~~~~~~~~~~~~~~#",
                "####################"
            ],
            wallTypes: {
                '#': 'brick',
                '@': 'steel',
                '~': 'water',
                '%': 'forest'
            }
        },
        {
            name: "Уровень 5: Лесная засада",
            enemies: 22,
            layout: [
                "####################",
                "#%%%%%%%%%%%%%%%%%%#",
                "#%##%%%%%%%%%%##%%%#",
                "#%##%%%%%%%%%%##%%%#",
                "#%%%%%%%%%%%%%%%%%%#",
                "#%%%%%########%%%%%#",
                "#%%%%%#      #%%%%%#",
                "#%%%%%#  %%  #%%%%%#",
                "#%%%%%#  %%  #%%%%%#",
                "#%%%%%#      #%%%%%#",
                "#%%%%%########%%%%%#",
                "#%%%%%%%%%%%%%%%%%%#",
                "#%%%##%%%%%%%%##%%%#",
                "#%%%##%%%%%%%%##%%%#",
                "#%%%%%%%%%%%%%%%%%%#",
                "#%%%%##########%%%%#",
                "#%%%%#        #%%%%#",
                "#%%%%#  %%%%  #%%%%#",
                "#%%%%#  %%%%  #%%%%#",
                "####################"
            ],
            wallTypes: {
                '#': 'brick',
                '@': 'steel',
                '~': 'water',
                '%': 'forest'
            }
        },
        {
            name: "Уровень 6: Стальная крепость",
            enemies: 25,
            layout: [
                "@@@@@@@@@@@@@@@@@@@@",
                "@                  @",
                "@  @@@@      @@@@  @",
                "@  @@@@      @@@@  @",
                "@                  @",
                "@     @@@@@@@@     @",
                "@     @@@@@@@@     @",
                "@                  @",
                "@  @@          @@  @",
                "@  @@          @@  @",
                "@                  @",
                "@     @@@@@@@@     @",
                "@     @@@@@@@@     @",
                "@                  @",
                "@  @@@@  @@@@  @@@@ @",
                "@  @@@@  @@@@  @@@@ @",
                "@                  @",
                "@                  @",
                "@                  @",
                "@@@@@@@@@@@@@@@@@@@@"
            ],
            wallTypes: {
                '#': 'brick',
                '@': 'steel',
                '~': 'water',
                '%': 'forest'
            }
        },
        {
            name: "Уровень 7: Смешанный",
            enemies: 30,
            layout: [
                "####################",
                "#@@@@@@@@@@@@@@@@@@#",
                "#@~~~~~~~~~~~~~~~~~#",
                "#@~%%%%%%%%%%%%%%%~#",
                "#@~%@@@@@@@@@@@@%~#",
                "#@~%@          @%~#",
                "#@~%@  ~~~~~~  @%~#",
                "#@~%@  ~~~~~~  @%~#",
                "#@~%@          @%~#",
                "#@~%@@@@@@@@@@@@%~#",
                "#@~%%%%%%%%%%%%%%%~#",
                "#@~~~~~~~~~~~~~~~~~#",
                "#@@@@@@@@@@@@@@@@@@#",
                "#                  #",
                "#  ##  ##  ##  ##  #",
                "#  ##  ##  ##  ##  #",
                "#                  #",
                "#                  #",
                "#                  #",
                "####################"
            ],
            wallTypes: {
                '#': 'brick',
                '@': 'steel',
                '~': 'water',
                '%': 'forest'
            }
        },
        {
            name: "Уровень 8: Сложный лабиринт",
            enemies: 35,
            layout: [
                "@@@@@@@@@@@@@@@@@@@@",
                "@  %%~##~~##~~%%  @",
                "@  %  @  @@  @  %  @",
                "@  %  @  @@  @  %  @",
                "@  %%~##~~##~~%%  @",
                "@@@@@@      @@@@@@@@",
                "#      ####      #",
                "#  @@  #  #  @@  #",
                "#  @@  ####  @@  #",
                "#      ####      #",
                "#  ####    ####  #",
                "#  #  #    #  #  #",
                "#  #  #    #  #  #",
                "####    ##    ####",
                "#      #  #      #",
                "#  @@  #  #  @@  #",
                "#  @@  ####  @@  #",
                "#                #",
                "#  %%~##~~##~~%%  #",
                "@@@@@@@@@@@@@@@@@@@@"
            ],
            wallTypes: {
                '#': 'brick',
                '@': 'steel',
                '~': 'water',
                '%': 'forest'
            }
        },
        {
            name: "Уровень 9: Финал",
            enemies: 40,
            layout: [
                "@@@@@@@@@@@@@@@@@@@@",
                "@~~~~~~~~~~~~~~~~~~@",
                "@~@@@@@@@@@@@@@@@@~@",
                "@~@%%%%%%%%%%%%%%@~@",
                "@~@%@@@@@@@@@@@@%@~@",
                "@~@%@          @%@~@",
                "@~@%@  @@@@@@  @%@~@",
                "@~@%@  @@@@@@  @%@~@",
                "@~@%@          @%@~@",
                "@~@%@@@@@@@@@@@@%@~@",
                "@~@%%%%%%%%%%%%%%@~@",
                "@~@@@@@@@@@@@@@@@@~@",
                "@~~~~~~~~~~~~~~~~~~@",
                "@@@@@@@@@@@@@@@@@@@@",
                "#                  #",
                "#  @@@@  @@@@  @@@@#",
                "#  @@@@  @@@@  @@@@#",
                "#                  #",
                "#                  #",
                "@@@@@@@@@@@@@@@@@@@@"
            ],
            wallTypes: {
                '#': 'brick',
                '@': 'steel',
                '~': 'water',
                '%': 'forest'
            }
        },
        {
            name: "Уровень 10: Босс",
            enemies: 50,
            layout: [
                "@@@@@@@@@@@@@@@@@@@@",
                "@@@@@@@@@@@@@@@@@@@@",
                "@@################@@",
                "@@#              #@@",
                "@@#  @@@@@@@@@@  #@@",
                "@@#  @        @  #@@",
                "@@#  @  ####  @  #@@",
                "@@#  @  #  #  @  #@@",
                "@@#  @  #  #  @  #@@",
                "@@#  @  ####  @  #@@",
                "@@#  @        @  #@@",
                "@@#  @@@@@@@@@@  #@@",
                "@@#              #@@",
                "@@################@@",
                "@@@@@@@@@@@@@@@@@@@@",
                "@@@@@@@@@@@@@@@@@@@@",
                "#                  #",
                "#                  #",
                "#                  #",
                "@@@@@@@@@@@@@@@@@@@@"
            ],
            wallTypes: {
                '#': 'brick',
                '@': 'steel',
                '~': 'water',
                '%': 'forest'
            }
        }
    ];
    
    // Состояние игры
    let gameState = {
        running: false,
        paused: false,
        level: 1,
        lives: 5, // Увеличено количество жизней
        score: 0,
        highScore: parseInt(localStorage.getItem('tanksHighScore')) || 12500,
        enemiesRemaining: 0,
        player: null,
        enemies: [],
        bullets: [],
        walls: [],
        powerups: [],
        lastShot: 0,
        shotDelay: 400,
        keys: {},
        levelCompleteTimer: 0,
        isLevelComplete: false,
        gameComplete: false
    };
    
    // Игровые объекты
    class Tank {
        constructor(x, y, color, isPlayer = false) {
            this.x = x;
            this.y = y;
            this.width = TILE_SIZE;
            this.height = TILE_SIZE;
            this.color = color;
            this.direction = isPlayer ? 0 : Math.floor(Math.random() * 4);
            this.speed = isPlayer ? PLAYER_SPEED : ENEMY_SPEED;
            this.isPlayer = isPlayer;
            this.nextDirection = this.direction;
            this.shootCooldown = 0;
            this.health = 1;
            this.shield = false;
            this.shieldTime = 0;
            this.moveDelay = 0;
            this.moveDelayMax = isPlayer ? 0 : 20;
            // Увеличиваем здоровье врагов на высоких уровнях
            if (!isPlayer && gameState.level > 3) {
                this.health = Math.min(1 + Math.floor(gameState.level / 3), 3);
            }
        }
        
        update() {
            // Обновление щита
            if (this.shield && this.shieldTime > 0) {
                this.shieldTime--;
                if (this.shieldTime === 0) {
                    this.shield = false;
                }
            }
            
            // Обновление перезарядки выстрела
            if (this.shootCooldown > 0) {
                this.shootCooldown--;
            }
            
            // Задержка движения для врагов
            if (!this.isPlayer) {
                if (this.moveDelay > 0) {
                    this.moveDelay--;
                    return;
                } else {
                    this.moveDelay = this.moveDelayMax;
                }
            }
            
            // Управление танком игрока
            if (this.isPlayer) {
                this.handlePlayerInput();
            } else {
                this.handleEnemyAI();
            }
            
            // Сохраняем старую позицию для возможного отката при столкновении
            const oldX = this.x;
            const oldY = this.y;
            
            // Движение
            switch (this.direction) {
                case 0: // Вверх
                    this.y -= this.speed;
                    break;
                case 1: // Вправо
                    this.x += this.speed;
                    break;
                case 2: // Вниз
                    this.y += this.speed;
                    break;
                case 3: // Влево
                    this.x -= this.speed;
                    break;
            }
            
            // Проверка границ
            if (this.x < 0) this.x = 0;
            if (this.y < 0) this.y = 0;
            if (this.x + this.width > canvas.width) this.x = canvas.width - this.width;
            if (this.y + this.height > canvas.height) this.y = canvas.height - this.height;
            
            // Проверка столкновений со стенами
            for (const wall of gameState.walls) {
                if (this.checkCollision(wall) && wall.type !== 'forest') {
                    // Возвращаем танк на старую позицию
                    this.x = oldX;
                    this.y = oldY;
                    
                    // Для врагов меняем направление при столкновении
                    if (!this.isPlayer) {
                        this.direction = Math.floor(Math.random() * 4);
                        this.nextDirection = this.direction;
                    }
                    break;
                }
            }
            
            // Обновляем направление после движения
            this.direction = this.nextDirection;
        }
        
        handlePlayerInput() {
            // Обработка ввода игрока
            if (gameState.keys['w'] || gameState.keys['ArrowUp']) {
                this.nextDirection = 0;
            } else if (gameState.keys['s'] || gameState.keys['ArrowDown']) {
                this.nextDirection = 2;
            } else if (gameState.keys['a'] || gameState.keys['ArrowLeft']) {
                this.nextDirection = 3;
            } else if (gameState.keys['d'] || gameState.keys['ArrowRight']) {
                this.nextDirection = 1;
            }
            
            // Стрельба
            if (gameState.keys[' '] && this.shootCooldown === 0) {
                this.shoot();
                this.shootCooldown = 30;
            }
        }
        
        handleEnemyAI() {
            // Увеличиваем агрессивность врагов с уровнем
            const shootProbability = 0.01 + (gameState.level * 0.005);
            const changeDirProbability = 0.01 + (gameState.level * 0.003);
            
            // Случайное изменение направления врага
            if (Math.random() < changeDirProbability) {
                this.nextDirection = Math.floor(Math.random() * 4);
            }
            
            // Случайная стрельба врага
            if (Math.random() < shootProbability && this.shootCooldown === 0) {
                this.shoot();
                this.shootCooldown = 60 - (gameState.level * 5);
                if (this.shootCooldown < 20) this.shootCooldown = 20;
            }
        }
        
        shoot() {
            let bulletX, bulletY;
            
            // Вычисляем позицию снаряда в зависимости от направления
            switch (this.direction) {
                case 0: // Вверх
                    bulletX = this.x + this.width / 2 - 2;
                    bulletY = this.y;
                    break;
                case 1: // Вправо
                    bulletX = this.x + this.width;
                    bulletY = this.y + this.height / 2 - 2;
                    break;
                case 2: // Вниз
                    bulletX = this.x + this.width / 2 - 2;
                    bulletY = this.y + this.height;
                    break;
                case 3: // Влево
                    bulletX = this.x;
                    bulletY = this.y + this.height / 2 - 2;
                    break;
            }
            
            // Создаем снаряд
            const bullet = new Bullet(bulletX, bulletY, this.direction, this.isPlayer);
            
            // Усиливаем снаряды игрока на высоких уровнях
            if (this.isPlayer && gameState.level > 5) {
                bullet.power = 2; // Пробивает 2 стены или 1 стальную
            }
            
            gameState.bullets.push(bullet);
            
            // Воспроизводим звук выстрела
            if (this.isPlayer) {
                shootSound.currentTime = 0;
                shootSound.play().catch(e => console.log("Audio error:", e));
            }
        }
        
        checkCollision(object) {
            return (
                this.x < object.x + object.width &&
                this.x + this.width > object.x &&
                this.y < object.y + object.height &&
                this.y + this.height > object.y
            );
        }
        
        draw() {
            // Рисуем танк
            ctx.fillStyle = this.color;
            
            // Рисуем основной корпус
            ctx.fillRect(this.x + 4, this.y + 4, this.width - 8, this.height - 8);
            
            // Для танков с повышенным здоровьем добавляем индикатор
            if (!this.isPlayer && this.health > 1) {
                ctx.fillStyle = '#ff0000';
                ctx.fillRect(this.x + this.width - 8, this.y + 2, 4, 4);
                if (this.health > 2) {
                    ctx.fillRect(this.x + this.width - 8, this.y + 8, 4, 4);
                }
            }
            
            // Рисуем пушку в зависимости от направления
            ctx.fillStyle = this.isPlayer ? '#ffffff' : '#ff9900';
            
            switch (this.direction) {
                case 0: // Вверх
                    ctx.fillRect(this.x + this.width/2 - 2, this.y, 4, this.height/2);
                    break;
                case 1: // Вправо
                    ctx.fillRect(this.x + this.width/2, this.y + this.height/2 - 2, this.width/2, 4);
                    break;
                case 2: // Вниз
                    ctx.fillRect(this.x + this.width/2 - 2, this.y + this.height/2, 4, this.height/2);
                    break;
                case 3: // Влево
                    ctx.fillRect(this.x, this.y + this.height/2 - 2, this.width/2, 4);
                    break;
            }
            
            // Рисуем щит, если он активен
            if (this.shield) {
                ctx.strokeStyle = '#00ccff';
                ctx.lineWidth = 3;
                ctx.beginPath();
                ctx.arc(
                    this.x + this.width/2,
                    this.y + this.height/2,
                    this.width/2 + 5,
                    0,
                    Math.PI * 2
                );
                ctx.stroke();
            }
            
            // Для игрока добавляем дополнительные детали
            if (this.isPlayer) {
                ctx.fillStyle = '#ffcc00';
                ctx.fillRect(this.x + this.width/2 - 1, this.y + this.height/2 - 1, 2, 2);
            }
        }
    }
    
    class Bullet {
        constructor(x, y, direction, isPlayer) {
            this.x = x;
            this.y = y;
            this.width = 4;
            this.height = 4;
            this.direction = direction;
            this.speed = BULLET_SPEED;
            this.isPlayer = isPlayer;
            this.color = isPlayer ? '#00ffcc' : '#ff6600';
            this.power = 1; // Количество стен, которые может пробить снаряд
        }
        
        update() {
            // Движение снаряда
            switch (this.direction) {
                case 0: // Вверх
                    this.y -= this.speed;
                    break;
                case 1: // Вправо
                    this.x += this.speed;
                    break;
                case 2: // Вниз
                    this.y += this.speed;
                    break;
                case 3: // Влево
                    this.x -= this.speed;
                    break;
            }
            
            // Проверка выхода за границы
            return !(
                this.x < 0 ||
                this.y < 0 ||
                this.x > canvas.width ||
                this.y > canvas.height
            );
        }
        
        draw() {
            ctx.fillStyle = this.color;
            ctx.fillRect(this.x, this.y, this.width, this.height);
            
            // Добавляем эффект свечения
            if (this.isPlayer) {
                ctx.shadowColor = this.color;
                ctx.shadowBlur = 10;
                ctx.fillRect(this.x, this.y, this.width, this.height);
                ctx.shadowBlur = 0;
            }
        }
        
        checkCollision(object) {
            return (
                this.x < object.x + object.width &&
                this.x + this.width > object.x &&
                this.y < object.y + object.height &&
                this.y + this.height > object.y
            );
        }
    }
    
    class Wall {
        constructor(x, y, type = 'brick') {
            this.x = x;
            this.y = y;
            this.width = TILE_SIZE;
            this.height = TILE_SIZE;
            this.type = type;
            this.health = type === 'steel' ? 3 : 1;
            this.originalHealth = this.health;
        }
        
        draw() {
            switch (this.type) {
                case 'brick':
                    ctx.fillStyle = '#cc6633';
                    ctx.fillRect(this.x, this.y, this.width, this.height);
                    
                    ctx.fillStyle = '#994422';
                    for (let i = 0; i < 4; i++) {
                        for (let j = 0; j < 4; j++) {
                            if ((i + j) % 2 === 0) {
                                ctx.fillRect(
                                    this.x + i * 8,
                                    this.y + j * 8,
                                    8,
                                    8
                                );
                            }
                        }
                    }
                    
                    // Показываем повреждения
                    if (this.health < this.originalHealth) {
                        ctx.fillStyle = 'rgba(255, 0, 0, 0.3)';
                        ctx.fillRect(this.x, this.y, this.width, this.height);
                    }
                    break;
                    
                case 'steel':
                    ctx.fillStyle = '#666666';
                    ctx.fillRect(this.x, this.y, this.width, this.height);
                    
                    ctx.fillStyle = '#999999';
                    ctx.fillRect(this.x + 2, this.y + 2, this.width - 4, this.height - 4);
                    ctx.fillStyle = '#333333';
                    ctx.fillRect(this.x + 6, this.y + 6, this.width - 12, this.height - 12);
                    
                    // Показываем повреждения
                    if (this.health < this.originalHealth) {
                        ctx.fillStyle = 'rgba(255, 100, 100, 0.5)';
                        ctx.fillRect(this.x + 6, this.y + 6, this.width - 12, this.height - 12);
                    }
                    break;
                    
                case 'water':
                    ctx.fillStyle = '#0066cc';
                    ctx.fillRect(this.x, this.y, this.width, this.height);
                    
                    const waveTime = Date.now() / 200;
                    ctx.fillStyle = '#0088ff';
                    for (let i = 0; i < 4; i++) {
                        const waveOffset = Math.sin(waveTime + i) * 2;
                        ctx.fillRect(
                            this.x + i * 8,
                            this.y + waveOffset,
                            8,
                            this.height - waveOffset * 2
                        );
                    }
                    break;
                    
                case 'forest':
                    ctx.fillStyle = '#006600';
                    ctx.fillRect(this.x, this.y, this.width, this.height);
                    
                    ctx.fillStyle = '#003300';
                    for (let i = 0; i < 3; i++) {
                        for (let j = 0; j < 3; j++) {
                            if ((i + j) % 2 === 0) {
                                ctx.fillRect(
                                    this.x + i * 10 + 2,
                                    this.y + j * 10 + 2,
                                    6,
                                    6
                                );
                            }
                        }
                    }
                    break;
            }
        }
        
        hit(bulletPower = 1) {
            this.health -= bulletPower;
            return this.health <= 0;
        }
    }
    
    class Powerup {
        constructor(x, y, type) {
            this.x = x;
            this.y = y;
            this.width = TILE_SIZE;
            this.height = TILE_SIZE;
            this.type = type;
            this.color = this.getColor();
            this.symbol = this.getSymbol();
            this.blinkTimer = 0;
        }
        
        getColor() {
            switch (this.type) {
                case 'shield': return '#00ccff';
                case 'speed': return '#ffcc00';
                case 'power': return '#ff6600';
                case 'bomb': return '#ff3333';
                case 'life': return '#ff00ff';
                default: return '#ffffff';
            }
        }
        
        getSymbol() {
            switch (this.type) {
                case 'shield': return 'Ш';
                case 'speed': return '⚡';
                case 'power': return '★';
                case 'bomb': return '💣';
                case 'life': return '❤';
                default: return '?';
            }
        }
        
        update() {
            this.blinkTimer++;
        }
        
        draw() {
            // Мигание
            const blink = Math.sin(this.blinkTimer * 0.1) > 0;
            if (!blink) return;
            
            // Рисуем фон
            ctx.fillStyle = this.color;
            ctx.fillRect(this.x, this.y, this.width, this.height);
            
            // Рисуем символ
            ctx.fillStyle = '#000000';
            ctx.font = '20px "Press Start 2P"';
            ctx.textAlign = 'center';
            ctx.textBaseline = 'middle';
            ctx.fillText(this.symbol, this.x + this.width/2, this.y + this.height/2);
            
            // Обводка
            ctx.strokeStyle = '#ffffff';
            ctx.lineWidth = 2;
            ctx.strokeRect(this.x + 2, this.y + 2, this.width - 4, this.height - 4);
        }
        
        apply(player) {
            switch (this.type) {
                case 'shield':
                    player.shield = true;
                    player.shieldTime = 500;
                    break;
                case 'speed':
                    player.speed = Math.min(player.speed + 0.5, 3);
                    break;
                case 'power':
                    // Уже обрабатывается в классе Bullet
                    break;
                case 'bomb':
                    // Уничтожаем всех врагов на экране
                    gameState.enemies = [];
                    gameState.enemiesRemaining = Math.max(0, gameState.enemiesRemaining - 5);
                    enemiesElement.textContent = gameState.enemiesRemaining;
                    break;
                case 'life':
                    gameState.lives++;
                    livesElement.textContent = gameState.lives;
                    break;
            }
            
            powerupSound.currentTime = 0;
            powerupSound.play().catch(e => console.log("Audio error:", e));
            
            return true;
        }
    }
    
    // Инициализация уровня
    function initLevel() {
        // Сбрасываем игровые объекты
        gameState.enemies = [];
        gameState.bullets = [];
        gameState.walls = [];
        gameState.powerups = [];
        gameState.isLevelComplete = false;
        gameState.levelCompleteTimer = 0;
        
        // Получаем текущий уровень
        const levelIndex = Math.min(gameState.level - 1, LEVELS.length - 1);
        const currentLevel = LEVELS[levelIndex];
        
        // Устанавливаем количество врагов
        gameState.enemiesRemaining = currentLevel.enemies;
        
        // Создаем игрока
        gameState.player = new Tank(
            canvas.width / 2 - TILE_SIZE / 2,
            canvas.height - TILE_SIZE * 3,
            '#33cc33',
            true
        );
        
        // Сбрасываем скорость игрока
        gameState.player.speed = PLAYER_SPEED;
        
        // Создаем стены из уровня
        createWallsFromLevel(currentLevel);
        
        // Создаем базу игрока
        createBase();
        
        // Создаем начальных врагов
        const initialEnemyCount = Math.min(5 + Math.floor(gameState.level / 2), 8);
        for (let i = 0; i < initialEnemyCount; i++) {
            spawnEnemy();
        }
        
        // Создаем бонусы
        generatePowerups();
        
        // Обновляем отображение
        updateUI();
        
        // Обновляем название уровня в сообщении
        messageTitle.textContent = currentLevel.name;
    }
    
    function createWallsFromLevel(level) {
        const layout = level.layout;
        const wallTypes = level.wallTypes;
        
        for (let y = 0; y < layout.length; y++) {
            const row = layout[y];
            for (let x = 0; x < row.length; x++) {
                const char = row[x];
                if (char !== ' ') {
                    const wallType = wallTypes[char] || 'brick';
                    gameState.walls.push(new Wall(x * TILE_SIZE, y * TILE_SIZE, wallType));
                }
            }
        }
    }
    
    function createBase() {
        // База игрока (защищаемая область) - всегда стальная
        const baseX = Math.floor(GRID_WIDTH / 2) * TILE_SIZE;
        const baseY = (GRID_HEIGHT - 2) * TILE_SIZE;
        
        for (let dx = -1; dx <= 1; dx++) {
            for (let dy = -1; dy <= 1; dy++) {
                if (dx === 0 && dy === 0) continue;
                gameState.walls.push(new Wall(baseX + dx * TILE_SIZE, baseY + dy * TILE_SIZE, 'steel'));
            }
        }
        
        // Флаг базы
        ctx.fillStyle = '#ffff00';
        ctx.fillRect(baseX + TILE_SIZE/2 - 4, baseY + TILE_SIZE/2 - 8, 8, 16);
        ctx.fillStyle = '#ff0000';
        ctx.fillRect(baseX + TILE_SIZE/2 - 4, baseY + TILE_SIZE/2 - 8, 8, 8);
    }
    
    function spawnEnemy() {
        if (gameState.enemiesRemaining <= 0) return;
        
        // Пытаемся найти свободную позицию в верхней части карты
        let x, y, attempts = 0;
        let validPosition = false;
        
        while (!validPosition && attempts < 100) {
            x = Math.floor(Math.random() * (GRID_WIDTH - 4)) * TILE_SIZE + TILE_SIZE * 2;
            y = Math.floor(Math.random() * 6) * TILE_SIZE + TILE_SIZE;
            
            // Проверяем, нет ли здесь стены (кроме леса)
            validPosition = true;
            for (const wall of gameState.walls) {
                if (wall.type !== 'forest' &&
                    x < wall.x + wall.width &&
                    x + TILE_SIZE > wall.x &&
                    y < wall.y + wall.height &&
                    y + TILE_SIZE > wall.y) {
                    validPosition = false;
                    break;
                }
            }
            
            attempts++;
        }
        
        if (validPosition) {
            const colors = ['#ff3333', '#ff6600', '#ff9900', '#cc3300'];
            const color = colors[Math.floor(Math.random() * colors.length)];
            
            const enemy = new Tank(x, y, color, false);
            
            // Увеличиваем скорость врагов на высоких уровнях
            if (gameState.level > 5) {
                enemy.speed = ENEMY_SPEED + 0.5;
            }
            
            gameState.enemies.push(enemy);
        }
    }
    
    function generatePowerups() {
        // Количество бонусов зависит от уровня
        const powerupCount = 2 + Math.floor(gameState.level / 3);
        
        for (let i = 0; i < powerupCount; i++) {
            let x, y, attempts = 0;
            let validPosition = false;
            
            while (!validPosition && attempts < 100) {
                x = Math.floor(Math.random() * (GRID_WIDTH - 4)) * TILE_SIZE + TILE_SIZE * 2;
                y = Math.floor(Math.random() * (GRID_HEIGHT - 6)) * TILE_SIZE + TILE_SIZE * 3;
                
                // Проверяем, нет ли здесь стены (кроме леса) или другого бонуса
                validPosition = true;
                
                // Проверяем стены
                for (const wall of gameState.walls) {
                    if (wall.type !== 'forest' &&
                        x < wall.x + wall.width &&
                        x + TILE_SIZE > wall.x &&
                        y < wall.y + wall.height &&
                        y + TILE_SIZE > wall.y) {
                        validPosition = false;
                        break;
                    }
                }
                
                // Проверяем другие бонусы
                if (validPosition) {
                    for (const powerup of gameState.powerups) {
                        if (x < powerup.x + powerup.width &&
                            x + TILE_SIZE > powerup.x &&
                            y < powerup.y + powerup.height &&
                            y + TILE_SIZE > powerup.y) {
                            validPosition = false;
                            break;
                        }
                    }
                }
                
                attempts++;
            }
            
            if (validPosition) {
                const types = ['shield', 'speed', 'power', 'bomb', 'life'];
                const weights = [3, 3, 2, 2, 1]; // Веса для разных бонусов
                let typeIndex = 0;
                let random = Math.random() * 11; // Сумма весов
                
                for (let j = 0; j < weights.length; j++) {
                    random -= weights[j];
                    if (random <= 0) {
                        typeIndex = j;
                        break;
                    }
                }
                
                const type = types[typeIndex];
                gameState.powerups.push(new Powerup(x, y, type));
            }
        }
    }
    
    // Обновление UI
    function updateUI() {
        levelElement.textContent = gameState.level;
        livesElement.textContent = gameState.lives;
        scoreElement.textContent = gameState.score;
        enemiesElement.textContent = gameState.enemiesRemaining;
        highScoreElement.textContent = gameState.highScore;
    }
    
    // Основной игровой цикл
    function gameLoop() {
        if (!gameState.running || gameState.paused) return;
        
        // Очищаем канвас
        ctx.fillStyle = '#0a0a14';
        ctx.fillRect(0, 0, canvas.width, canvas.height);
        
        // Обновляем и рисуем объекты
        updateGameObjects();
        drawGameObjects();
        
        // Проверяем условия завершения уровня или игры
        checkGameConditions();
        
        // Запрашиваем следующий кадр
        requestAnimationFrame(gameLoop);
    }
    
    function updateGameObjects() {
        // Если уровень завершен, обрабатываем таймер
        if (gameState.isLevelComplete) {
            gameState.levelCompleteTimer--;
            
            // Автоматический переход на следующий уровень через 3 секунды
            if (gameState.levelCompleteTimer <= 0) {
                nextLevel();
            }
        }
        
        // Обновляем игрока
        if (gameState.player) {
            gameState.player.update();
        }
        
        // Обновляем бонусы
        for (const powerup of gameState.powerups) {
            powerup.update();
        }
        
        // Обновляем врагов
        for (let i = gameState.enemies.length - 1; i >= 0; i--) {
            const enemy = gameState.enemies[i];
            enemy.update();
            
            // Проверяем столкновение врага с игроком
            if (gameState.player && enemy.checkCollision(gameState.player)) {
                if (!gameState.player.shield) {
                    gameState.lives--;
                    livesElement.textContent = gameState.lives;
                    
                    // Сброс позиции игрока
                    gameState.player.x = canvas.width / 2 - TILE_SIZE / 2;
                    gameState.player.y = canvas.height - TILE_SIZE * 3;
                    
                    explosionSound.currentTime = 0;
                    explosionSound.play().catch(e => console.log("Audio error:", e));
                    
                    if (gameState.lives <= 0) {
                        gameOver();
                        return;
                    }
                }
            }
        }
        
        // Обновляем снаряды
        for (let i = gameState.bullets.length - 1; i >= 0; i--) {
            const bullet = gameState.bullets[i];
            const isActive = bullet.update();
            
            // Удаляем снаряд, если он вышел за границы
            if (!isActive) {
                gameState.bullets.splice(i, 1);
                continue;
            }
            
            // Проверяем столкновение снаряда со стенами
            for (let j = gameState.walls.length - 1; j >= 0; j--) {
                const wall = gameState.walls[j];
                
                if (bullet.checkCollision(wall) && wall.type !== 'water' && wall.type !== 'forest') {
                    if (bullet.isPlayer || wall.type !== 'steel') {
                        if (wall.hit(bullet.power)) {
                            gameState.walls.splice(j, 1);
                        }
                        
                        // Уменьшаем силу снаряда
                        bullet.power--;
                        
                        if (bullet.power <= 0) {
                            gameState.bullets.splice(i, 1);
                            
                            if (wall.type === 'steel') {
                                explosionSound.currentTime = 0;
                                explosionSound.play().catch(e => console.log("Audio error:", e));
                            }
                        }
                        break;
                    }
                }
            }
            
            // Проверяем столкновение снаряда с танками
            if (bullet.isPlayer) {
                // Снаряд игрока попадает во врагов
                for (let j = gameState.enemies.length - 1; j >= 0; j--) {
                    const enemy = gameState.enemies[j];
                    
                    if (bullet.checkCollision(enemy)) {
                        // Уменьшаем здоровье врага
                        enemy.health--;
                        
                        if (enemy.health <= 0) {
                            // Уничтожаем врага
                            gameState.enemies.splice(j, 1);
                            gameState.enemiesRemaining--;
                            gameState.score += 100 * gameState.level;
                            
                            // Обновляем UI
                            scoreElement.textContent = gameState.score;
                            enemiesElement.textContent = gameState.enemiesRemaining;
                            
                            explosionSound.currentTime = 0;
                            explosionSound.play().catch(e => console.log("Audio error:", e));
                            
                            // Случайно создаем бонус
                            if (Math.random() < 0.2) {
                                const types = ['shield', 'speed', 'power', 'bomb', 'life'];
                                const type = types[Math.floor(Math.random() * types.length)];
                                gameState.powerups.push(new Powerup(enemy.x, enemy.y, type));
                            }
                            
                            // Спавним нового врага, если еще остались
                            if (gameState.enemiesRemaining > 0 && gameState.enemies.length < 8) {
                                setTimeout(spawnEnemy, 1000);
                            }
                        }
                        
                        // Удаляем снаряд
                        gameState.bullets.splice(i, 1);
                        break;
                    }
                }
            } else {
                // Снаряд врага попадает в игрока
                if (gameState.player && bullet.checkCollision(gameState.player)) {
                    if (!gameState.player.shield) {
                        gameState.lives--;
                        livesElement.textContent = gameState.lives;
                        
                        // Сброс позиции игрока
                        gameState.player.x = canvas.width / 2 - TILE_SIZE / 2;
                        gameState.player.y = canvas.height - TILE_SIZE * 3;
                        
                        explosionSound.currentTime = 0;
                        explosionSound.play().catch(e => console.log("Audio error:", e));
                        
                        if (gameState.lives <= 0) {
                            gameOver();
                            return;
                        }
                    }
                    
                    // Удаляем снаряд
                    gameState.bullets.splice(i, 1);
                }
            }
        }
        
        // Проверяем сбор бонусов
        for (let i = gameState.powerups.length - 1; i >= 0; i--) {
            const powerup = gameState.powerups[i];
            
            if (gameState.player && gameState.player.checkCollision(powerup)) {
                powerup.apply(gameState.player);
                gameState.powerups.splice(i, 1);
                gameState.score += 50;
                scoreElement.textContent = gameState.score;
            }
        }
    }
    
    function drawGameObjects() {
        // Рисуем стены
        for (const wall of gameState.walls) {
            wall.draw();
        }
        
        // Рисуем бонусы
        for (const powerup of gameState.powerups) {
            powerup.draw();
        }
        
        // Рисуем врагов
        for (const enemy of gameState.enemies) {
            enemy.draw();
        }
        
        // Рисуем игрока
        if (gameState.player) {
            gameState.player.draw();
        }
        
        // Рисуем снаряды
        for (const bullet of gameState.bullets) {
            bullet.draw();
        }
        
        // Если уровень завершен, показываем сообщение на экране
        if (gameState.isLevelComplete) {
            ctx.fillStyle = 'rgba(0, 0, 0, 0.7)';
            ctx.fillRect(0, 0, canvas.width, canvas.height);
            
            ctx.fillStyle = '#ffcc00';
            ctx.font = '32px "Press Start 2P"';
            ctx.textAlign = 'center';
            ctx.textBaseline = 'middle';
            
            const levelIndex = Math.min(gameState.level - 1, LEVELS.length - 1);
            const levelName = LEVELS[levelIndex].name;
            
            ctx.fillText('ПОБЕДА!', canvas.width / 2, canvas.height / 2 - 60);
            ctx.fillStyle = '#ffffff';
            ctx.font = '16px "Press Start 2P"';
            ctx.fillText(`${levelName} пройден!`, canvas.width / 2, canvas.height / 2 - 20);
            
            // Если это последний уровень
            if (gameState.level >= LEVELS.length) {
                ctx.fillText('ПОЗДРАВЛЯЕМ!', canvas.width / 2, canvas.height / 2 + 20);
                ctx.fillText('Вы прошли все уровни!', canvas.width / 2, canvas.height / 2 + 50);
            } else {
                ctx.fillText(`Следующий уровень через: ${Math.ceil(gameState.levelCompleteTimer / 60)}`, canvas.width / 2, canvas.height / 2 + 20);
            }
        }
    }
    
    function checkGameConditions() {
        // Проверяем завершение уровня (все враги уничтожены)
        if (gameState.enemies.length === 0 && gameState.enemiesRemaining <= 0 && !gameState.isLevelComplete && gameState.running) {
            levelComplete();
        }
        
        // Проверяем, достигнут ли новый рекорд
        if (gameState.score > gameState.highScore) {
            gameState.highScore = gameState.score;
            localStorage.setItem('tanksHighScore', gameState.highScore);
            highScoreElement.textContent = gameState.highScore;
        }
    }
    
    function levelComplete() {
        gameState.isLevelComplete = true;
        gameState.levelCompleteTimer = 180; // 3 секунды
        
        // Показываем сообщение о победе
        const levelIndex = Math.min(gameState.level - 1, LEVELS.length - 1);
        const levelName = LEVELS[levelIndex].name;
        
        messageTitle.textContent = "ПОБЕДА!";
        messageText.textContent = `${levelName} пройден!`;
        
        // Если это последний уровень
        if (gameState.level >= LEVELS.length) {
            messageText.textContent += "\nВы прошли все уровни!";
            startButton.innerHTML = '<i class="fas fa-trophy"></i> ЗАВЕРШИТЬ ИГРУ';
            gameState.gameComplete = true;
        } else {
            startButton.innerHTML = '<i class="fas fa-forward"></i> СЛЕДУЮЩИЙ УРОВЕНЬ';
        }
        
        gameMessage.style.display = 'flex';
        updateUI();
    }
    
    function nextLevel() {
        if (gameState.level < LEVELS.length) {
            gameState.level++;
            gameState.isLevelComplete = false;
            gameState.levelCompleteTimer = 0;
            
            // Обновляем отображение уровня
            updateUI();
            
            // Инициализируем следующий уровень
            initLevel();
            
            // Скрываем сообщение
            gameMessage.style.display = 'none';
            
            // Если игра завершена, показываем финальное сообщение
            if (gameState.level > LEVELS.length) {
                gameComplete();
            }
        } else {
            gameComplete();
        }
    }
    
    function gameComplete() {
        gameState.running = false;
        gameState.gameComplete = true;
        
        messageTitle.textContent = "ПОЗДРАВЛЯЕМ!";
        messageText.innerHTML = `Вы прошли все ${LEVELS.length} уровней!<br>Финальный счет: ${gameState.score}<br>Рекорд: ${gameState.highScore}`;
        startButton.innerHTML = '<i class="fas fa-redo"></i> НАЧАТЬ СНАЧАЛА';
        
        gameMessage.style.display = 'flex';
    }
    
    function gameOver() {
        gameState.running = false;
        
        messageTitle.textContent = "ИГРА ОКОНЧЕНА";
        messageText.textContent = `Ваш счет: ${gameState.score}. Рекорд: ${gameState.highScore}`;
        startButton.innerHTML = '<i class="fas fa-redo"></i> ИГРАТЬ СНОВА';
        
        gameMessage.style.display = 'flex';
    }
    
    function startGame() {
        if (!gameState.running) {
            // Если игра была завершена или Game Over, сбрасываем состояние
            if (gameState.lives <= 0 || gameState.gameComplete || gameState.isLevelComplete) {
                if (gameState.lives <= 0 || gameState.gameComplete) {
                    gameState.level = 1;
                    gameState.lives = 5;
                    gameState.score = 0;
                    gameState.gameComplete = false;
                }
                
                const levelIndex = Math.min(gameState.level - 1, LEVELS.length - 1);
                gameState.enemiesRemaining = LEVELS[levelIndex].enemies;
                gameState.isLevelComplete = false;
                gameState.levelCompleteTimer = 0;
            }
            
            gameState.running = true;
            gameState.paused = false;
            gameMessage.style.display = 'none';
            
            // Если это начало новой игры
            if (gameState.player === null || gameState.lives <= 0 || gameState.gameComplete) {
                initLevel();
            }
            
            gameLoop();
        } else if (gameState.isLevelComplete) {
            // Если уровень завершен и игрок нажал кнопку
            if (gameState.level >= LEVELS.length) {
                gameComplete();
            } else {
                nextLevel();
                gameLoop();
            }
        }
    }
    
    function pauseGame() {
        if (gameState.running) {
            gameState.paused = !gameState.paused;
            
            if (gameState.paused) {
                messageTitle.textContent = "ПАУЗА";
                messageText.textContent = "Игра приостановлена";
                startButton.innerHTML = '<i class="fas fa-play"></i> ПРОДОЛЖИТЬ';
                gameMessage.style.display = 'flex';
            } else {
                gameMessage.style.display = 'none';
                gameLoop();
            }
        }
    }
    
    function restartGame() {
        gameState.level = 1;
        gameState.lives = 5;
        gameState.score = 0;
        gameState.enemiesRemaining = LEVELS[0].enemies;
        gameState.running = false;
        gameState.paused = false;
        gameState.isLevelComplete = false;
        gameState.levelCompleteTimer = 0;
        gameState.gameComplete = false;
        
        updateUI();
        startGame();
    }
    
    // Обработчики событий
    startButton.addEventListener('click', startGame);
    
    document.addEventListener('keydown', (e) => {
        const key = e.key.toLowerCase();
        gameState.keys[key] = true;
        
        // Пауза
        if (key === 'p') {
            pauseGame();
        }
        
        // Рестарт
        if (key === 'r') {
            restartGame();
        }
        
        // Предотвращаем прокрутку страницы при нажатии пробела
        if (key === ' ') {
            e.preventDefault();
        }
    });
    
    document.addEventListener('keyup', (e) => {
        const key = e.key.toLowerCase();
        gameState.keys[key] = false;
    });
    
    // Инициализация при загрузке
    updateUI();
    
    // Рисуем начальный экран
    ctx.fillStyle = '#0a0a14';
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    
    // Рисуем пример танка на начальном экране
    const exampleTank = new Tank(canvas.width/2 - 16, canvas.height/2 - 50, '#33cc33', true);
    exampleTank.draw();
    
    // Рисуем пример врага
    const exampleEnemy = new Tank(canvas.width/2 - 16, canvas.height/2 + 30, '#ff3333', false);
    exampleEnemy.direction = 2;
    exampleEnemy.draw();
    
    // Добавляем текст на канвас
    ctx.fillStyle = '#ffffff';
    ctx.font = '16px "Press Start 2P"';
    ctx.textAlign = 'center';
    ctx.fillText('ТАНЧИКИ - 10 УРОВНЕЙ!', canvas.width/2, canvas.height/2 - 100);
    ctx.fillText('НАЖМИТЕ "НАЧАТЬ ИГРУ"', canvas.width/2, canvas.height/2 - 70);
});
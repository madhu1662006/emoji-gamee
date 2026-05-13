class EmojiGame {
    constructor() {
        this.emojis = [
            '😀', '😍', '🤔', '😂', '🎉', '🚀', '💡', '🎨',
            '🌟', '🎭', '🎸', '🏀', '🍕', '🎮', '📚', '✈️'
        ];
        this.gameBoard = document.getElementById('gameBoard');
        this.cards = [];
        this.flipped = [];
        this.matched = [];
        this.moves = 0;
        this.matchCount = 0;
        this.totalMatches = 0;
        this.timerInterval = null;
        this.seconds = 0;
        this.isProcessing = false;
        this.difficulty = null;
        this.hintUsed = false;

        this.setupEventListeners();
    }

    setupEventListeners() {
        document.querySelectorAll('.difficulty-btn').forEach(btn => {
            btn.addEventListener('click', (e) => this.startGame(e.target.dataset.difficulty));
        });
        document.getElementById('resetBtn').addEventListener('click', () => this.resetGame());
        document.getElementById('hintBtn').addEventListener('click', () => this.showHint());
        document.getElementById('playAgainBtn').addEventListener('click', () => this.resetGame());
    }

    startGame(difficulty) {
        this.difficulty = difficulty;
        document.getElementById('difficultySelector').style.display = 'none';
        document.getElementById('hintBtn').disabled = false;

        // Set grid size based on difficulty
        if (difficulty === 'easy') {
            this.totalMatches = 8;
            this.gridSize = 4;
        } else if (difficulty === 'medium') {
            this.totalMatches = 12;
            this.gridSize = 4;
        } else if (difficulty === 'hard') {
            this.totalMatches = 18;
            this.gridSize = 6;
        }

        this.createCards();
        this.startTimer();
        document.querySelector('.difficulty-btn[data-difficulty="' + difficulty + '"]').classList.add('active');
    }

    createCards() {
        this.gameBoard.className = 'game-board ' + this.difficulty;
        this.gameBoard.innerHTML = '';
        this.cards = [];
        this.matched = [];

        // Create pairs of emojis
        const selectedEmojis = this.emojis.slice(0, this.totalMatches);
        const gamePairs = [...selectedEmojis, ...selectedEmojis];
        
        // Shuffle
        for (let i = gamePairs.length - 1; i > 0; i--) {
            const j = Math.floor(Math.random() * (i + 1));
            [gamePairs[i], gamePairs[j]] = [gamePairs[j], gamePairs[i]];
        }

        gamePairs.forEach((emoji, index) => {
            const card = document.createElement('button');
            card.className = 'card';
            card.dataset.index = index;
            card.dataset.emoji = emoji;
            card.textContent = '?';
            card.addEventListener('click', () => this.flipCard(card));
            this.gameBoard.appendChild(card);
            this.cards.push(card);
        });

        this.updateStats();
    }

    flipCard(card) {
        if (this.isProcessing || card.classList.contains('flipped') || card.classList.contains('matched')) {
            return;
        }

        card.classList.add('flipped');
        card.textContent = card.dataset.emoji;
        this.flipped.push(card);

        if (this.flipped.length === 2) {
            this.isProcessing = true;
            this.moves++;
            this.updateStats();
            this.checkMatch();
        }
    }

    checkMatch() {
        const [card1, card2] = this.flipped;

        if (card1.dataset.emoji === card2.dataset.emoji) {
            this.matchFound(card1, card2);
        } else {
            this.matchNotFound(card1, card2);
        }
    }

    matchFound(card1, card2) {
        card1.classList.add('matched');
        card2.classList.add('matched');
        this.matched.push(card1, card2);
        this.matchCount++;
        this.updateStats();

        this.flipped = [];
        this.isProcessing = false;

        if (this.matched.length === this.cards.length) {
            this.gameWon();
        }
    }

    matchNotFound(card1, card2) {
        setTimeout(() => {
            card1.classList.add('shake');
            card2.classList.add('shake');

            setTimeout(() => {
                card1.classList.remove('flipped', 'shake');
                card2.classList.remove('flipped', 'shake');
                card1.textContent = '?';
                card2.textContent = '?';
                this.flipped = [];
                this.isProcessing = false;
            }, 500);
        }, 500);
    }

    updateStats() {
        document.getElementById('moves').textContent = this.moves;
        document.getElementById('matches').textContent = `${this.matchCount}/${this.totalMatches}`;
    }

    startTimer() {
        this.seconds = 0;
        this.timerInterval = setInterval(() => {
            this.seconds++;
            document.getElementById('timer').textContent = this.seconds + 's';
        }, 1000);
    }

    stopTimer() {
        clearInterval(this.timerInterval);
    }

    gameWon() {
        this.stopTimer();
        document.getElementById('finalMoves').textContent = this.moves;
        document.getElementById('finalTime').textContent = this.seconds + 's';
        document.getElementById('winModal').classList.remove('hidden');
    }

    resetGame() {
        this.stopTimer();
        this.flipped = [];
        this.matched = [];
        this.cards = [];
        this.moves = 0;
        this.matchCount = 0;
        this.totalMatches = 0;
        this.seconds = 0;
        this.isProcessing = false;
        this.difficulty = null;
        this.hintUsed = false;

        document.getElementById('winModal').classList.add('hidden');
        document.getElementById('difficultySelector').style.display = 'block';
        document.querySelectorAll('.difficulty-btn').forEach(btn => btn.classList.remove('active'));
        document.getElementById('hintBtn').disabled = true;
        document.getElementById('timer').textContent = '0s';
        this.gameBoard.innerHTML = '';
    }

    showHint() {
        if (this.hintUsed) {
            alert('Hint already used!');
            return;
        }

        if (this.flipped.length > 0) {
            alert('Flip back cards first!');
            return;
        }

        // Find a matched pair and reveal both cards
        const unmatched = this.cards.filter(card => !card.classList.contains('matched'));
        if (unmatched.length < 2) return;

        const randomIndex = Math.floor(Math.random() * (unmatched.length - 1));
        const card1 = unmatched[randomIndex];
        const card2 = unmatched.find(c => c.dataset.emoji === card1.dataset.emoji && c !== card1);

        if (!card2) return;

        card1.classList.add('flipped');
        card1.textContent = card1.dataset.emoji;
        card2.classList.add('flipped');
        card2.textContent = card2.dataset.emoji;

        this.hintUsed = true;
        document.getElementById('hintBtn').disabled = true;

        setTimeout(() => {
            card1.classList.remove('flipped');
            card1.textContent = '?';
            card2.classList.remove('flipped');
            card2.textContent = '?';
        }, 2000);
    }
}

// Initialize game when DOM is loaded
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', () => {
        new EmojiGame();
    });
} else {
    new EmojiGame();
}
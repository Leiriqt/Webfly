// Game functions

function startGame(gameType) {
    state.currentGameType = gameType;
    state.gameScore = 0;
    state.currentGameQuestion = 0;
    
    document.getElementById('gamesPage').classList.add('hidden');
    document.getElementById('gamePlayPage').classList.remove('hidden');
    document.getElementById('gameScore').textContent = '0';
    
    switch(gameType) {
        case 'math': startMathChallenge(); break;
        case 'vocabulary': startVocabularyGame(); break;
        case 'memory': startMemoryGame(); break;
        case 'scramble': startWordScramble(); break;
        case 'typing': startTypingGame(); break;
        case 'trivia': startTriviaGame(); break;
    }
}

// Math Challenge Game
function startMathChallenge() {
    const num1 = Math.floor(Math.random() * 20) + 1;
    const num2 = Math.floor(Math.random() * 20) + 1;
    const operations = ['+', '-', '×'];
    const operation = operations[Math.floor(Math.random() * operations.length)];
    
    let correctAnswer;
    switch(operation) {
        case '+': correctAnswer = num1 + num2; break;
        case '-': correctAnswer = num1 - num2; break;
        case '×': correctAnswer = num1 * num2; break;
    }
    
    const wrongAnswers = [
        correctAnswer + Math.floor(Math.random() * 5) + 1,
        correctAnswer - Math.floor(Math.random() * 5) - 1,
        correctAnswer + Math.floor(Math.random() * 10) - 5
    ];
    
    const allAnswers = [correctAnswer, ...wrongAnswers].sort(() => Math.random() - 0.5);
    
    document.getElementById('gameContent').innerHTML = `
        <div class="game-question">
            <h2>${num1} ${operation} ${num2} = ?</h2>
        </div>
        <div class="game-options">
            ${allAnswers.map(ans => `
                <button class="game-option" onclick="checkMathAnswer(${ans}, ${correctAnswer})">${ans}</button>
            `).join('')}
        </div>
        <div style="margin-top: 20px;">
            <p>Question ${state.currentGameQuestion + 1} / 10</p>
        </div>
    `;
}

function checkMathAnswer(selected, correct) {
    if (selected === correct) {
        state.gameScore += 10;
        showNotification('Correct! +10 points');
    } else {
        showNotification('Wrong! The answer was ' + correct);
    }
    
    document.getElementById('gameScore').textContent = state.gameScore;
    state.currentGameQuestion++;
    
    if (state.currentGameQuestion < 10) {
        setTimeout(startMathChallenge, 1000);
    } else {
        endGameWithScore();
    }
}

// Vocabulary Game
function startVocabularyGame() {
    const words = [
        { word: 'Benevolent', meaning: 'Kind and generous' },
        { word: 'Eloquent', meaning: 'Fluent and persuasive in speaking' },
        { word: 'Diligent', meaning: 'Hardworking and careful' },
        { word: 'Resilient', meaning: 'Able to recover quickly' },
        { word: 'Ambiguous', meaning: 'Having more than one meaning' }
    ];
    
    const question = words[Math.floor(Math.random() * words.length)];
    const wrongMeanings = words.filter(w => w.word !== question.word).map(w => w.meaning);
    const options = [question.meaning, ...wrongMeanings.slice(0, 3)].sort(() => Math.random() - 0.5);
    
    document.getElementById('gameContent').innerHTML = `
        <div class="game-question">
            <h2>What does "${question.word}" mean?</h2>
        </div>
        <div class="game-options">
            ${options.map(opt => `
                <button class="game-option" onclick="checkVocabAnswer('${opt}', '${question.meaning}')">${opt}</button>
            `).join('')}
        </div>
        <div style="margin-top: 20px;">
            <p>Question ${state.currentGameQuestion + 1} / 10</p>
        </div>
    `;
}

function checkVocabAnswer(selected, correct) {
    if (selected === correct) {
        state.gameScore += 10;
        showNotification('Correct! +10 points');
    } else {
        showNotification('Wrong!');
    }
    
    document.getElementById('gameScore').textContent = state.gameScore;
    state.currentGameQuestion++;
    
    if (state.currentGameQuestion < 10) {
        setTimeout(startVocabularyGame, 1000);
    } else {
        endGameWithScore();
    }
}

// Memory Game
function startMemoryGame() {
    const symbols = ['🍎', '🌟', '🍇', '🍊', '🍓', '🍉', '🥝', '🍑'];
    const cards = [...symbols, ...symbols].sort(() => Math.random() - 0.5);
    
    state.memoryCards = cards;
    state.flippedCards = [];
    state.matchedPairs = 0;
    
    document.getElementById('gameContent').innerHTML = `
        <p style="margin-bottom: 20px;">Match all pairs! Matches: <span id="matchCount">0</span> / 8</p>
        <div class="memory-grid">
            ${cards.map((symbol, i) => `
                <div class="memory-card" onclick="flipMemoryCard(${i})" id="card-${i}">
                    ?
                </div>
            `).join('')}
        </div>
    `;
}

function flipMemoryCard(index) {
    if (state.flippedCards.length === 2 || state.flippedCards.includes(index)) return;
    
    const card = document.getElementById(`card-${index}`);
    card.textContent = state.memoryCards[index];
    card.classList.add('flipped');
    state.flippedCards.push(index);
    
    if (state.flippedCards.length === 2) {
        setTimeout(checkMemoryMatch, 500);
    }
}

function checkMemoryMatch() {
    const [first, second] = state.flippedCards;
    const card1 = document.getElementById(`card-${first}`);
    const card2 = document.getElementById(`card-${second}`);
    
    if (state.memoryCards[first] === state.memoryCards[second]) {
        card1.classList.add('matched');
        card2.classList.add('matched');
        state.matchedPairs++;
        state.gameScore += 20;
        document.getElementById('gameScore').textContent = state.gameScore;
        document.getElementById('matchCount').textContent = state.matchedPairs;
        
        if (state.matchedPairs === 8) {
            setTimeout(() => {
                showNotification('Congratulations! All pairs matched! 🎉');
                endGameWithScore();
            }, 500);
        }
    } else {
        card1.textContent = '?';
        card2.textContent = '?';
        card1.classList.remove('flipped');
        card2.classList.remove('flipped');
    }
    
    state.flippedCards = [];
}

// Word Scramble Game
function startWordScramble() {
    const words = ['EDUCATION', 'KNOWLEDGE', 'LEARNING', 'STUDENT', 'TEACHER', 'SCIENCE', 'MATHEMATICS', 'HISTORY'];
    const word = words[Math.floor(Math.random() * words.length)];
    const scrambled = word.split('').sort(() => Math.random() - 0.5).join('');
    
    state.currentWord = word;
    
    document.getElementById('gameContent').innerHTML = `
        <div class="game-question">
            <h2>Unscramble the word:</h2>
            <h1>${scrambled}</h1>
        </div>
        <input type="text" class="word-scramble-input" id="scrambleInput" placeholder="Type your answer..." onkeypress="if(event.key==='Enter') checkScramble()">
        <button class="btn" onclick="checkScramble()">Submit</button>
        <button class="btn btn-secondary" onclick="startWordScramble()">Skip</button>
        <div style="margin-top: 20px;">
            <p>Round ${state.currentGameQuestion + 1} / 10</p>
        </div>
    `;
    
    document.getElementById('scrambleInput').focus();
}

function checkScramble() {
    const input = document.getElementById('scrambleInput').value.toUpperCase();
    
    if (input === state.currentWord) {
        state.gameScore += 15;
        showNotification('Correct! +15 points');
        document.getElementById('gameScore').textContent = state.gameScore;
        state.currentGameQuestion++;
        
        if (state.currentGameQuestion < 10) {
            setTimeout(startWordScramble, 1000);
        } else {
            endGameWithScore();
        }
    } else {
        showNotification('Wrong! Try again');
    }
}

// Typing Speed Game
function startTypingGame() {
    const sentences = [
        'The quick brown fox jumps over the lazy dog.',
        'Education is the key to success.',
        'Practice makes perfect every single day.',
        'Knowledge is power in the modern world.',
        'Learning never exhausts the mind always.'
    ];
    
    const sentence = sentences[Math.floor(Math.random() * sentences.length)];
    state.typingTarget = sentence;
    state.typingStartTime = null;
    state.typingErrors = 0;
    
    document.getElementById('gameContent').innerHTML = `
        <h3>Type the following text as fast and accurately as you can:</h3>
        <div class="typing-target">${sentence}</div>
        <textarea class="typing-area" id="typingArea" placeholder="Start typing here..." oninput="checkTyping()"></textarea>
        <div id="typingStats" style="margin-top: 20px;">
            <p>Time: <span id="typingTime">0</span>s | Errors: <span id="typingErrors">0</span> | WPM: <span id="wpm">0</span></p>
        </div>
    `;
    
    document.getElementById('typingArea').focus();
}

function checkTyping() {
    const input = document.getElementById('typingArea').value;
    
    if (!state.typingStartTime) {
        state.typingStartTime = Date.now();
        setInterval(updateTypingStats, 100);
    }
    
    let errors = 0;
    for (let i = 0; i < input.length; i++) {
        if (input[i] !== state.typingTarget[i]) {
            errors++;
        }
    }
    state.typingErrors = errors;
    document.getElementById('typingErrors').textContent = errors;
    
    if (input === state.typingTarget) {
        const timeElapsed = (Date.now() - state.typingStartTime) / 1000;
        const words = state.typingTarget.split(' ').length;
        const wpm = Math.round((words / timeElapsed) * 60);
        const score = Math.max(100 - errors * 5 - Math.floor(timeElapsed), 10);
        
        state.gameScore += score;
        document.getElementById('gameScore').textContent = state.gameScore;
        
        showNotification(`Completed in ${timeElapsed.toFixed(1)}s! WPM: ${wpm}. +${score} points`);
        state.currentGameQuestion++;
        
        if (state.currentGameQuestion < 5) {
            setTimeout(startTypingGame, 2000);
        } else {
            endGameWithScore();
        }
    }
}

function updateTypingStats() {
    if (!state.typingStartTime) return;
    
    const timeElapsed = (Date.now() - state.typingStartTime) / 1000;
    const timeEl = document.getElementById('typingTime');
    if (timeEl) {
        timeEl.textContent = timeElapsed.toFixed(1);
    }
    
    const input = document.getElementById('typingArea')?.value || '';
    const words = input.trim().split(/\s+/).length;
    const wpm = Math.round((words / timeElapsed) * 60);
    const wpmEl = document.getElementById('wpm');
    if (wpmEl) {
        wpmEl.textContent = wpm;
    }
}

// Trivia Game
function startTriviaGame() {
    const trivia = [
        { q: 'What is the capital of the Philippines?', a: ['Manila', 'Cebu', 'Davao', 'Quezon City'], c: 0 },
        { q: 'Who discovered the Philippines?', a: ['Magellan', 'Columbus', 'Lapu-Lapu', 'Rizal'], c: 0 },
        { q: 'How many islands are in the Philippines?', a: ['5000', '7000', '7641', '8000'], c: 2 },
        { q: 'What is the largest planet?', a: ['Mars', 'Jupiter', 'Saturn', 'Earth'], c: 1 },
        { q: 'Who wrote Noli Me Tangere?', a: ['Andres Bonifacio', 'Jose Rizal', 'Apolinario Mabini', 'Emilio Aguinaldo'], c: 1 },
        { q: 'What is H2O?', a: ['Oxygen', 'Hydrogen', 'Water', 'Carbon'], c: 2 },
        { q: 'How many continents are there?', a: ['5', '6', '7', '8'], c: 2 },
        { q: 'What year did WWII end?', a: ['1943', '1944', '1945', '1946'], c: 2 }
    ];
    
    const question = trivia[Math.floor(Math.random() * trivia.length)];
    state.currentTriviaAnswer = question.c;
    
    document.getElementById('gameContent').innerHTML = `
        <div class="game-question">
            <h3>${question.q}</h3>
        </div>
        <div class="game-options">
            ${question.a.map((opt, i) => `
                <button class="game-option" onclick="checkTriviaAnswer(${i})">${opt}</button>
            `).join('')}
        </div>
        <div style="margin-top: 20px;">
            <p>Question ${state.currentGameQuestion + 1} / 10</p>
        </div>
    `;
}

function checkTriviaAnswer(selected) {
    if (selected === state.currentTriviaAnswer) {
        state.gameScore += 10;
        showNotification('Correct! +10 points');
    } else {
        showNotification('Wrong!');
    }
    
    document.getElementById('gameScore').textContent = state.gameScore;
    state.currentGameQuestion++;
    
    if (state.currentGameQuestion < 10) {
        setTimeout(startTriviaGame, 1000);
    } else {
        endGameWithScore();
    }
}

// End game with score
function endGameWithScore() {
    state.stats.gamesPlayed++;
    state.stats.totalScore += state.gameScore;
    saveData();
    checkAchievements();
    
    document.getElementById('gameContent').innerHTML = `
        <div style="text-align: center; padding: 40px;">
            <h2 style="color: #667eea; margin-bottom: 20px;">🎮 Game Over! 🎮</h2>
            <div style="font-size: 3em; margin: 30px 0;">🏆</div>
            <h1 style="color: #28a745; font-size: 3em;">${state.gameScore}</h1>
            <p style="font-size: 1.3em; margin: 20px 0;">Final Score</p>
            <div style="margin-top: 40px;">
                <button class="btn" onclick="startGame('${state.currentGameType}')" style="font-size: 1.2em;">
                    Play Again
                </button>
                <button class="btn btn-secondary" onclick="showPage('games')" style="font-size: 1.2em;">
                    Back to Games
                </button>
            </div>
        </div>
    `;
}

// End game (back button)
function endGame() {
    if (state.gameScore > 0) {
        state.stats.gamesPlayed++;
        state.stats.totalScore += state.gameScore;
        saveData();
    }
    showPage('games');
}
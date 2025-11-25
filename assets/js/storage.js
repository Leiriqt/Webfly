// State management
let state = {
    currentSubject: null,
    currentLesson: null,
    quizAnswers: {},
    gameScore: 0,
    currentGameQuestion: 0,
    currentGameType: null,
    bookmarks: [],
    notes: {},
    completedLessons: [],
    stats: {
        quizzesTaken: 0,
        gamesPlayed: 0,
        totalScore: 0,
        lessonsCompleted: 0,
        studyStreak: 0,
        lastStudyDate: null,
        achievements: [],
        perfectScores: 0
    },
    memoryCards: [],
    flippedCards: [],
    matchedPairs: 0,
    currentFlashcardIndex: 0,
    flashcardFlipped: false,
    typingStartTime: null,
    typingErrors: 0,
    currentWord: '',
    currentTriviaAnswer: 0,
    typingTarget: ''
};

// Load saved data from localStorage
function loadData() {
    try {
        const saved = localStorage.getItem('teenLearningHub');
        if (saved) {
            const data = JSON.parse(saved);
            state.bookmarks = data.bookmarks || [];
            state.notes = data.notes || {};
            state.stats = data.stats || state.stats;
            state.completedLessons = data.completedLessons || [];
            updateStreak();
        }
    } catch (e) {
        console.error('Error loading data:', e);
    }
}

// Save data to localStorage
function saveData() {
    try {
        localStorage.setItem('teenLearningHub', JSON.stringify({
            bookmarks: state.bookmarks,
            notes: state.notes,
            stats: state.stats,
            completedLessons: state.completedLessons
        }));
    } catch (e) {
        console.error('Error saving data:', e);
    }
}

// Update study streak
function updateStreak() {
    const today = new Date().toDateString();
    const lastDate = state.stats.lastStudyDate;
    
    if (lastDate !== today) {
        const yesterday = new Date(Date.now() - 86400000).toDateString();
        if (lastDate === yesterday) {
            state.stats.studyStreak++;
        } else if (lastDate !== today) {
            state.stats.studyStreak = 1;
        }
        state.stats.lastStudyDate = today;
        saveData();
        checkAchievements();
    }
}

// Show notification
function showNotification(message, duration = 3000) {
    const notification = document.createElement('div');
    notification.className = 'notification';
    notification.textContent = message;
    document.body.appendChild(notification);
    
    setTimeout(() => {
        notification.remove();
    }, duration);
}

// Check and unlock achievements
function checkAchievements() {
    const achievements = [
        { id: 'achievement1', condition: () => state.stats.quizzesTaken >= 1, message: '🎯 First Quiz Achievement Unlocked!' },
        { id: 'achievement2', condition: () => state.stats.gamesPlayed >= 5, message: '🎮 Game Master Achievement Unlocked!' },
        { id: 'achievement3', condition: () => state.bookmarks.length >= 5, message: '📚 Bookworm Achievement Unlocked!' },
        { id: 'achievement4', condition: () => state.stats.perfectScores >= 1, message: '💯 Perfect Score Achievement Unlocked!' },
        { id: 'achievement5', condition: () => state.stats.studyStreak >= 7, message: '🔥 Hot Streak Achievement Unlocked!' },
        { id: 'achievement6', condition: () => state.completedLessons.length >= 10, message: '⭐ All-Star Achievement Unlocked!' }
    ];

    achievements.forEach(achievement => {
        if (achievement.condition() && !state.stats.achievements.includes(achievement.id)) {
            state.stats.achievements.push(achievement.id);
            document.getElementById(achievement.id)?.classList.add('unlocked');
            showNotification(achievement.message);
            saveData();
        }
    });
}
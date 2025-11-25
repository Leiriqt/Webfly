// Main Application Logic

// Show page function
function showPage(pageName) {
    document.querySelectorAll('.content').forEach(el => el.classList.add('hidden'));
    document.querySelectorAll('.nav-btn').forEach(btn => btn.classList.remove('active'));
    
    const pageMap = {
        'home': 'homePage',
        'subjects': 'subjectsPage',
        'games': 'gamesPage',
        'flashcards': 'flashcardsPage',
        'bookmarks': 'bookmarksPage',
        'progress': 'progressPage'
    };
    
    const pageId = pageMap[pageName];
    if (pageId) {
        document.getElementById(pageId).classList.remove('hidden');
        
        // Update active nav button
        document.querySelectorAll('.nav-btn').forEach(btn => {
            if (btn.textContent.toLowerCase().includes(pageName)) {
                btn.classList.add('active');
            }
        });
    }
    
    if (pageName === 'subjects') {
        renderSubjects();
    } else if (pageName === 'bookmarks') {
        renderBookmarks();
    } else if (pageName === 'progress') {
        updateProgressPage();
    }
}

// Render subjects
function renderSubjects() {
    const grid = document.getElementById('subjectsGrid');
    grid.innerHTML = '';
    
    Object.keys(subjects).forEach(key => {
        const subject = subjects[key];
        const card = document.createElement('div');
        card.className = 'subject-card';
        card.onclick = () => showSubject(key);
        card.innerHTML = `
            <div class="subject-icon">${subject.icon}</div>
            <h3>${subject.name}</h3>
            <p>${subject.lessons.length} Lessons</p>
        `;
        grid.appendChild(card);
    });
}

// Show subject detail
function showSubject(subjectKey) {
    state.currentSubject = subjectKey;
    const subject = subjects[subjectKey];
    
    document.getElementById('subjectTitle').textContent = subject.name;
    document.getElementById('subjectsPage').classList.add('hidden');
    document.getElementById('subjectDetailPage').classList.remove('hidden');
    
    const container = document.getElementById('lessonsContainer');
    container.innerHTML = '';
    
    subject.lessons.forEach(lesson => {
        const isCompleted = state.completedLessons.includes(`${subjectKey}-${lesson.id}`);
        const item = document.createElement('div');
        item.className = 'lesson-item';
        item.innerHTML = `
            <div>
                <h3>${lesson.title}</h3>
                ${isCompleted ? '<span style="color: #28a745;">✓ Completed</span>' : ''}
            </div>
            <button class="btn" onclick="showLesson(${lesson.id})">Start Lesson →</button>
        `;
        container.appendChild(item);
    });
}

// Show lesson detail
function showLesson(lessonId) {
    const subject = subjects[state.currentSubject];
    const lesson = subject.lessons.find(l => l.id === lessonId);
    state.currentLesson = lesson;
    
    document.getElementById('subjectDetailPage').classList.add('hidden');
    document.getElementById('lessonDetailPage').classList.remove('hidden');
    
    document.getElementById('lessonTitle').textContent = lesson.title;
    document.getElementById('lessonContent').innerHTML = lesson.content;
    
    const bookmarkKey = `${state.currentSubject}-${lessonId}`;
    const isBookmarked = state.bookmarks.includes(bookmarkKey);
    const bookmarkBtn = document.getElementById('bookmarkBtn');
    bookmarkBtn.textContent = isBookmarked ? '⭐ Bookmarked' : '⭐ Bookmark';
    bookmarkBtn.className = isBookmarked ? 'bookmark-btn bookmarked' : 'bookmark-btn';
    
    const noteKey = bookmarkKey;
    document.getElementById('studyNotesInput').value = state.notes[noteKey] || '';
    
    updateStreak();
}

// Back to subject
function backToSubject() {
    document.getElementById('lessonDetailPage').classList.add('hidden');
    document.getElementById('subjectDetailPage').classList.remove('hidden');
}

// Back to lesson
function backToLesson() {
    document.getElementById('quizPage').classList.add('hidden');
    document.getElementById('lessonDetailPage').classList.remove('hidden');
}

// Toggle bookmark
function toggleBookmark() {
    const bookmarkKey = `${state.currentSubject}-${state.currentLesson.id}`;
    const index = state.bookmarks.indexOf(bookmarkKey);
    
    if (index === -1) {
        state.bookmarks.push(bookmarkKey);
        showNotification('Lesson bookmarked! ⭐');
    } else {
        state.bookmarks.splice(index, 1);
        showNotification('Bookmark removed');
    }
    
    const isBookmarked = state.bookmarks.includes(bookmarkKey);
    const bookmarkBtn = document.getElementById('bookmarkBtn');
    bookmarkBtn.textContent = isBookmarked ? '⭐ Bookmarked' : '⭐ Bookmark';
    bookmarkBtn.className = isBookmarked ? 'bookmark-btn bookmarked' : 'bookmark-btn';
    
    saveData();
    checkAchievements();
}

// Save notes
function saveNotes() {
    const noteKey = `${state.currentSubject}-${state.currentLesson.id}`;
    const notes = document.getElementById('studyNotesInput').value;
    state.notes[noteKey] = notes;
    saveData();
    showNotification('Notes saved successfully! 📝');
}

// Mark lesson as complete
function markComplete() {
    const lessonKey = `${state.currentSubject}-${state.currentLesson.id}`;
    if (!state.completedLessons.includes(lessonKey)) {
        state.completedLessons.push(lessonKey);
        state.stats.lessonsCompleted++;
        saveData();
        showNotification('Lesson marked as complete! ✅');
        checkAchievements();
    }
}

// Print lesson
function printLesson() {
    const printWindow = window.open('', '', 'height=600,width=800');
    printWindow.document.write('<html><head><title>' + state.currentLesson.title + '</title>');
    printWindow.document.write('<style>body{font-family:Arial;padding:20px;} h3{color:#667eea;}</style>');
    printWindow.document.write('</head><body>');
    printWindow.document.write('<h1>' + state.currentLesson.title + '</h1>');
    printWindow.document.write(document.getElementById('lessonContent').innerHTML);
    printWindow.document.write('</body></html>');
    printWindow.document.close();
    printWindow.print();
}

// Start quiz
function startQuiz() {
    if (!state.currentLesson.quiz) {
        showNotification('No quiz available for this lesson');
        return;
    }
    
    document.getElementById('lessonDetailPage').classList.add('hidden');
    document.getElementById('quizPage').classList.remove('hidden');
    
    state.quizAnswers = {};
    const container = document.getElementById('quizContainer');
    container.innerHTML = '';
    
    state.currentLesson.quiz.forEach((q, index) => {
        const questionDiv = document.createElement('div');
        questionDiv.className = 'quiz-question';
        questionDiv.innerHTML = `
            <h4>Question ${index + 1}</h4>
            <p>${q.question}</p>
            <div class="quiz-options">
                ${q.options.map((opt, i) => `
                    <div class="quiz-option" onclick="selectAnswer(${index}, ${i})">
                        ${opt}
                    </div>
                `).join('')}
            </div>
        `;
        container.appendChild(questionDiv);
    });
    
    document.getElementById('quizResult').classList.add('hidden');
    document.getElementById('submitQuizBtn').disabled = false;
}

// Select answer
function selectAnswer(questionIndex, optionIndex) {
    const question = document.querySelectorAll('.quiz-question')[questionIndex];
    const options = question.querySelectorAll('.quiz-option');
    
    options.forEach(opt => opt.classList.remove('selected'));
    options[optionIndex].classList.add('selected');
    
    state.quizAnswers[questionIndex] = optionIndex;
}

// Submit quiz
function submitQuiz() {
    const quiz = state.currentLesson.quiz;
    let correctCount = 0;
    
    quiz.forEach((q, index) => {
        const question = document.querySelectorAll('.quiz-question')[index];
        const options = question.querySelectorAll('.quiz-option');
        const userAnswer = state.quizAnswers[index];
        
        options.forEach((opt, i) => {
            opt.classList.remove('selected');
            if (i === q.correct) {
                opt.classList.add('correct');
            } else if (i === userAnswer && i !== q.correct) {
                opt.classList.add('incorrect');
            }
            opt.style.pointerEvents = 'none';
        });
        
        if (userAnswer === q.correct) {
            correctCount++;
        }
    });
    
    const percentage = Math.round((correctCount / quiz.length) * 100);
    const resultDiv = document.getElementById('quizResult');
    resultDiv.innerHTML = `
        <h3>Quiz Results</h3>
        <p>You got ${correctCount} out of ${quiz.length} correct!</p>
        <p>Score: ${percentage}%</p>
        ${percentage === 100 ? '<p>🎉 Perfect Score!</p>' : ''}
    `;
    resultDiv.classList.remove('hidden');
    
    state.stats.quizzesTaken++;
    state.stats.totalScore += correctCount * 10;
    if (percentage === 100) {
        state.stats.perfectScores = (state.stats.perfectScores || 0) + 1;
    }
    
    document.getElementById('submitQuizBtn').disabled = true;
    saveData();
    checkAchievements();
    showNotification('Quiz completed! 🎉');
}

// Search content
function searchContent(query) {
    if (!query) {
        renderSubjects();
        return;
    }
    
    query = query.toLowerCase();
    const grid = document.getElementById('subjectsGrid');
    grid.innerHTML = '';
    
    Object.keys(subjects).forEach(key => {
        const subject = subjects[key];
        const matchingLessons = subject.lessons.filter(lesson => 
            lesson.title.toLowerCase().includes(query) || 
            lesson.content.toLowerCase().includes(query)
        );
        
        if (subject.name.toLowerCase().includes(query) || matchingLessons.length > 0) {
            const card = document.createElement('div');
            card.className = 'subject-card';
            card.onclick = () => showSubject(key);
            card.innerHTML = `
                <div class="subject-icon">${subject.icon}</div>
                <h3>${subject.name}</h3>
                <p>${matchingLessons.length || subject.lessons.length} Lessons</p>
            `;
            grid.appendChild(card);
        }
    });
    
    if (grid.innerHTML === '') {
        grid.innerHTML = '<p style="text-align: center; padding: 40px; color: #666;">No results found</p>';
    }
}

// Render bookmarks
function renderBookmarks() {
    const container = document.getElementById('bookmarksContainer');
    
    if (state.bookmarks.length === 0) {
        container.innerHTML = '<p style="text-align: center; color: #666; padding: 40px;">No bookmarks yet. Start bookmarking your favorite lessons!</p>';
        return;
    }
    
    container.innerHTML = '<div class="lessons-list"></div>';
    const list = container.querySelector('.lessons-list');
    
    state.bookmarks.forEach(bookmarkKey => {
        const [subjectKey, lessonId] = bookmarkKey.split('-');
        const subject = subjects[subjectKey];
        const lesson = subject.lessons.find(l => l.id === parseInt(lessonId));
        
        if (lesson) {
            const item = document.createElement('div');
            item.className = 'lesson-item';
            item.innerHTML = `
                <div>
                    <h4>${subject.name} - ${lesson.title}</h4>
                </div>
                <div>
                    <button class="btn" onclick="openBookmarkedLesson('${subjectKey}', ${lessonId})">Open →</button>
                    <button class="btn btn-secondary" onclick="removeBookmark('${bookmarkKey}')">Remove</button>
                </div>
            `;
            list.appendChild(item);
        }
    });
}

// Open bookmarked lesson
function openBookmarkedLesson(subjectKey, lessonId) {
    state.currentSubject = subjectKey;
    showLesson(lessonId);
}

// Remove bookmark
function removeBookmark(bookmarkKey) {
    const index = state.bookmarks.indexOf(bookmarkKey);
    if (index !== -1) {
        state.bookmarks.splice(index, 1);
        saveData();
        renderBookmarks();
        showNotification('Bookmark removed');
    }
}

// Update progress page
function updateProgressPage() {
    document.getElementById('quizzesTaken').textContent = state.stats.quizzesTaken;
    document.getElementById('gamesPlayed').textContent = state.stats.gamesPlayed;
    document.getElementById('totalScore').textContent = state.stats.totalScore;
    document.getElementById('lessonsCompleted').textContent = state.stats.lessonsCompleted;
    document.getElementById('studyStreak').textContent = state.stats.studyStreak;
    
    const quizProgress = Math.min((state.stats.quizzesTaken / 20) * 100, 100);
    document.getElementById('quizProgress').style.width = quizProgress + '%';
    document.getElementById('quizProgress').textContent = Math.round(quizProgress) + '%';
    
    const gameProgress = Math.min((state.stats.gamesPlayed / 30) * 100, 100);
    document.getElementById('gameProgress').style.width = gameProgress + '%';
    document.getElementById('gameProgress').textContent = Math.round(gameProgress) + '%';
    
    const lessonProgress = Math.min((state.stats.lessonsCompleted / 20) * 100, 100);
    document.getElementById('lessonProgress').style.width = lessonProgress + '%';
    document.getElementById('lessonProgress').textContent = Math.round(lessonProgress) + '%';
    
    state.stats.achievements.forEach(id => {
        document.getElementById(id)?.classList.add('unlocked');
    });
}
// Flashcards functions
function loadFlashcards() {
    const subject = document.getElementById('flashcardSubject').value;
    if (!subject) return;
    
    const cards = flashcards[subject];
    state.currentFlashcardIndex = 0;
    state.flashcardFlipped = false;
    
    renderFlashcard(cards);
}

function renderFlashcard(cards) {
    const container = document.getElementById('flashcardContainer');
    const card = cards[state.currentFlashcardIndex];
    const totalCards = cards.length;
    
    container.innerHTML = `
        <div style="text-align: center; margin-bottom: 20px;">
            <p style="color: #667eea; font-size: 1.2em;">Card ${state.currentFlashcardIndex + 1} of ${totalCards}</p>
        </div>
        <div class="flashcard" id="flashcard" onclick="flipFlashcard()">
            <div class="flashcard-front">
                <h2 style="color: #667eea; margin-bottom: 20px;">Term</h2>
                <h3>${card.term}</h3>
                <p style="margin-top: 30px; color: #666;">Click to flip</p>
            </div>
            <div class="flashcard-back">
                <h2 style="color: #764ba2; margin-bottom: 20px;">Definition</h2>
                <h3>${card.definition}</h3>
                <p style="margin-top: 30px; color: #666;">Click to flip back</p>
            </div>
        </div>
        <div style="display: flex; justify-content: center; gap: 15px; margin-top: 30px; flex-wrap: wrap;">
            <button class="btn btn-secondary" onclick="previousFlashcard()" ${state.currentFlashcardIndex === 0 ? 'disabled' : ''}>
                ← Previous
            </button>
            <button class="btn" onclick="nextFlashcard()" ${state.currentFlashcardIndex === totalCards - 1 ? 'disabled' : ''}>
                Next →
            </button>
        </div>
        <div style="text-align: center; margin-top: 20px;">
            <button class="btn btn-secondary" onclick="shuffleFlashcards()">🔀 Shuffle Cards</button>
        </div>
    `;
}

function flipFlashcard() {
    const flashcard = document.getElementById('flashcard');
    flashcard.classList.toggle('flipped');
    state.flashcardFlipped = !state.flashcardFlipped;
}

function nextFlashcard() {
    const subject = document.getElementById('flashcardSubject').value;
    const cards = flashcards[subject];
    
    if (state.currentFlashcardIndex < cards.length - 1) {
        state.currentFlashcardIndex++;
        state.flashcardFlipped = false;
        renderFlashcard(cards);
    }
}

function previousFlashcard() {
    const subject = document.getElementById('flashcardSubject').value;
    const cards = flashcards[subject];
    
    if (state.currentFlashcardIndex > 0) {
        state.currentFlashcardIndex--;
        state.flashcardFlipped = false;
        renderFlashcard(cards);
    }
}

function shuffleFlashcards() {
    const subject = document.getElementById('flashcardSubject').value;
    const cards = flashcards[subject];
    
    // Fisher-Yates shuffle
    for (let i = cards.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [cards[i], cards[j]] = [cards[j], cards[i]];
    }
    
    state.currentFlashcardIndex = 0;
    state.flashcardFlipped = false;
    renderFlashcard(cards);
    showNotification('Cards shuffled! 🔀');
}

// Initialize on load
window.onload = function() {
    loadData();
    renderSubjects();
    updateProgressPage();
    
    // Check for returning user
    if (state.stats.quizzesTaken > 0 || state.stats.gamesPlayed > 0) {
        showNotification('Welcome back! Keep learning! 🎓');
    }
    
    // Update achievements display
    state.stats.achievements.forEach(id => {
        document.getElementById(id)?.classList.add('unlocked');
    });
};

// Keyboard shortcuts
document.addEventListener('keydown', function(e) {
    // ESC to go back
    if (e.key === 'Escape') {
        if (!document.getElementById('lessonDetailPage').classList.contains('hidden')) {
            backToSubject();
        } else if (!document.getElementById('quizPage').classList.contains('hidden')) {
            backToLesson();
        } else if (!document.getElementById('gamePlayPage').classList.contains('hidden')) {
            endGame();
        } else if (!document.getElementById('subjectDetailPage').classList.contains('hidden')) {
            showPage('subjects');
        }
    }
    
    // Ctrl/Cmd + S to save notes
    if ((e.ctrlKey || e.metaKey) && e.key === 's') {
        e.preventDefault();
        if (!document.getElementById('lessonDetailPage').classList.contains('hidden')) {
            saveNotes();
        }
    }
});

// Auto-save notes every 30 seconds
setInterval(() => {
    if (!document.getElementById('lessonDetailPage').classList.contains('hidden')) {
        const noteKey = `${state.currentSubject}-${state.currentLesson.id}`;
        const notes = document.getElementById('studyNotesInput')?.value;
        if (notes && notes !== state.notes[noteKey]) {
            state.notes[noteKey] = notes;
            saveData();
        }
    }
}, 30000);

// Prevent accidental page refresh
window.addEventListener('beforeunload', function (e) {
    if (!document.getElementById('lessonDetailPage').classList.contains('hidden')) {
        const noteKey = `${state.currentSubject}-${state.currentLesson.id}`;
        const currentNotes = document.getElementById('studyNotesInput')?.value;
        if (currentNotes && currentNotes !== state.notes[noteKey]) {
            e.preventDefault();
            e.returnValue = '';
        }
    }
});

// Add touch support for mobile - swipe on flashcards
let touchStartX = 0;
let touchEndX = 0;

document.addEventListener('touchstart', e => {
    touchStartX = e.changedTouches[0].screenX;
});

document.addEventListener('touchend', e => {
    touchEndX = e.changedTouches[0].screenX;
    handleSwipe();
});

function handleSwipe() {
    const swipeThreshold = 100;
    const diff = touchStartX - touchEndX;
    
    if (Math.abs(diff) > swipeThreshold) {
        // Swipe left or right on flashcards
        if (!document.getElementById('flashcardsPage').classList.contains('hidden')) {
            const subject = document.getElementById('flashcardSubject').value;
            if (subject) {
                if (diff > 0) {
                    nextFlashcard();
                } else {
                    previousFlashcard();
                }
            }
        }
    }
}

// Console Easter egg
console.log('%c🎓 Teen Learning Hub', 'color: #667eea; font-size: 24px; font-weight: bold;');
console.log('%cKeep learning and growing! 🚀', 'color: #764ba2; font-size: 14px;');
console.log('%cTip: Use Ctrl+S to save notes quickly!', 'color: #28a745; font-size: 12px;');
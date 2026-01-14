// State management
let currentPhase = 1;
let completedExercises = 0;
let independentScore = 0;
let answeredIndependent = new Set();
let independentAnswers = {};

// Phase navigation
function nextPhase() {
    if (currentPhase < 5) {
        document.getElementById(`phase${currentPhase}`).classList.remove('active');
        currentPhase++;
        document.getElementById(`phase${currentPhase}`).classList.add('active');
        updateProgress();
        updatePhaseDots();
        window.scrollTo(0, 0);
    }
}

function prevPhase() {
    if (currentPhase > 1) {
        document.getElementById(`phase${currentPhase}`).classList.remove('active');
        currentPhase--;
        document.getElementById(`phase${currentPhase}`).classList.add('active');
        updateProgress();
        updatePhaseDots();
        window.scrollTo(0, 0);
    }
}

function updateProgress() {
    const progress = ((currentPhase - 1) / 4) * 100;
    document.getElementById('progressFill').style.width = `${progress}%`;
    document.getElementById('progressText').textContent = `${Math.round(progress)}%`;
}

function updatePhaseDots() {
    document.querySelectorAll('.phase-dot').forEach((dot, index) => {
        dot.classList.remove('active', 'completed');
        if (index + 1 < currentPhase) {
            dot.classList.add('completed');
        } else if (index + 1 === currentPhase) {
            dot.classList.add('active');
        }
    });
}

// Exercise 1 functions - Triangle Classification by Sides
function checkStep1Ex1(answer) {
    const resultEl = document.getElementById('ex1-result1');
    const buttons = document.querySelectorAll('#ex1-step1 .choice-btn');

    buttons.forEach(btn => btn.disabled = true);

    if (answer === 'correct') {
        resultEl.textContent = 'Correct! √25 = 5';
        resultEl.className = 'result-badge correct';
        setTimeout(() => {
            document.getElementById('ex1-step1').classList.remove('active');
            document.getElementById('ex1-step2').classList.remove('hidden');
            document.getElementById('ex1-step2').classList.add('visible', 'active');
        }, 1000);
    } else {
        resultEl.textContent = 'Try again. √[(5-0)² + (0-0)²] = √[25 + 0] = √25';
        resultEl.className = 'result-badge incorrect';
        setTimeout(() => {
            buttons.forEach(btn => btn.disabled = false);
            resultEl.textContent = '';
        }, 1500);
    }
}

function checkStep2Ex1(answer) {
    const resultEl = document.getElementById('ex1-result2');
    const buttons = document.querySelectorAll('#ex1-step2 .choice-btn');

    buttons.forEach(btn => btn.disabled = true);

    if (answer === 'correct') {
        resultEl.textContent = 'Correct! BC = √[0+25] = 5, AC = √[25+25] = √50';
        resultEl.className = 'result-badge correct';
        setTimeout(() => {
            document.getElementById('ex1-step2').classList.remove('active');
            document.getElementById('ex1-step3').classList.remove('hidden');
            document.getElementById('ex1-step3').classList.add('visible', 'active');
        }, 1000);
    } else {
        resultEl.textContent = 'Calculate: BC = √[(5-5)²+(5-0)²], AC = √[(5-0)²+(5-0)²]';
        resultEl.className = 'result-badge incorrect';
        setTimeout(() => {
            buttons.forEach(btn => btn.disabled = false);
            resultEl.textContent = '';
        }, 1500);
    }
}

function checkStep3Ex1(answer) {
    const resultEl = document.getElementById('ex1-result3');
    const buttons = document.querySelectorAll('#ex1-step3 .choice-btn');

    buttons.forEach(btn => btn.disabled = true);

    if (answer === 'correct') {
        resultEl.textContent = 'Correct! Two sides equal (AB = BC = 5) means Isosceles!';
        resultEl.className = 'result-badge correct';
        setTimeout(() => {
            document.getElementById('ex1-step3').classList.remove('active');
            document.getElementById('ex1-step4').classList.remove('hidden');
            document.getElementById('ex1-step4').classList.add('visible', 'active');
        }, 1000);
    } else {
        resultEl.textContent = 'AB = 5, BC = 5, AC = √50. How many sides are equal?';
        resultEl.className = 'result-badge incorrect';
        setTimeout(() => {
            buttons.forEach(btn => btn.disabled = false);
            resultEl.textContent = '';
        }, 1500);
    }
}

// Exercise 2 functions - Triangle Classification by Angles
function checkStep1Ex2(answer) {
    const resultEl = document.getElementById('ex2-result1');
    const buttons = document.querySelectorAll('#ex2-step1 .choice-btn');

    buttons.forEach(btn => btn.disabled = true);

    if (answer === 'correct') {
        resultEl.textContent = 'Correct! 5² + 6² = 25 + 36 = 61';
        resultEl.className = 'result-badge correct';
        setTimeout(() => {
            document.getElementById('ex2-step1').classList.remove('active');
            document.getElementById('ex2-step2').classList.remove('hidden');
            document.getElementById('ex2-step2').classList.add('visible', 'active');
        }, 1000);
    } else {
        resultEl.textContent = 'Calculate 5² + 6² = 25 + 36';
        resultEl.className = 'result-badge incorrect';
        setTimeout(() => {
            buttons.forEach(btn => btn.disabled = false);
            resultEl.textContent = '';
        }, 1500);
    }
}

function checkStep2Ex2(answer) {
    const resultEl = document.getElementById('ex2-result2');
    const buttons = document.querySelectorAll('#ex2-step2 .choice-btn');

    buttons.forEach(btn => btn.disabled = true);

    if (answer === 'correct') {
        resultEl.textContent = 'Correct! 8² = 64';
        resultEl.className = 'result-badge correct';
        setTimeout(() => {
            document.getElementById('ex2-step2').classList.remove('active');
            document.getElementById('ex2-step3').classList.remove('hidden');
            document.getElementById('ex2-step3').classList.add('visible', 'active');
        }, 1000);
    } else {
        resultEl.textContent = 'Calculate 8 × 8';
        resultEl.className = 'result-badge incorrect';
        setTimeout(() => {
            buttons.forEach(btn => btn.disabled = false);
            resultEl.textContent = '';
        }, 1500);
    }
}

function checkStep3Ex2(answer) {
    const resultEl = document.getElementById('ex2-result3');
    const buttons = document.querySelectorAll('#ex2-step3 .choice-btn');

    buttons.forEach(btn => btn.disabled = true);

    if (answer === 'correct') {
        resultEl.textContent = 'Correct! c² > a² + b² means Obtuse!';
        resultEl.className = 'result-badge correct';
        setTimeout(() => {
            document.getElementById('ex2-step3').classList.remove('active');
            document.getElementById('ex2-step4').classList.remove('hidden');
            document.getElementById('ex2-step4').classList.add('visible', 'active');
        }, 1000);
    } else {
        resultEl.textContent = '64 > 61, so c² > a² + b². What does this mean?';
        resultEl.className = 'result-badge incorrect';
        setTimeout(() => {
            buttons.forEach(btn => btn.disabled = false);
            resultEl.textContent = '';
        }, 1500);
    }
}

// Exercise 3 functions - Parallelogram Identification
function checkStep1Ex3(answer) {
    const resultEl = document.getElementById('ex3-result1');
    const buttons = document.querySelectorAll('#ex3-step1 .choice-btn');

    buttons.forEach(btn => btn.disabled = true);

    if (answer === 'correct') {
        resultEl.textContent = 'Correct! 0/4 = 0 (horizontal line)';
        resultEl.className = 'result-badge correct';
        setTimeout(() => {
            document.getElementById('ex3-step1').classList.remove('active');
            document.getElementById('ex3-step2').classList.remove('hidden');
            document.getElementById('ex3-step2').classList.add('visible', 'active');
        }, 1000);
    } else {
        resultEl.textContent = 'Slope = (y₂-y₁)/(x₂-x₁) = (0-0)/(4-0)';
        resultEl.className = 'result-badge incorrect';
        setTimeout(() => {
            buttons.forEach(btn => btn.disabled = false);
            resultEl.textContent = '';
        }, 1500);
    }
}

function checkStep2Ex3(answer) {
    const resultEl = document.getElementById('ex3-result2');
    const buttons = document.querySelectorAll('#ex3-step2 .choice-btn');

    buttons.forEach(btn => btn.disabled = true);

    if (answer === 'correct') {
        resultEl.textContent = 'Correct! Equal slopes = parallel lines';
        resultEl.className = 'result-badge correct';
        setTimeout(() => {
            document.getElementById('ex3-step2').classList.remove('active');
            document.getElementById('ex3-step3').classList.remove('hidden');
            document.getElementById('ex3-step3').classList.add('visible', 'active');
        }, 1000);
    } else {
        resultEl.textContent = 'Lines with equal slopes are parallel!';
        resultEl.className = 'result-badge incorrect';
        setTimeout(() => {
            buttons.forEach(btn => btn.disabled = false);
            resultEl.textContent = '';
        }, 1500);
    }
}

function checkStep3Ex3(answer) {
    const resultEl = document.getElementById('ex3-result3');
    const buttons = document.querySelectorAll('#ex3-step3 .choice-btn');

    buttons.forEach(btn => btn.disabled = true);

    if (answer === 'correct') {
        resultEl.textContent = 'Correct! Both pairs of opposite sides parallel = Parallelogram';
        resultEl.className = 'result-badge correct';
        setTimeout(() => {
            document.getElementById('ex3-step3').classList.remove('active');
            document.getElementById('ex3-step4').classList.remove('hidden');
            document.getElementById('ex3-step4').classList.add('visible', 'active');
        }, 1000);
    } else {
        resultEl.textContent = 'Both pairs of opposite sides are parallel. What quadrilateral has this property?';
        resultEl.className = 'result-badge incorrect';
        setTimeout(() => {
            buttons.forEach(btn => btn.disabled = false);
            resultEl.textContent = '';
        }, 1500);
    }
}

// Exercise 4 functions - Rectangle Identification
function checkStep1Ex4(answer) {
    const resultEl = document.getElementById('ex4-result1');
    const buttons = document.querySelectorAll('#ex4-step1 .choice-btn');

    buttons.forEach(btn => btn.disabled = true);

    if (answer === 'correct') {
        resultEl.textContent = 'Correct! Horizontal and vertical lines are perpendicular (90°)';
        resultEl.className = 'result-badge correct';
        setTimeout(() => {
            document.getElementById('ex4-step1').classList.remove('active');
            document.getElementById('ex4-step2').classList.remove('hidden');
            document.getElementById('ex4-step2').classList.add('visible', 'active');
        }, 1000);
    } else {
        resultEl.textContent = 'Horizontal (slope 0) and vertical (undefined) are perpendicular!';
        resultEl.className = 'result-badge incorrect';
        setTimeout(() => {
            buttons.forEach(btn => btn.disabled = false);
            resultEl.textContent = '';
        }, 1500);
    }
}

function checkStep2Ex4(answer) {
    const resultEl = document.getElementById('ex4-result2');
    const buttons = document.querySelectorAll('#ex4-step2 .choice-btn');

    buttons.forEach(btn => btn.disabled = true);

    if (answer === 'correct') {
        resultEl.textContent = 'Correct! Perpendicular sides mean 90° angles';
        resultEl.className = 'result-badge correct';
        setTimeout(() => {
            document.getElementById('ex4-step2').classList.remove('active');
            document.getElementById('ex4-step3').classList.remove('hidden');
            document.getElementById('ex4-step3').classList.add('visible', 'active');
        }, 1000);
    } else {
        resultEl.textContent = 'Perpendicular lines form 90° angles!';
        resultEl.className = 'result-badge incorrect';
        setTimeout(() => {
            buttons.forEach(btn => btn.disabled = false);
            resultEl.textContent = '';
        }, 1500);
    }
}

function checkStep3Ex4(answer) {
    const resultEl = document.getElementById('ex4-result3');
    const buttons = document.querySelectorAll('#ex4-step3 .choice-btn');

    buttons.forEach(btn => btn.disabled = true);

    if (answer === 'correct') {
        resultEl.textContent = 'Correct! 4 right angles + opposite sides equal = Rectangle';
        resultEl.className = 'result-badge correct';
        setTimeout(() => {
            document.getElementById('ex4-step3').classList.remove('active');
            document.getElementById('ex4-step4').classList.remove('hidden');
            document.getElementById('ex4-step4').classList.add('visible', 'active');
        }, 1000);
    } else {
        resultEl.textContent = 'It has 4 right angles but sides are 4 and 3 (not all equal)';
        resultEl.className = 'result-badge incorrect';
        setTimeout(() => {
            buttons.forEach(btn => btn.disabled = false);
            resultEl.textContent = '';
        }, 1500);
    }
}

// Complete exercise and show next
function completeExercise(exerciseNum) {
    completedExercises++;

    if (exerciseNum < 4) {
        document.getElementById(`exercise${exerciseNum}`).style.display = 'none';
        document.getElementById(`exercise${exerciseNum + 1}`).style.display = 'block';
    } else {
        // All exercises complete
        document.getElementById('phase3Next').disabled = false;
    }
}

// Correct answers for all 20 questions (aligned with FL Standard MA.912.GR.3.2)
const correctAnswers = {
    1: '10',
    2: 'Isosceles',
    3: '2',
    4: 'Right',
    5: 'Parallel',
    6: 'Square',
    7: '-1/4',
    8: 'Obtuse',
    9: 'Parallelogram',
    10: '5',
    11: 'Rectangle',
    12: 'Isosceles',
    13: 'Trapezoid',
    14: 'Acute',
    15: 'Rhombus',
    16: '-2',
    17: 'Scalene',
    18: '4 right angles (perpendicular adjacent sides)',
    19: 'Perpendicular',
    20: 'Square'
};

const TOTAL_QUESTIONS = 20;

// Independent practice
function checkIndependent(questionNum, answer) {
    if (answeredIndependent.has(questionNum)) return;

    answeredIndependent.add(questionNum);
    const resultEl = document.getElementById(`ind${questionNum}-result`);
    const buttons = document.querySelectorAll(`.independent-problem:nth-child(${questionNum}) .choice-btn`);

    buttons.forEach(btn => btn.disabled = true);

    if (answer === 'correct') {
        independentScore++;
        resultEl.textContent = '✓ Correct!';
        resultEl.className = 'result-inline correct';
        independentAnswers[questionNum] = { correct: true };
    } else {
        resultEl.textContent = `✗ Correct answer: ${correctAnswers[questionNum]}`;
        resultEl.className = 'result-inline incorrect';
        independentAnswers[questionNum] = { correct: false };
    }

    document.getElementById('independentScore').textContent = independentScore;

    if (answeredIndependent.size === TOTAL_QUESTIONS) {
        document.getElementById('finalScore').style.display = 'block';
        document.getElementById('finalScoreNumber').textContent = `${independentScore}/${TOTAL_QUESTIONS}`;
        document.getElementById('phase4Next').disabled = false;
        updateFinalResults();
    }
}

// Update final results in Phase 5
function updateFinalResults() {
    document.getElementById('finalIndScore').textContent = `${independentScore}/${TOTAL_QUESTIONS}`;
    const overallScore = 4 + independentScore;
    document.getElementById('overallScore').textContent = `${overallScore}/${4 + TOTAL_QUESTIONS}`;
}

// Print functions
function printWorksheet() {
    window.print();
}

function printResults() {
    // Prepare print content
    let resultsHTML = '';

    for (let i = 1; i <= TOTAL_QUESTIONS; i++) {
        const answered = independentAnswers[i];
        const status = answered ? (answered.correct ? '✓ Correct' : '✗ Incorrect') : 'Not answered';
        resultsHTML += `<p>Question ${i}: ${status} (Answer: ${correctAnswers[i]})</p>`;
    }

    document.getElementById('printIndependentResults').innerHTML = resultsHTML;
    document.getElementById('printFinalScore').textContent = `${independentScore}/${TOTAL_QUESTIONS}`;
    document.getElementById('printPercentage').textContent = `${Math.round((independentScore/TOTAL_QUESTIONS) * 100)}%`;

    window.print();
}

// Restart lesson
function restartLesson() {
    // Reset state
    currentPhase = 1;
    completedExercises = 0;
    independentScore = 0;
    answeredIndependent = new Set();
    independentAnswers = {};

    // Reset UI
    document.querySelectorAll('.content-card').forEach(card => card.classList.remove('active'));
    document.getElementById('phase1').classList.add('active');

    // Reset guided practice
    for (let i = 1; i <= 4; i++) {
        document.getElementById(`exercise${i}`).style.display = i === 1 ? 'block' : 'none';

        for (let j = 1; j <= 4; j++) {
            const stepEl = document.getElementById(`ex${i}-step${j}`);
            if (stepEl) {
                if (j === 1) {
                    stepEl.classList.add('visible', 'active');
                    stepEl.classList.remove('hidden');
                } else {
                    stepEl.classList.remove('visible', 'active');
                    stepEl.classList.add('hidden');
                }
            }

            const resultEl = document.getElementById(`ex${i}-result${j}`);
            if (resultEl) {
                resultEl.textContent = '';
                resultEl.className = 'result-badge';
            }
        }

        const buttons = document.querySelectorAll(`#exercise${i} .choice-btn`);
        buttons.forEach(btn => btn.disabled = false);
    }

    document.getElementById('phase3Next').disabled = true;

    // Reset independent practice
    document.getElementById('independentScore').textContent = '0';
    document.querySelectorAll('.independent-problem .choice-btn').forEach(btn => btn.disabled = false);
    for (let i = 1; i <= TOTAL_QUESTIONS; i++) {
        const resultEl = document.getElementById(`ind${i}-result`);
        if (resultEl) {
            resultEl.textContent = '';
            resultEl.className = 'result-inline';
        }
    }
    document.getElementById('finalScore').style.display = 'none';
    document.getElementById('phase4Next').disabled = true;

    updateProgress();
    updatePhaseDots();
    window.scrollTo(0, 0);
}

// Initialize on load
document.addEventListener('DOMContentLoaded', function() {
    updateProgress();
    updatePhaseDots();

    // Add click handlers to phase dots
    document.querySelectorAll('.phase-dot').forEach(dot => {
        dot.addEventListener('click', function() {
            const phase = parseInt(this.getAttribute('data-phase'));
            if (phase <= currentPhase || this.classList.contains('completed')) {
                document.getElementById(`phase${currentPhase}`).classList.remove('active');
                currentPhase = phase;
                document.getElementById(`phase${currentPhase}`).classList.add('active');
                updateProgress();
                updatePhaseDots();
                window.scrollTo(0, 0);
            }
        });
    });
});

// RecallBoost — App Navigation & Interactions

document.addEventListener('DOMContentLoaded', () => {

  // === Sidebar Navigation ===
  const navLinks = document.querySelectorAll('.sidebar-nav a[data-section]');
  const sections = document.querySelectorAll('.app-section');

  navLinks.forEach(link => {
    link.addEventListener('click', (e) => {
      e.preventDefault();
      const target = link.dataset.section;

      // Update active nav link
      navLinks.forEach(l => l.classList.remove('active'));
      link.classList.add('active');

      // Show target section
      sections.forEach(s => s.classList.remove('active'));
      const section = document.getElementById('section-' + target);
      if (section) section.classList.add('active');

      // Close mobile sidebar
      document.getElementById('sidebar').classList.remove('open');
    });
  });

  // === Mobile Toggle ===
  const mobileToggle = document.getElementById('mobile-toggle');
  const sidebar = document.getElementById('sidebar');

  if (mobileToggle) {
    mobileToggle.addEventListener('click', () => {
      sidebar.classList.toggle('open');
    });
  }

  // Close sidebar when clicking outside on mobile
  document.addEventListener('click', (e) => {
    if (window.innerWidth <= 768 &&
      !sidebar.contains(e.target) &&
      e.target !== mobileToggle) {
      sidebar.classList.remove('open');
    }
  });

  // === MCQ Option Selection (radio-style) ===
  document.querySelectorAll('.q-options').forEach(group => {
    group.querySelectorAll('.q-option').forEach(option => {
      option.addEventListener('click', () => {
        if (option.classList.contains('locked')) return;
        group.querySelectorAll('.q-option').forEach(o => o.classList.remove('selected'));
        option.classList.add('selected');
      });
    });
  });

});

// === Answer Submission — MCQ ===
function submitMCQ(btn, optionsId) {
  const group = document.getElementById(optionsId);
  const selected = group.querySelector('.q-option.selected');
  const feedback = btn.closest('.question-card').querySelector('.answer-feedback');

  if (!selected) { alert('Please select an answer first.'); return; }

  const isCorrect = selected.getAttribute('data-correct') === 'true';

  // Lock all options
  group.querySelectorAll('.q-option').forEach(o => o.classList.add('locked'));

  // Highlight correct answer green
  group.querySelectorAll('.q-option').forEach(o => {
    if (o.getAttribute('data-correct') === 'true') o.classList.add('correct-answer');
  });

  // Explanations per question
  const explanations = {
    'q1-options': {
      correct: 'That\'s correct! The Ottoman Empire, along with the Safavid (Persia) and Mughal (India) empires, are known as the three Gunpowder Empires. They earned this name for their early and effective use of firearms and gunpowder technology to build vast territories during the 15th–18th centuries.',
      wrong: 'Not quite. The correct answer is B) The Ottoman Empire. The three Gunpowder Empires were the Ottoman, Safavid, and Mughal empires — named for their early adoption of firearms and gunpowder technology to expand their territories during the 15th–18th centuries.'
    },
    'q2-options': {
      correct: 'That\'s correct! Using the Power Rule: d/dx(3x⁴) = 12x³ and d/dx(−5x²) = −10x. The constant 7 drops off since the derivative of a constant is 0. So f\'(x) = 12x³ − 10x.',
      wrong: 'Not quite. The correct answer is A) f\'(x) = 12x³ − 10x. Using the Power Rule, bring the exponent down and subtract 1: d/dx(3x⁴) = 12x³ and d/dx(−5x²) = −10x. The constant 7 drops off since d/dx of a constant is 0.'
    },
    'q3-options': {
      correct: 'That\'s correct! Remember PEMDAS (order of operations) — multiplication comes before addition. So 2 × 5 = 10, then 8 + 10 = 18.',
      wrong: 'Not quite. The correct answer is B) 18. Remember PEMDAS (order of operations) — multiplication comes before addition. So 2 × 5 = 10 first, then 8 + 10 = 18. A common mistake is adding 8 + 2 first to get 50.'
    }
  };

  const info = explanations[optionsId];
  if (isCorrect) {
    selected.classList.add('correct-answer');
    feedback.className = 'answer-feedback show correct';
    feedback.innerHTML = '<strong>✓ Correct!</strong>' + info.correct;
  } else {
    selected.classList.add('wrong-answer');
    feedback.className = 'answer-feedback show wrong';
    feedback.innerHTML = '<strong>✗ Incorrect</strong>' + info.wrong;
  }

  // Disable button
  btn.disabled = true;
  btn.textContent = 'Submitted';
  btn.classList.remove('btn-primary');
  btn.classList.add('btn-secondary');
}

// === Answer Submission — Text (Short Response / FRQ) ===
function submitText(btn, textareaId, forceCorrect, explanation) {
  const textarea = document.getElementById(textareaId);
  const feedback = btn.closest('.question-card').querySelector('.answer-feedback');

  if (!textarea.value.trim()) { alert('Please write a response first.'); return; }

  textarea.setAttribute('readonly', true);
  textarea.style.opacity = '.7';

  feedback.className = 'answer-feedback show correct';
  feedback.innerHTML = '<strong>✓ Nice work!</strong>' + explanation;

  btn.disabled = true;
  btn.textContent = 'Submitted';
  btn.classList.remove('btn-primary');
  btn.classList.add('btn-secondary');
}

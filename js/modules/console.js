/**
 * Hidden Interactive Easter Egg: Developer Console
 * Toggle via ` (backtick), Ctrl+Shift+K, or the console buttons.
 * Does not interfere with normal typing or navigation.
 */
(function (global) {
  'use strict';

  const consoleEl = document.getElementById('dev-console');
  const outputEl = document.getElementById('console-output');
  const formEl = document.getElementById('console-form');
  const inputEl = document.getElementById('console-input');
  const closeBtn = document.getElementById('console-close');
  const navBtn = document.getElementById('nav-console-btn');
  const footerBtn = document.getElementById('footer-console-trigger');

  if (!consoleEl || !outputEl || !formEl || !inputEl) return;

  function appendLine(text, isCommand) {
    const line = document.createElement('div');
    if (isCommand) line.className = 'console-line--cmd';
    line.textContent = text;
    outputEl.appendChild(line);
    outputEl.scrollTop = outputEl.scrollHeight;
  }

  function toggleConsole(forceOpen) {
    const shouldOpen = typeof forceOpen === 'boolean' ? forceOpen : consoleEl.hidden;
    consoleEl.hidden = !shouldOpen;
    if (shouldOpen) {
      inputEl.focus();
    }
  }

  function runCommand(raw) {
    const cmd = raw.trim();
    if (!cmd) return;
    appendLine(`> ${cmd}`, true);

    const lower = cmd.toLowerCase();
    const data = global.PORTFOLIO_DATA;

    if (lower === 'help') {
      appendLine('Commands: whoami, projects, open <name>, skills, stats, craftify, igdc, clear, exit');
      return;
    }

    if (lower === 'whoami') {
      appendLine(`${data.profile.fullName} — ${data.profile.headlineRoles}`);
      appendLine(`${data.profile.educationSummary.degree} (${data.profile.educationSummary.university}, ${data.profile.educationSummary.graduationYear})`);
      return;
    }

    if (lower === 'projects') {
      data.projects.forEach((p) => {
        appendLine(`- ${p.title} [${p.engine}] (${p.genre})`);
      });
      appendLine('Tip: run "open tatya" or "open marbles" to inspect full project details.');
      return;
    }

    if (lower.startsWith('open ')) {
      const query = lower.replace('open ', '').trim();
      const match = data.projects.find(
        (p) => p.id === query || p.title.toLowerCase().includes(query)
      );
      if (match && typeof global.openPortfolioProject === 'function') {
        global.openPortfolioProject(match.id);
        appendLine(`Opened project explorer modal for ${match.title}.`);
      } else {
        appendLine(`Project "${query}" not found. Try: tatya, marbles, memories, egg-rise, kinda-hard, minecraft-mods.`);
      }
      return;
    }

    if (lower === 'skills') {
      data.skillCategories.forEach((cat) => {
        appendLine(`${cat.name}: ${cat.skills.map((s) => s.name).join(', ')}`);
      });
      return;
    }

    if (lower === 'stats') {
      appendLine(`Featured entries: ${data.projects.length} | Engines: Unity & Unreal Engine (+ Java Forge Modding)`);
      return;
    }

    if (lower === 'craftify') {
      const exp = data.experience[0];
      appendLine(`${exp.company} — ${exp.position} (${exp.startLabel} – ${exp.statusLabel})`);
      return;
    }

    if (lower === 'igdc') {
      appendLine('TATYA (Unity Horror, 5-member team) was showcased at IGDC!');
      return;
    }

    if (lower === 'clear') {
      outputEl.innerHTML = '';
      return;
    }

    if (lower === 'exit' || lower === 'quit') {
      toggleConsole(false);
      return;
    }

    appendLine(`Unknown command "${cmd}". Type "help" to list available commands.`);
  }

  formEl.addEventListener('submit', (e) => {
    e.preventDefault();
    runCommand(inputEl.value);
    inputEl.value = '';
  });

  if (closeBtn) closeBtn.addEventListener('click', () => toggleConsole(false));
  if (navBtn) navBtn.addEventListener('click', () => toggleConsole());
  if (footerBtn) footerBtn.addEventListener('click', () => toggleConsole());

  document.addEventListener('keydown', (e) => {
    const tag = document.activeElement ? document.activeElement.tagName : '';
    const isTypingField = tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT';

    if ((e.ctrlKey && e.shiftKey && e.key.toLowerCase() === 'k') || (e.key === '`' && !isTypingField)) {
      e.preventDefault();
      toggleConsole();
    }
  });
})(window);


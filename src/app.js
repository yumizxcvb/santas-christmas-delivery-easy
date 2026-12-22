/* =========================================================================
 * Santa's Christmas Delivery – Easy Version UI 控制器
 * ========================================================================= */

(function (ns) {
  const AUTO_ADVANCE_CORRECT_MS = 2300;
  const AUTO_ADVANCE_WRONG_MS = 2700;
  const LETTERS = ['A', 'B', 'C', 'D'];
  const CORRECT_TITLES = ['Correct!', 'Great Job!', 'Awesome!', 'Yay! Nice!'];
  const WRONG_TITLES = ['Oh No!', 'Try Again!', 'Oopsie!'];
  const CORRECT_MSGS = [
    '聖誕老人成功把禮物丟進煙囪，燈光亮起來囉！',
    '好棒喔！這戶人家收到超可愛的聖誕禮物啦！',
    '叮叮噹～答對了，聖誕老人給你大大的讚！'
  ];
  const WRONG_MSGS = [
    '哎呀！聖誕老人在雪屋頂滑了一跤，滾進雪堆啦！',
    '噗通！禮物不小心彈出煙囪，雪人在旁邊偷笑！'
  ];

  let session = null;
  let autoAdvance = true;
  let autoTimer = null;
  let lastHouseIndex = -1;
  let activeQuizLock = false;
  let lastResultInfo = null;

  const els = {};

  function $(id) {
    return document.getElementById(id);
  }

  function cacheElements() {
    els.screenStart = $('screen-start');
    els.screenVillage = $('screen-village');
    els.screenResult = $('screen-result');

    els.startSantaStage = $('start-santa-stage');
    els.resultSantaStage = $('result-santa-stage');

    els.btnStartGame = $('btn-start-game');
    els.btnHome = $('btn-home');
    els.btnAutoNext = $('btn-auto-next');
    els.autoNextLabel = $('auto-next-label');
    els.btnRestartVillage = $('btn-restart-village');
    els.btnNextHouse = $('btn-next-house');
    els.nextHouseNum = $('next-house-num');

    els.hudProgressText = $('hud-progress-text');
    els.hudProgressBar = $('hud-progress-bar');
    els.hudCorrect = $('hud-correct');
    els.hudWrong = $('hud-wrong');
    els.villageHeading = $('village-heading');
    els.villageSubheading = $('village-subheading');
    els.villageGrid = $('village-grid');

    els.quizModal = $('quiz-modal');
    els.quizHouseBadge = $('quiz-house-badge');
    els.quizTypeBadge = $('quiz-type-badge');
    els.quizProgressMini = $('quiz-progress-mini');
    els.quizSubHint = $('quiz-sub-hint');
    els.quizPromptText = $('quiz-prompt-text');
    els.quizVisual = $('quiz-visual');
    els.quizOptions = $('quiz-options');
    els.btnCloseQuiz = $('btn-close-quiz');

    els.deliveryOverlay = $('delivery-overlay');
    els.deliveryCard = $('delivery-card');
    els.deliveryConfetti = $('delivery-confetti');
    els.deliveryBadge = $('delivery-badge');
    els.deliveryMessage = $('delivery-message');
    els.deliveryStage = $('delivery-stage');
    els.deliveryAnswerBox = $('delivery-answer-box');
    els.deliveryCorrectText = $('delivery-correct-text');
    els.autoProgressWrap = $('auto-progress-wrap');
    els.autoProgressBar = $('auto-progress-bar');
    els.btnDeliveryMap = $('btn-delivery-map');
    els.btnDeliveryNext = $('btn-delivery-next');

    els.resultConfetti = $('result-confetti');
    els.resultStars = $('result-stars');
    els.resultSubtitle = $('result-subtitle');
    els.resultTotal = $('result-total');
    els.resultCorrect = $('result-correct');
    els.resultWrong = $('result-wrong');
    els.resultAccuracy = $('result-accuracy');
    els.resultTypeBars = $('result-type-bars');
    els.resultReviewSection = $('result-review-section');
    els.resultReviewList = $('result-review-list');
    els.btnPlayAgain = $('btn-play-again');
    els.btnViewVillage = $('btn-view-village');

    els.confirmModal = $('confirm-modal');
    els.btnConfirmCancel = $('btn-confirm-cancel');
    els.btnConfirmYes = $('btn-confirm-yes');

    els.soundBtns = [$('btn-sound-start'), $('btn-sound-village')].filter(Boolean);
  }

  function createAmbience() {
    const snowLayer = $('snow-layer');
    const starsLayer = $('stars-layer');

    const snowCount = window.innerWidth < 640 ? 26 : 44;
    for (let i = 0; i < snowCount; i++) {
      const flake = document.createElement('span');
      flake.className = 'snowflake-dot';
      const size = (Math.random() * 6 + 3).toFixed(1);
      flake.style.width = size + 'px';
      flake.style.height = size + 'px';
      flake.style.left = (Math.random() * 100).toFixed(2) + '%';
      flake.style.setProperty('--drift', ((Math.random() - 0.5) * 90).toFixed(0) + 'px');
      flake.style.animationDuration = (Math.random() * 8 + 7).toFixed(2) + 's';
      flake.style.animationDelay = (-Math.random() * 12).toFixed(2) + 's';
      snowLayer.appendChild(flake);
    }

    const starCount = window.innerWidth < 640 ? 12 : 20;
    for (let i = 0; i < starCount; i++) {
      const s = document.createElement('span');
      s.className = 'twinkle-star';
      s.textContent = i % 3 === 0 ? '✦' : '★';
      s.style.left = (Math.random() * 96 + 2).toFixed(2) + '%';
      s.style.top = (Math.random() * 44 + 2).toFixed(2) + '%';
      s.style.fontSize = (Math.random() * 8 + 9).toFixed(0) + 'px';
      s.style.animationDuration = (Math.random() * 2.5 + 1.8).toFixed(2) + 's';
      s.style.animationDelay = (-Math.random() * 3).toFixed(2) + 's';
      starsLayer.appendChild(s);
    }
  }

  function spawnConfetti(container, count) {
    container.innerHTML = '';
    const colors = ['#ff7a89', '#ffd166', '#57c5a5', '#74b9ff', '#ff9eb5', '#9b8df2', '#fff'];
    for (let i = 0; i < count; i++) {
      const piece = document.createElement('span');
      piece.className = 'confetti-piece';
      const w = Math.random() * 8 + 6;
      piece.style.width = w + 'px';
      piece.style.height = (w * 0.6 + 4) + 'px';
      piece.style.left = (Math.random() * 98) + '%';
      piece.style.background = colors[i % colors.length];
      piece.style.setProperty('--cx', ((Math.random() - 0.5) * 120).toFixed(0) + 'px');
      piece.style.setProperty('--cr', (Math.random() * 720 - 360).toFixed(0) + 'deg');
      piece.style.animationDuration = (Math.random() * 1.4 + 1.4).toFixed(2) + 's';
      piece.style.animationDelay = (Math.random() * 0.45).toFixed(2) + 's';
      container.appendChild(piece);
    }
  }

  function showScreen(name) {
    clearAutoTimer();
    els.quizModal.hidden = true;
    els.deliveryOverlay.hidden = true;
    els.confirmModal.hidden = true;

    els.screenStart.classList.toggle('active', name === 'start');
    els.screenVillage.classList.toggle('active', name === 'village');
    els.screenResult.classList.toggle('active', name === 'result');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  function updateSoundButtons() {
    const on = ns.Sound.isEnabled();
    els.soundBtns.forEach(function (btn) {
      const icon = btn.querySelector('.sound-icon');
      const label = btn.querySelector('.sound-label');
      if (icon) icon.textContent = on ? '🔊' : '🔇';
      if (label) label.textContent = on ? '音效開' : '音效關';
      btn.setAttribute('aria-pressed', String(on));
    });
  }

  function updateAutoToggleUI() {
    els.btnAutoNext.classList.toggle('toggle-on', autoAdvance);
    els.autoNextLabel.textContent = autoAdvance ? '自動下一題' : '手動選屋';
  }

  function clearAutoTimer() {
    if (autoTimer) {
      clearTimeout(autoTimer);
      autoTimer = null;
    }
  }

  function startNewGame() {
    ns.Sound.unlock();
    ns.Sound.playStart();
    session = ns.Engine.createSession();
    lastHouseIndex = -1;
    renderVillage();
    showScreen('village');
  }

  function renderVillage() {
    if (!session) return;

    const pct = Math.round((session.completedCount / session.total) * 100);
    els.hudProgressText.textContent = session.completedCount + ' / ' + session.total;
    els.hudProgressBar.style.width = pct + '%';
    els.hudCorrect.textContent = String(session.correctCount);
    els.hudWrong.textContent = String(session.wrongCount);

    const nextIdx = ns.Engine.getNextPendingHouseIndex(session, lastHouseIndex);
    if (nextIdx >= 0) {
      els.villageHeading.textContent = '🎄 點一戶人家，幫聖誕老人送禮物！';
      els.villageSubheading.textContent = '發光的那一戶是下一題喔！也可以自己選還沒送過禮物的房子。';
      els.nextHouseNum.textContent = String(nextIdx + 1);
      els.btnNextHouse.hidden = false;
      els.btnNextHouse.dataset.target = String(nextIdx);
    } else {
      els.villageHeading.textContent = '🎉 20 戶全部配送完成！Merry Christmas!';
      els.villageSubheading.textContent = '整個聖誕村莊都亮起來了，你超棒！';
      els.btnNextHouse.hidden = true;
    }

    els.villageGrid.innerHTML = '';
    session.houses.forEach(function (house, idx) {
      const tile = document.createElement('button');
      tile.type = 'button';
      tile.className = 'house-tile';
      tile.dataset.houseIndex = String(idx);

      let caption = '點我答題';
      let badge = '';

      if (house.status === 'delivered') {
        tile.classList.add('house-done', 'house-delivered');
        badge = '💡';
        caption = '已送達';
        tile.disabled = true;
      } else if (house.status === 'missed') {
        tile.classList.add('house-done', 'house-missed');
        badge = '❄️';
        caption = '已完成';
        tile.disabled = true;
      } else if (idx === nextIdx) {
        tile.classList.add('is-next');
        caption = '下一戶！';
      }

      tile.setAttribute(
        'aria-label',
        '第 ' + house.number + ' 戶人家，' + (house.status === 'pending' ? '尚未配送，點擊回答問題' : caption)
      );

      tile.innerHTML =
        (idx === nextIdx && house.status === 'pending'
          ? '<span class="house-next-sleigh" aria-hidden="true">🛷</span>'
          : '') +
        '<span class="house-number">' + house.number + '</span>' +
        (badge ? '<span class="house-status-badge" aria-hidden="true">' + badge + '</span>' : '') +
        '<div class="house-svg-wrap">' + ns.getVillageHouseSVG(idx, house.status) + '</div>' +
        '<span class="house-caption">' + caption + '</span>';

      if (house.status === 'pending') {
        tile.addEventListener('click', function () {
          openHouseQuiz(idx);
        });
      }

      els.villageGrid.appendChild(tile);
    });
  }

  function openHouseQuiz(houseIndex) {
    if (!session) return;
    const house = session.houses[houseIndex];
    if (!house || house.status !== 'pending') return;

    clearAutoTimer();
    ns.Sound.playClick();
    session.currentHouseIndex = houseIndex;
    lastHouseIndex = houseIndex;
    activeQuizLock = false;

    const q = house.question;
    const meta = ns.Engine.TYPE_META[q.type];

    els.quizHouseBadge.textContent = '🏠 第 ' + house.number + ' 戶';
    els.quizTypeBadge.textContent = meta.icon + ' ' + meta.label;
    els.quizTypeBadge.className = 'badge badge-type type-' + q.type;
    els.quizProgressMini.textContent = (session.completedCount + 1) + ' / ' + session.total;
    els.quizSubHint.textContent = q.promptZh || '';
    els.quizPromptText.textContent = q.prompt;

    if (q.type === 'picture') {
      const sil = ns.SILHOUETTES[q.imageKey] || '';
      els.quizVisual.innerHTML =
        '<div class="silhouette-box" aria-label="黑色剪影提示">' + sil + '</div>' +
        '<div class="word-card-tag">仔細看黑色剪影的形狀喔！</div>';
    } else {
      els.quizVisual.innerHTML =
        '<div class="word-card-big">' + escapeHtml(q.word || '') + '</div>' +
        '<button type="button" class="btn-speak" id="btn-speak-word">🔊 聽英文發音</button>';
      const speakBtn = $('btn-speak-word');
      if (speakBtn) {
        speakBtn.addEventListener('click', function () {
          ns.Sound.speakWord(q.word);
        });
      }
    }

    els.quizOptions.classList.remove('single-col');
    els.quizOptions.innerHTML = '';

    q.options.forEach(function (optText, idx) {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'option-btn';
      btn.dataset.idx = String(idx);
      btn.dataset.value = optText;
      btn.innerHTML =
        '<span class="option-letter">' + LETTERS[idx] + '</span>' +
        '<span class="option-text">' + escapeHtml(optText) + '</span>';

      btn.addEventListener('click', function () {
        handleAnswer(houseIndex, optText, btn);
      });
      els.quizOptions.appendChild(btn);
    });

    els.deliveryOverlay.hidden = true;
    els.quizModal.hidden = false;
  }

  function handleAnswer(houseIndex, chosenOption, clickedBtn) {
    if (activeQuizLock || !session) return;
    activeQuizLock = true;

    const result = ns.Engine.answerHouse(session, houseIndex, chosenOption);
    if (!result) return;
    lastResultInfo = result;

    const allBtns = els.quizOptions.querySelectorAll('.option-btn');
    allBtns.forEach(function (b) {
      b.disabled = true;
      const val = b.dataset.value;
      if (val === result.correctAnswer) {
        b.classList.add('opt-correct');
      } else if (b === clickedBtn && !result.isCorrect) {
        b.classList.add('opt-wrong');
      } else {
        b.classList.add('opt-dim');
      }
    });

    if (result.isCorrect) {
      ns.Sound.playCorrect();
    } else {
      ns.Sound.playWrong();
    }

    renderVillage();

    setTimeout(function () {
      els.quizModal.hidden = true;
      showDeliveryAnimation(result);
    }, 360);
  }

  function showDeliveryAnimation(result) {
    clearAutoTimer();
    const isCorrect = result.isCorrect;

    els.deliveryCard.classList.toggle('is-correct', isCorrect);
    els.deliveryCard.classList.toggle('is-wrong', !isCorrect);

    if (isCorrect) {
      els.deliveryBadge.textContent = CORRECT_TITLES[Math.floor(Math.random() * CORRECT_TITLES.length)];
      els.deliveryMessage.textContent = CORRECT_MSGS[Math.floor(Math.random() * CORRECT_MSGS.length)];
      els.deliveryStage.innerHTML = ns.getDeliverySuccessSVG(result.house.index);
      els.deliveryAnswerBox.hidden = true;
      spawnConfetti(els.deliveryConfetti, 28);
    } else {
      els.deliveryBadge.textContent = WRONG_TITLES[Math.floor(Math.random() * WRONG_TITLES.length)];
      els.deliveryMessage.textContent = WRONG_MSGS[(result.wrongVariant - 1) % WRONG_MSGS.length];
      els.deliveryStage.innerHTML = ns.getDeliveryWrongSVG(result.house.index, result.wrongVariant);
      els.deliveryCorrectText.textContent = result.correctAnswer;
      els.deliveryAnswerBox.hidden = false;
      els.deliveryConfetti.innerHTML = '';
    }

    els.btnDeliveryNext.textContent = result.isFinished ? '看過關畫面 🎉' : '下一題 ➜';
    els.deliveryOverlay.hidden = false;

    const delay = isCorrect ? AUTO_ADVANCE_CORRECT_MS : AUTO_ADVANCE_WRONG_MS;
    if (autoAdvance) {
      els.autoProgressWrap.hidden = false;
      els.autoProgressBar.style.animation = 'none';
      void els.autoProgressBar.offsetWidth;
      els.autoProgressBar.style.animation = 'autoCountdown ' + delay + 'ms linear forwards';
      autoTimer = setTimeout(function () {
        proceedAfterDelivery(result);
      }, delay);
    } else {
      els.autoProgressWrap.hidden = true;
    }
  }

  function proceedAfterDelivery(result) {
    clearAutoTimer();
    els.deliveryOverlay.hidden = true;

    if (!session) return;
    if (result && result.isFinished) {
      showResultScreen();
      return;
    }

    const nextIdx = ns.Engine.getNextPendingHouseIndex(session, lastHouseIndex);
    if (nextIdx >= 0 && autoAdvance) {
      openHouseQuiz(nextIdx);
    } else if (nextIdx < 0) {
      showResultScreen();
    } else {
      renderVillage();
    }
  }

  function showResultScreen() {
    if (!session) return;
    ns.Sound.playWin();
    const summary = ns.Engine.getSummary(session);

    els.resultStars.innerHTML = '';
    for (let i = 1; i <= 3; i++) {
      const s = document.createElement('span');
      s.className = 'star-big star-pop-' + i + (i > summary.stars ? ' star-off' : '');
      s.textContent = '⭐';
      els.resultStars.appendChild(s);
    }

    if (summary.stars === 3) {
      els.resultSubtitle.textContent = '太厲害了！你是超級聖誕小天使！';
    } else if (summary.stars === 2) {
      els.resultSubtitle.textContent = '表現很棒喔！聖誕老人好開心！';
    } else {
      els.resultSubtitle.textContent = '完成 20 戶啦！再玩一次會更厲害喔！';
    }

    els.resultTotal.textContent = summary.completed + ' / ' + summary.total;
    els.resultCorrect.textContent = String(summary.correct);
    els.resultWrong.textContent = String(summary.wrong);
    els.resultAccuracy.textContent = summary.accuracy + '%';

    els.resultTypeBars.innerHTML = '';
    Object.keys(ns.Engine.TYPE_META).forEach(function (typeKey) {
      const meta = ns.Engine.TYPE_META[typeKey];
      const st = summary.typeStats[typeKey] || { total: 0, correct: 0 };
      const pct = st.total > 0 ? Math.round((st.correct / st.total) * 100) : 0;

      const row = document.createElement('div');
      row.className = 'type-bar-row';
      row.innerHTML =
        '<span>' + meta.icon + ' ' + meta.shortLabel + '</span>' +
        '<div class="type-bar-track">' +
          '<div class="type-bar-fill" style="width:' + pct + '%; background:' + meta.color + ';"></div>' +
        '</div>' +
        '<span>' + st.correct + ' / ' + st.total + '</span>';
      els.resultTypeBars.appendChild(row);
    });

    if (summary.missedList.length > 0) {
      els.resultReviewSection.hidden = false;
      els.resultReviewList.innerHTML = '';
      summary.missedList.forEach(function (h) {
        const q = h.question;
        const promptLabel = q.word
          ? q.word
          : q.prompt + (q.zh ? '（' + q.zh + '）' : '');
        const li = document.createElement('li');
        li.className = 'review-item';
        li.innerHTML =
          '<span class="review-q">#' + h.number + ' ' + escapeHtml(promptLabel) + '</span>' +
          '<span class="review-ans">✓ ' + escapeHtml(q.answer) + '</span>';
        els.resultReviewList.appendChild(li);
      });
    } else {
      els.resultReviewSection.hidden = true;
    }

    showScreen('result');
    spawnConfetti(els.resultConfetti, 56);
  }

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function bindEvents() {
    els.btnStartGame.addEventListener('click', startNewGame);

    els.btnHome.addEventListener('click', function () {
      ns.Sound.playClick();
      showScreen('start');
    });

    els.soundBtns.forEach(function (btn) {
      btn.addEventListener('click', function () {
        ns.Sound.toggle();
        updateSoundButtons();
      });
    });

    els.btnAutoNext.addEventListener('click', function () {
      ns.Sound.playClick();
      autoAdvance = !autoAdvance;
      updateAutoToggleUI();
    });

    els.btnNextHouse.addEventListener('click', function () {
      const target = Number(els.btnNextHouse.dataset.target);
      if (!Number.isNaN(target)) openHouseQuiz(target);
    });

    els.btnCloseQuiz.addEventListener('click', function () {
      ns.Sound.playClick();
      els.quizModal.hidden = true;
    });

    els.btnDeliveryMap.addEventListener('click', function () {
      ns.Sound.playClick();
      clearAutoTimer();
      els.deliveryOverlay.hidden = true;
      if (lastResultInfo && lastResultInfo.isFinished) {
        showResultScreen();
      } else {
        renderVillage();
      }
    });

    els.btnDeliveryNext.addEventListener('click', function () {
      ns.Sound.playClick();
      if (!lastResultInfo) return;
      clearAutoTimer();
      els.deliveryOverlay.hidden = true;
      if (lastResultInfo.isFinished) {
        showResultScreen();
      } else {
        const nextIdx = ns.Engine.getNextPendingHouseIndex(session, lastHouseIndex);
        if (nextIdx >= 0) openHouseQuiz(nextIdx);
        else showResultScreen();
      }
    });

    els.btnRestartVillage.addEventListener('click', function () {
      ns.Sound.playClick();
      if (session && session.completedCount > 0 && session.completedCount < session.total) {
        els.confirmModal.hidden = false;
      } else {
        startNewGame();
      }
    });

    els.btnConfirmCancel.addEventListener('click', function () {
      ns.Sound.playClick();
      els.confirmModal.hidden = true;
    });

    els.btnConfirmYes.addEventListener('click', function () {
      els.confirmModal.hidden = true;
      startNewGame();
    });

    els.btnPlayAgain.addEventListener('click', startNewGame);

    els.btnViewVillage.addEventListener('click', function () {
      ns.Sound.playClick();
      renderVillage();
      showScreen('village');
    });

    window.addEventListener('keydown', function (e) {
      if (!els.quizModal.hidden && !activeQuizLock) {
        const keyMap = { '1': 0, '2': 1, '3': 2, '4': 3, a: 0, b: 1, c: 2, d: 3 };
        const idx = keyMap[e.key.toLowerCase()];
        if (typeof idx === 'number') {
          const btns = els.quizOptions.querySelectorAll('.option-btn');
          if (btns[idx]) btns[idx].click();
        } else if (e.key === 'Escape') {
          els.btnCloseQuiz.click();
        }
      } else if (!els.deliveryOverlay.hidden && (e.key === 'Enter' || e.key === ' ')) {
        e.preventDefault();
        els.btnDeliveryNext.click();
      }
    });
  }

  function init() {
    cacheElements();
    createAmbience();
    els.startSantaStage.innerHTML = ns.getStartHeroSVG();
    els.resultSantaStage.innerHTML = ns.getResultHeroSVG();
    updateSoundButtons();
    updateAutoToggleUI();
    bindEvents();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})(window.SantaGame);

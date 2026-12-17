/* Starts reveal.js for a whiteboard deck. Nothing here varies per deck:
   the slides, notes and copyright line are all in index.html. */
(function () {
  'use strict';

  var root = document.documentElement;
  var deck = window.Reveal;

  // Inside an iframe the keyboard drives the deck only while it has focus.
  var framed;
  try {
    framed = window.self !== window.top;
  } catch (e) {
    framed = true;
  }

  // ?notes=1 shows the talk track beside the slide (below it on a phone),
  // and with ?print-pdf&notes=1 a notes page follows every slide.
  var params = new URLSearchParams(window.location.search);
  var printing = /print-pdf/i.test(window.location.search);
  var hasNotes = !!document.querySelector('.reveal .slides aside.notes');
  var notesOn = hasNotes && /^(1|true|on|yes)$/i.test(params.get('notes') || '');

  // reveal's notes plugin reads any "notes" in the query string as an order
  // to open the speaker window at once, a pop-up the browser blocks. Hide the
  // parameter while reveal starts and put it back once it is running.
  var hiddenNotesParam = params.has('notes');
  if (hiddenNotesParam) {
    var p0 = new URLSearchParams(window.location.search);
    p0.delete('notes');
    var qs0 = p0.toString();
    window.history.replaceState(window.history.state, '',
      window.location.pathname + (qs0 ? '?' + qs0 : '') + window.location.hash);
  }
  function restoreNotesParam() {
    if (!hiddenNotesParam) {
      return;
    }
    hiddenNotesParam = false;
    var p = new URLSearchParams(window.location.search);
    p.set('notes', params.get('notes'));
    window.history.replaceState(window.history.state, '',
      window.location.pathname + '?' + p.toString() + window.location.hash);
  }

  function setNotes(on) {
    notesOn = on;
    var p = new URLSearchParams(window.location.search);
    if (on) {
      p.set('notes', '1');
    } else {
      p.delete('notes');
    }
    var qs = p.toString();
    window.history.replaceState(window.history.state, '',
      window.location.pathname + (qs ? '?' + qs : '') + window.location.hash);
    var button = document.querySelector('.reveal > .notes-toggle');
    if (button) {
      button.setAttribute('aria-pressed', on ? 'true' : 'false');
      button.title = on ? 'Hide the lecture notes' : 'Show the lecture notes';
    }
    deck.configure({ showNotes: on });
    deck.layout();
  }

  function setupToggle() {
    var button = document.querySelector('.reveal > .notes-toggle');
    var link = document.querySelector('.reveal > .notes-page');
    if (printing) {
      if (button) { button.remove(); }
      if (link) { link.remove(); }
      return;
    }
    if (!button) {
      return;
    }
    if (!hasNotes) {
      button.remove();
      return;
    }
    button.hidden = false;
    button.setAttribute('aria-pressed', notesOn ? 'true' : 'false');
    button.title = notesOn ? 'Hide the lecture notes' : 'Show the lecture notes';
    button.addEventListener('click', function (e) {
      e.preventDefault();
      setNotes(!notesOn);
      button.blur();
    });
  }

  // Printed notes pages carry the copyright line too.
  function stampNotes() {
    var line = document.querySelector('.reveal .slides .wb-copy');
    var pages = document.querySelectorAll('.reveal .speaker-notes-pdf[data-layout="separate-page"]');
    for (var i = 0; line && i < pages.length; i++) {
      if (!pages[i].querySelector('.wb-copy')) {
        pages[i].appendChild(line.cloneNode(true));
      }
    }
  }

  deck.on('ready', setupToggle);
  deck.on('pdf-ready', stampNotes);

  deck.initialize({
    width: 1280,
    height: 720,
    margin: 0,
    minScale: 0.05,
    maxScale: 4,
    center: false,
    hash: true,
    embedded: false,
    controls: true,
    controlsLayout: 'edges',
    controlsTutorial: false,
    progress: true,
    slideNumber: false,
    touch: true,
    keyboard: true,
    // A narrow screen must stay a slide deck, not turn into a scrolling page.
    scrollActivationWidth: null,
    keyboardCondition: framed ? 'focused' : null,
    transition: 'fade',
    transitionSpeed: 'fast',
    backgroundTransition: 'none',
    pdfSeparateFragments: false,
    pdfMaxPagesPerSlide: 1,
    showNotes: notesOn ? (printing ? 'separate-page' : true) : false,
    plugins: [window.RevealNotes]
  }).then(function () {
    restoreNotesParam();
    root.classList.add('wb-ready');
  });
})();

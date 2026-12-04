/* Blog list: topic chips and search. Without JavaScript every post simply shows. */
(function () {
  var tools = document.querySelector('.bl-tools');
  if (!tools) return;
  var items = document.querySelectorAll('.bl-page .bl-item');
  var chips = document.querySelectorAll('.bl-chip');
  var search = document.getElementById('blSearch');
  var count = document.getElementById('blCount');
  var empty = document.getElementById('blEmpty');
  var topic = '';
  tools.hidden = false;

  function apply() {
    var words = search.value.toLowerCase().split(/\s+/).filter(Boolean);
    var shown = 0;
    items.forEach(function (item) {
      var text = item.textContent.toLowerCase();
      var on = (!topic || item.dataset.topic === topic) && words.every(function (w) { return text.indexOf(w) > -1; });
      item.hidden = !on;
      if (on) shown++;
    });
    chips.forEach(function (c) { c.setAttribute('aria-pressed', String(c.dataset.topic === topic)); });
    count.textContent = shown + (shown === 1 ? ' post' : ' posts');
    empty.hidden = shown > 0;
  }

  chips.forEach(function (c) { c.addEventListener('click', function () { topic = c.dataset.topic; apply(); }); });
  search.addEventListener('input', apply);
  document.getElementById('blReset').addEventListener('click', function () { topic = ''; search.value = ''; apply(); search.focus(); });
  apply();
})();

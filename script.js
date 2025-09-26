$(document).ready(function () {
  const days = [
    { name: 'Monday', color: '#ffd6e8' },      // soft pink
    { name: 'Tuesday', color: '#fff0b3' },     // soft yellow
    { name: 'Wednesday', color: '#d1ffd6' },   // soft green
    { name: 'Thursday', color: '#cce0ff' },    // soft blue
    { name: 'Friday', color: '#e3ccff' },      // soft lavender
    { name: 'Saturday', color: '#ffdfc4' },    // soft peach
    { name: 'Sunday', color: '#ffe0f0' }       // soft rose
  ];

  // Build weekly cards
  days.forEach(day => {
    $('#week').append(`
      <div class="col-md-6">
        <div class="card">
          <div class="day-header" style="background-color: ${day.color};">${day.name}</div>
          <div class="task-list">
            <ul class="list-group mb-2" id="${day.name.toLowerCase()}-list"></ul>
            <div class="input-group">
              <input type="text" class="form-control task-input" placeholder="Add a task..." />
              <button class="btn btn-add add-task-btn">Add</button>
            </div>
          </div>
        </div>
      </div>
    `);
  });

  // Add Task
  $('#week').on('click', '.add-task-btn', function () {
    const input = $(this).closest('.input-group').find('.task-input');
    const taskText = input.val().trim();
    if (taskText) {
      const list = $(this).closest('.task-list').find('ul');
      list.append(`
        <li class="list-group-item d-flex justify-content-between align-items-center">
          <div>
            <input type="checkbox" class="task-checkbox" />
            <span class="task-text">${taskText}</span>
          </div>
          <button class="delete-btn">🗑️</button>
        </li>
      `);
      input.val('');
    }
  });

  // Mark Complete
  $('#week').on('change', '.task-checkbox', function () {
    $(this).siblings('.task-text').toggleClass('completed');
    if (this.checked) showCelebration();
  });

  // Delete Task
  $('#week').on('click', '.delete-btn', function () {
    $(this).closest('li').remove();
  });

  // Celebration Effect
  function showCelebration() {
    $('#bunting-container').removeClass('hide-bunting');
    $('.celebration-toast').toast({ delay: 2000 }).toast('show');
    setTimeout(() => { $('#bunting-container').addClass('hide-bunting'); }, 2500);
  }

  // Motivational Quotes
  const quotes = [
    `"The best way to get started is to quit talking and begin doing." – Walt Disney`,
    `"Don’t let yesterday take up too much of today." – Will Rogers`,
    `"It’s not whether you get knocked down, it’s whether you get up." – Vince Lombardi`,
    `"Your limitation—it’s only your imagination."`,
    `"Push yourself, because no one else is going to do it for you."`,
    `"Great things never come from comfort zones."`
  ];

  $('#new-quote').on('click', function () {
    const randomQuote = quotes[Math.floor(Math.random() * quotes.length)];
    $('#quote-text').text(randomQuote);
  });
});

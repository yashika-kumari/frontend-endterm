const toggleBtn = document.getElementById('themeToggle');
    const body = document.body;

    if (localStorage.getItem('theme') === 'dark') {
      body.classList.add('dark');
      toggleBtn.textContent = 'Light mode';
    }

    toggleBtn.addEventListener('click', function () {
      body.classList.toggle('dark');
      const isDark = body.classList.contains('dark');
      toggleBtn.textContent = isDark ? 'Light mode' : 'Dark mode';
      localStorage.setItem('theme', isDark ? 'dark' : 'light');
    });
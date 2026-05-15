document.addEventListener('DOMContentLoaded', () => {
    const journalBody = document.getElementById('journalBody');
    const loadMoreBtn = document.getElementById('loadMoreJournal');
    const filterModal = document.getElementById('journalFilterModal');
    const openFilterBtn = document.getElementById('openJournalFilters');
    const closeFilterBtn = document.getElementById('closeJournalFilters');
    const applyFiltersBtn = document.getElementById('applyJournalFilters');
    const clearFiltersBtn = document.getElementById('clearJournalFilters');

    let currentCount = 0;
    const step = 10;
    const totalRecords = 50; // Для демонстрации

    // Имитация данных
    const mockData = Array.from({ length: totalRecords }, (_, i) => ({
        date: `01.0${(i % 9) + 1}.2025 / 15.0${(i % 9) + 1}.2025`,
        user: i % 3 === 0 ? 'Усольцева Е.А.' : (i % 3 === 1 ? 'Иванов И.И.' : 'Петров П.П.'),
        name: i % 2 === 0 ? 'Веревка №1' : 'Карабин стальной',
        quantity: `${(i % 5) + 1}шт`,
        comment: 'УТЛ Баджейский'
    }));

    function renderRows(count) {
        const fragment = document.createDocumentFragment();
        const nextData = mockData.slice(currentCount, currentCount + count);
        
        nextData.forEach(item => {
            const row = document.createElement('tr');
            row.innerHTML = `
                <td>${item.date}</td>
                <td>${item.user}</td>
                <td>${item.name}</td>
                <td>${item.quantity}</td>
                <td>${item.comment}</td>
            `;
            fragment.appendChild(row);
        });

        journalBody.appendChild(fragment);
        currentCount += nextData.length;

        if (currentCount >= totalRecords) {
            loadMoreBtn.style.display = 'none';
        }
    }

    // Инициализация
    renderRows(step);

    // Загрузить еще
    loadMoreBtn.addEventListener('click', () => renderRows(step));

    // Модальное окно
    openFilterBtn.addEventListener('click', () => filterModal.classList.add('active'));
    closeFilterBtn.addEventListener('click', () => filterModal.classList.remove('active'));

    applyFiltersBtn.addEventListener('click', () => {
        // Здесь будет логика фильтрации
        filterModal.classList.remove('active');
        // Для демонстрации просто перерисуем (в реальности - фильтрация массива mockData)
        journalBody.innerHTML = '';
        currentCount = 0;
        renderRows(step);
        loadMoreBtn.style.display = 'block';
    });

    clearFiltersBtn.addEventListener('click', () => {
        document.getElementById('dateFrom').value = '';
        document.getElementById('dateTo').value = '';
        document.getElementById('userSelect').value = '';
    });

    // Закрытие по клику вне контента
    filterModal.addEventListener('click', (e) => {
        if (e.target === filterModal) filterModal.classList.remove('active');
    });
});

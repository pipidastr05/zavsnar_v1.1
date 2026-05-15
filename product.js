document.addEventListener('DOMContentLoaded', () => {
    // Логика модального окна количества (как в каталоге)
    const quantityModal = document.getElementById('quantityModal');
    const closeQuantityModal = document.getElementById('closeQuantityModal');
    const btnBuy = document.querySelector('.btn-buy');
    const addToRequestBtn = document.getElementById('addToRequestBtn');
    const okBtn = document.getElementById('okBtn');
    const quantityStep = document.getElementById('quantityStep');
    const successStep = document.getElementById('successStep');

    if (btnBuy) {
        btnBuy.addEventListener('click', () => {
            quantityModal.classList.add('active');
            quantityStep.style.display = 'block';
            successStep.style.display = 'none';
        });
    }

    [closeQuantityModal, okBtn].forEach(btn => {
        if (btn) {
            btn.addEventListener('click', () => {
                quantityModal.classList.remove('active');
            });
        }
    });

    if (addToRequestBtn) {
        addToRequestBtn.addEventListener('click', () => {
            quantityStep.style.display = 'none';
            successStep.style.display = 'block';
        });
    }

    // Логика модального окна истории
    const historyModal = document.getElementById('historyModal');
    const openHistoryBtn = document.getElementById('openHistoryModal');
    const closeHistoryBtn = document.getElementById('closeHistoryModal');
    const fullHistoryBody = document.getElementById('fullHistoryBody');
    const loadMoreBtn = document.getElementById('loadMoreBtn');

    let currentRecords = 0;
    const totalRecords = 23;
    const recordsPerPage = 10;

    const historyData = Array.from({ length: totalRecords }, (_, i) => ({
        date: `01.0${(i % 9) + 1}.2024 / 15.0${(i % 9) + 1}.2024`,
        user: i % 2 === 0 ? 'Усольцева Е.А.' : 'Иванов И.И.',
        comment: i % 3 === 0 ? 'УТЛ Баджейский' : 'Выход в пещеру'
    }));

    function renderHistory() {
        const nextRecords = historyData.slice(currentRecords, currentRecords + recordsPerPage);
        nextRecords.forEach(record => {
            const row = document.createElement('tr');
            row.innerHTML = `
                <td>${record.date}</td>
                <td>${record.user}</td>
                <td>${record.comment}</td>
            `;
            fullHistoryBody.appendChild(row);
        });
        currentRecords += nextRecords.length;

        if (currentRecords >= totalRecords) {
            loadMoreBtn.style.display = 'none';
        }
    }

    if (openHistoryBtn) {
        openHistoryBtn.addEventListener('click', () => {
            historyModal.classList.add('active');
            if (currentRecords === 0) {
                renderHistory();
            }
        });
    }

    if (closeHistoryBtn) {
        closeHistoryBtn.addEventListener('click', () => {
            historyModal.classList.remove('active');
        });
    }

    if (loadMoreBtn) {
        loadMoreBtn.addEventListener('click', renderHistory);
    }
});

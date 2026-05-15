document.addEventListener('DOMContentLoaded', () => {
    const requestList = document.getElementById('requestList');
    const commentInput = document.getElementById('commentInput');
    const reserveBtn = document.getElementById('reserveBtn');
    const deleteModal = document.getElementById('deleteModal');
    const successModal = document.getElementById('successModal');
    const confirmDeleteBtn = document.getElementById('confirmDelete');
    const cancelDeleteBtn = document.getElementById('cancelDelete');
    const closeSuccessBtn = document.getElementById('closeSuccess');

    let itemToDelete = null;

    // Логика счетчиков и удаления
    requestList.addEventListener('click', (e) => {
        const card = e.target.closest('.request-card');
        if (!card) return;

        const input = card.querySelector('.counter__input');
        const max = parseInt(card.dataset.max) || Infinity;
        
        if (e.target.classList.contains('plus-btn')) {
            const currentValue = parseInt(input.value);
            if (currentValue < max) {
                input.value = currentValue + 1;
            }
        } else if (e.target.classList.contains('minus-btn')) {            if (parseInt(input.value) > 1) {
                input.value = parseInt(input.value) - 1;
            }
        } else if (e.target.closest('.btn-delete')) {
            itemToDelete = card;
            deleteModal.classList.add('active');
        }
    });

    // Подтверждение удаления
    confirmDeleteBtn.addEventListener('click', () => {
        if (itemToDelete) {
            itemToDelete.remove();
            itemToDelete = null;
        }
        deleteModal.classList.remove('active');
    });

    cancelDeleteBtn.addEventListener('click', () => {
        itemToDelete = null;
        deleteModal.classList.remove('active');
    });

    // Валидация комментария
    commentInput.addEventListener('input', () => {
        const value = commentInput.value.trim();
        if (value.length > 0) {
            commentInput.classList.remove('error');
            reserveBtn.disabled = false;
        } else {
            commentInput.classList.add('error');
            reserveBtn.disabled = true;
        }
    });

    // Инициализация состояния при загрузке
    if (commentInput.value.trim() === '') {
        commentInput.classList.add('error');
    }

    // Отправка заявки
    reserveBtn.addEventListener('click', () => {
        if (!reserveBtn.disabled) {
            successModal.classList.add('active');
        }
    });

    closeSuccessBtn.addEventListener('click', () => {
        successModal.classList.remove('active');
    });
});

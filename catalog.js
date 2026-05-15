document.addEventListener('DOMContentLoaded', () => {
    const filterBtn = document.querySelector('.btn-filter');
    const modal = document.getElementById('filterModal');
    const closeBtn = document.getElementById('closeModal');
    const applyBtn = document.getElementById('applyFilters');
    const clearBtn = document.getElementById('clearFilters');
    
    const categoryItems = document.querySelectorAll('.category-item');
    const checkboxes = document.querySelectorAll('.checkbox-item input');

    // Открытие модального окна
    filterBtn.addEventListener('click', () => {
        modal.classList.add('active');
    }); 
    

    // Закрытие модального окна
    const closeModalFunc = () => {
        modal.classList.remove('active');
    };

    closeBtn.addEventListener('click', closeModalFunc);

    // Закрытие при клике вне контента модалки
    modal.addEventListener('click', (e) => {
        if (e.target === modal) {
            closeModalFunc();
        }
    });

    // Логика выбора категории (только одна)
    categoryItems.forEach(item => {
        item.addEventListener('click', () => {
            if (item.classList.contains('selected')) {
                item.classList.remove('selected');
            } else {
                categoryItems.forEach(i => i.classList.remove('selected'));
                item.classList.add('selected');
            }
        });
    });

    // Применить фильтры
    applyBtn.addEventListener('click', () => {
        // Здесь в будущем будет логика фильтрации
        closeModalFunc();
    });

    // Очистить фильтры
    clearBtn.addEventListener('click', () => {
        // Сброс категорий
        categoryItems.forEach(i => i.classList.remove('selected'));
        
        // Сброс чекбоксов
        checkboxes.forEach(checkbox => {
            checkbox.checked = false;
        });
    });

    // --- ЛОГИКА ОКНА КОЛИЧЕСТВА ---
    const quantityModal = document.getElementById('quantityModal');
    const closeQuantityBtn = document.getElementById('closeQuantityModal');
    const quantityInput = document.getElementById('quantityInput');
    const minusBtn = document.getElementById('minusBtn');
    const plusBtn = document.getElementById('plusBtn');
    const addToRequestBtn = document.getElementById('addToRequestBtn');
    const quantityError = document.getElementById('quantityError');
    const quantityStep = document.getElementById('quantityStep');
    const successStep = document.getElementById('successStep');
    const okBtn = document.getElementById('okBtn');
    const maxQtySpan = document.getElementById('maxQuantity');

    let maxAvailable = 10;

    // Открытие окна при нажатии на "В ЗАЯВКУ"
    document.querySelectorAll('.btn-buy').forEach(btn => {
        btn.addEventListener('click', () => {
            // Сброс состояния окна
            quantityInput.value = 1;
            quantityError.style.display = 'none';
            addToRequestBtn.disabled = false;
            quantityStep.style.display = 'block';
            successStep.style.display = 'none';
            
            // В реальном приложении здесь бы бралось значение из карточки
            maxAvailable = 10; 
            maxQtySpan.textContent = maxAvailable;

            quantityModal.classList.add('active');
        });
    });

    const validate = () => {
        const val = parseInt(quantityInput.value);
        if (isNaN(val) || val < 1 || val > maxAvailable) {
            quantityError.style.display = 'block';
            addToRequestBtn.disabled = true;
            return false;
        } else {
            quantityError.style.display = 'none';
            addToRequestBtn.disabled = false;
            return true;
        }
    };

    minusBtn.addEventListener('click', () => {
        let val = parseInt(quantityInput.value) || 0;
        if (val > 1) {
            quantityInput.value = val - 1;
            validate();
        }
    });

    plusBtn.addEventListener('click', () => {
        let val = parseInt(quantityInput.value) || 0;
        quantityInput.value = val + 1;
        validate();
    });

    quantityInput.addEventListener('input', validate);

    addToRequestBtn.addEventListener('click', () => {
        if (validate()) {
            quantityStep.style.display = 'none';
            successStep.style.display = 'block';
        }
    });

    const closeQtyModal = () => {
        quantityModal.classList.remove('active');
    };

    closeQuantityBtn.addEventListener('click', closeQtyModal);
    okBtn.addEventListener('click', closeQtyModal);
    
    quantityModal.addEventListener('click', (e) => {
        if (e.target === quantityModal) closeQtyModal();
    });
});

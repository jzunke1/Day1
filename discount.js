document.addEventListener("DOMContentLoaded", function () {
    document.getElementById('discount-row').addEventListener('click', function (e) {
        if (e.target.classList.contains('discount')) {
            e.preventDefault();
            document.getElementById('product').innerHTML = e.target.dataset['product'];
            document.getElementById('discount-title').innerHTML = e.target.dataset['discountTitle'];
            document.getElementById('discount-code').innerHTML = e.target.dataset['discountCode'];
            bootstrap.Toast.getOrCreateInstance(document.getElementById('liveToast')).show();
        }
    });

    document.addEventListener('keydown', function (event) {
        if (event.key === 'Escape') {
            var toastElement = document.getElementById('liveToast');
            var toastInstance = bootstrap.Toast.getOrCreateInstance(toastElement);
            toastInstance.hide();
        }
    });
});
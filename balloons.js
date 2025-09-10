document.addEventListener("DOMContentLoaded", function () {
    const elem = document.getElementById('dob');
    const datepicker = new Datepicker(elem, {
        // options
        autohide: true,
        format: 'MM-dd'
    });

    // uncheck all boxes by default (Firefox)
    document.querySelectorAll('.form-check-input').forEach(c => c.checked = false);
    // event listener for check/uncheck
    document.getElementById('checkbox-card').addEventListener('change', function (e) {
        if (e.target.classList.contains('form-check-input')) {
            const elem = document.getElementById(e.target.id + 'Img');
            elem.style.visibility = "visible";
            elem.classList.remove("animate__animated", "animate__bounceInDown", "animate__bounceOutUp");


            e.target.checked ?
                elem.classList.add("animate__animated", "animate__bounceInDown") :
                elem.classList.add("animate__animated", "animate__bounceOutUp");
        }
    });
    // random animation for Happy Birthday text
    const animations = [
        "animate__bounce",
        "animate__flash",
        "animate__pulse",
        "animate__rubberBand",
        "animate__shakeX",
        "animate__shakeY",
        "animate__headShake",
        "animate__swing",
        "animate__tada",
        "animate__wobble",
        "animate__jello",
        "animate__heartBeat"
    ];
    const randomAnimation = Math.floor(Math.random() * animations.length);
    document.querySelector('.greeting').classList.add(animations[randomAnimation]);

    // Toast if none of the balloons are selected when the form is submitted
    document.getElementById('submit').addEventListener('click', function () {
        const checks = document.querySelectorAll('.form-check-input');
        const anyChecked = Array.from(checks).some(c => c.checked);
        if (!anyChecked) {
            var toastElement = document.getElementById('liveToast');
            var toastInstance = bootstrap.Toast.getOrCreateInstance(toastElement);
            toastInstance.show();
        }
    });

    document.addEventListener('keydown', function (event) {
        if (event.key === 'Escape') {
            var toastElement = document.getElementById('liveToast');
            var toastInstance = bootstrap.Toast.getOrCreateInstance(toastElement);
            toastInstance.hide();
        }
    });

    // Unchecks all balloons when trash icon is clicked
    document.getElementById('remove-selection').addEventListener('click', function () {
        document.querySelectorAll('.form-check-input').forEach(c => c.checked = false);

        ['redImg', 'greenImg', 'blueImg'].forEach(function (id) {
            var img = document.getElementById(id);
            if (img) {
                img.style.visibility = 'hidden';
            }
        });
    });

    // Hovering the mouse over a checkbox label should change the color of the h1 element (Happy Birthday!) to the balloon color indicated in the label. Moving the mouse out of the label should reset the color.
    const colorMap = {
        red: 'red',
        green: 'green',
        blue: 'blue'
    };
    Object.keys(colorMap).forEach(function (color) {
        var label = document.querySelector('label[for="' + color + '"]');
        if (label) {
            label.addEventListener('mouseenter', function () {
                document.querySelector('h1.greeting').style.color = colorMap[color];
            });
            label.addEventListener('mouseleave', function () {
                document.querySelector('h1.greeting').style.color = '';
            });
        }
    });
});
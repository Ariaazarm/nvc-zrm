class LoginView {

    clearErrors() {

        document.querySelectorAll(".invalid-feedback").forEach(el => el.remove());

        document.querySelectorAll(".form-control").forEach(input => {

            input.classList.remove("is-invalid");

        });

    }

    showErrors(errors) {

        Object.keys(errors).forEach(key => {

            const input = document.getElementById(key);

            input.classList.add("is-invalid");

            const div = document.createElement("div");

            div.className = "invalid-feedback";

            div.style.display = "block";

            div.innerText = errors[key];

            input.after(div);

        });

    }

    success() {

        alert("ورود موفق");

    }

}
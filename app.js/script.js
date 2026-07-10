const view = new LoginView();

const controller =
    new LoginController(view);

document
    .getElementById("loginForm")
    .addEventListener("submit", function (e) {

        e.preventDefault();

        controller.submit();

    });
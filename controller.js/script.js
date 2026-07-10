class LoginController {

    constructor(view) {

        this.view = view;

    }

    submit() {

        const email =
            document.getElementById("email").value;

        const password =
            document.getElementById("password").value;

        const model =
            new LoginModel(email, password);

        this.view.clearErrors();

        const errors = model.validate();

        if (Object.keys(errors).length > 0) {

            this.view.showErrors(errors);

            return;

        }

        this.view.success();

    }

}
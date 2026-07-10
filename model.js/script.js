class LoginModel {

    constructor(email, password) {

        this.email = email;
        this.password = password;

    }

    validate() {

        const errors = {};

        if (this.email.trim() === "") {

            errors.email = "ایمیل الزامی است";

        }

        if (this.password.trim() === "") {

            errors.password = "رمز عبور الزامی است";

        }

        return errors;

    }

}
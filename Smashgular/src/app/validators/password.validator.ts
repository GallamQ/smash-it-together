// ! IMPORTS ! \\

import { AbstractControl, ValidationErrors, ValidatorFn } from "@angular/forms";





// ! EXPORTS ! \\

export function passwordValidator(): ValidatorFn {
    return (control: AbstractControl): ValidationErrors | null => {
        const value = control.value;

        if (!value) {
            return { required: 'Le mot de passe est requis !' };
        }

        const errors: ValidationErrors = {};

        if (value.length < 8) {
            errors['minlength'] = 'Le mot de passe doit contenir au moins 8 caractères !';
        }

        if (!/[A-Z]/.test(value)) {
            errors['uppercase'] = 'Le mot de passe doit contenir au moins une majuscule !';
        }

        if (!/[0-9]/.test(value)) {
            errors['number'] = 'Le mot de passe doit contenir au moins un chiffre !';
        }

        if (!/[@$!ù*?#&]/.test(value)) {
            errors['special'] = 'Le mot de passe doit contenir au moins un caractère spécial (@ $ ! ù * ? # &) !';
        }

        return Object.keys(errors).length > 0 ? errors : null;
    };
}
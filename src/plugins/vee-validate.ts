import * as yup from 'yup'

yup.setLocale({
  mixed: {
    required: 'Le champ est requis',
  },
  string: {
    email: 'Le champ doit être un email valide',
    min: 'Le champ doit faire au moins ${min} caractères',
  },
})

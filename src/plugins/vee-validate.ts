import * as yup from 'yup'

yup.setLocale({
  mixed: {
    required: 'Le champ est requis',
  },
  string: {
    email: 'eLe champ doit être un email valid',
    min: 'Le champ doit faire au moins ${min} caractères',
  },
})

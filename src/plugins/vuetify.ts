import { createVuetify } from 'vuetify'
import * as components from 'vuetify/components'
import * as directives from 'vuetify/directives'
import 'vuetify/styles'
import '@mdi/font/css/materialdesignicons.css'

const LightTheme: unknown = {
  dark: false,
  variables: {},
  colors: {
    primary: '#45152E',
    secondary: '#27201A',
    info: '#72B6E9',
    success: '#8FDC8D',
    accent: '#FC4B6C',
    warning: '#EC671C',
    error: '#E26161',

    // CUSTOM
    third: '#dddddd',
    fourth: '#3E667F',
    background: '#211E1E',
  },
}

export default createVuetify({
  components,
  directives,
  theme: {
    themes: {
      light: LightTheme,
    },
  },
  defaults: {
    VBtn: {
      color: 'fourth',
      rounded: 'xl',
      fontWeight: '500',
    },
    VIcon: {
      color: 'third',
    },
    VRow: {
      margin: 0,
    },
    VSelect: {
      variant: 'outlined',
    },
    VTextField: {
      variant: 'outlined',
    },
  },
})

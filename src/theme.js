import { createTheme } from '@mui/material/styles'

const theme = createTheme({
  colorSchemes: {
    light: {
      palette: {
        primary: { main: '#82512f' },
        background: {
          default: '#fbf6ed',
          paper: '#fbf6ed',
        },
        text: {
          primary: '#4b3828',
          secondary: '#332316',
        },
        divider: '#d8c5aa',
      },
    },
    dark: {
      palette: {
        primary: { main: '#d2a06b' },
        background: {
          default: '#21180f',
          paper: '#21180f',
        },
        text: {
          primary: '#e4d4bf',
          secondary: '#fff4e3',
        },
        divider: '#57432d',
      },
    },
  },
})

export default theme
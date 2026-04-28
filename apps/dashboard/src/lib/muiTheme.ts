import { createTheme } from '@mui/material/styles';
import type { Shadows } from '@mui/material/styles';

const noShadows = Array(25).fill('none') as Shadows;

export const theme = createTheme({
	palette: {
		primary: {
			main: '#191c1f', // rui-dark — color de acción principal (Primary Dark Pill)
			contrastText: '#ffffff',
		},
		secondary: {
			main: '#494fdf', // rui-blue — acento de marca
			contrastText: '#ffffff',
		},
		error: { main: '#e23b4a' }, // rui-danger
		warning: { main: '#ec7e00' }, // rui-warning
		success: { main: '#00a87e' }, // rui-teal
		info: { main: '#007bc2' }, // rui-light-blue
		text: {
			primary: '#191c1f', // rui-dark
			secondary: '#505a63', // rui-slate
			disabled: '#8d969e', // rui-cool-gray
		},
		background: {
			default: '#ffffff',
			paper: '#f4f4f4', // rui-surface
		},
		divider: '#c9c9cd', // rui-gray-tone
	},

	typography: {
		fontFamily: '"Inter", "Arial", sans-serif',

		// Headings — Urbanist weight 500, nunca bold (DESIGN.md §3)
		h1: {
			fontFamily: '"Urbanist", sans-serif',
			fontWeight: 500,
			fontSize: '5rem',
			lineHeight: 1,
			letterSpacing: '-0.05rem',
		}, // Display Hero 80px
		h2: {
			fontFamily: '"Urbanist", sans-serif',
			fontWeight: 500,
			fontSize: '3rem',
			lineHeight: 1.21,
			letterSpacing: '-0.03rem',
		}, // Section 48px
		h3: {
			fontFamily: '"Urbanist", sans-serif',
			fontWeight: 500,
			fontSize: '2.5rem',
			lineHeight: 1.2,
			letterSpacing: '-0.025rem',
		}, // Sub 40px
		h4: {
			fontFamily: '"Urbanist", sans-serif',
			fontWeight: 500,
			fontSize: '2rem',
			lineHeight: 1.19,
			letterSpacing: '-0.02rem',
		}, // Card title 32px
		h5: {
			fontFamily: '"Urbanist", sans-serif',
			fontWeight: 500,
			fontSize: '1.5rem',
			lineHeight: 1.33,
		}, // Feature 24px
		h6: {
			fontFamily: '"Urbanist", sans-serif',
			fontWeight: 500,
			fontSize: '1.25rem',
			lineHeight: 1.4,
		}, // Nav/UI 20px

		// Body — Inter (DESIGN.md §3)
		subtitle1: { fontSize: '1.125rem', lineHeight: 1.56, letterSpacing: '-0.005625rem' }, // Body Large 18px
		body1: { fontSize: '1rem', lineHeight: 1.5, letterSpacing: '0.015rem' }, // Body 16px
		body2: { fontSize: '1rem', lineHeight: 1.5, letterSpacing: '0.01rem', fontWeight: 600 }, // Body Semibold 16px
	},

	shape: {
		borderRadius: 12, // card-sm; botones sobreescriben a pill
	},

	shadows: noShadows,

	components: {
		MuiButton: {
			styleOverrides: {
				root: {
					borderRadius: '9999px',
					textTransform: 'none',
					fontFamily: '"Urbanist", sans-serif',
					fontWeight: 500,
					fontSize: '1.25rem', // nav/UI 20px
					lineHeight: 1.4,
					boxShadow: 'none',
					'&:hover': { opacity: 0.85, boxShadow: 'none' },
					'&:focus-visible': { outline: '0.125rem solid currentColor' },
				},
				// Primary Dark Pill — #191c1f bg, padding 14px 32px
				containedPrimary: {
					backgroundColor: '#191c1f',
					color: '#ffffff',
					padding: '14px 32px',
					'&:hover': { backgroundColor: '#191c1f' },
				},
				// Secondary Light Pill — #f4f4f4 bg, padding 14px 34px (DESIGN.md)
				containedSecondary: {
					backgroundColor: '#f4f4f4',
					color: '#000000',
					padding: '14px 34px',
					'&:hover': { backgroundColor: '#f4f4f4' },
				},
				// Outlined Pill — transparent, 2px solid #191c1f, padding 14px 32px
				outlined: {
					borderWidth: '2px',
					borderColor: '#191c1f',
					color: '#191c1f',
					padding: '14px 32px',
					'&:hover': { borderWidth: '2px', backgroundColor: 'transparent' },
				},
				// Ghost on Dark — rgba surface bg, 2px solid #f4f4f4, padding 14px 32px
				text: {
					backgroundColor: 'rgba(244, 244, 244, 0.1)',
					color: '#f4f4f4',
					border: '2px solid #f4f4f4',
					padding: '14px 32px',
					'&:hover': { backgroundColor: 'rgba(244, 244, 244, 0.1)' },
				},
			},
		},
		// Focus color — rui-blue (#494fdf) para estados interactivos de formulario
		MuiOutlinedInput: {
			styleOverrides: {
				root: {
					'&.Mui-focused .MuiOutlinedInput-notchedOutline': {
						borderColor: '#494fdf',
						borderWidth: '2px',
					},
				},
			},
		},
		MuiInputLabel: {
			styleOverrides: {
				root: {
					'&.Mui-focused': {
						color: '#494fdf',
					},
				},
			},
		},
		MuiAlert: {
			styleOverrides: {
				root: {
					borderRadius: '12px',
					boxShadow: 'none',
					fontFamily: '"Inter", "Arial", sans-serif',
					fontSize: '0.9375rem',
					fontWeight: 500,
				},
				// filled variants usan palette.success/error.main como bg — ya configurados arriba
				filledSuccess: { color: '#ffffff', '& .MuiAlert-icon': { color: '#ffffff' } },
				filledError: { color: '#ffffff', '& .MuiAlert-icon': { color: '#ffffff' } },
			},
		},
		MuiCard: {
			styleOverrides: {
				root: { borderRadius: '20px', boxShadow: 'none' },
			},
		},
		MuiPaper: {
			styleOverrides: {
				root: { boxShadow: 'none' },
			},
		},
	},
});

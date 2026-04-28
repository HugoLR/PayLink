import js from '@eslint/js';
import tseslint from 'typescript-eslint';
import reactHooks from 'eslint-plugin-react-hooks';
import prettier from 'eslint-config-prettier';

export default tseslint.config(
	{
		ignores: ['**/dist/**', '**/node_modules/**', '**/.angular/**', 'eslint.config.mjs'],
	},

	js.configs.recommended,
	...tseslint.configs.recommended,
	prettier,

	// Reglas globales
	{
		rules: {
			'@typescript-eslint/no-unused-vars': [
				'warn',
				{ argsIgnorePattern: '^_', varsIgnorePattern: '^_' },
			],
			'@typescript-eslint/no-explicit-any': 'warn',
			'@typescript-eslint/consistent-type-imports': 'error',
			'no-console': ['warn', { allow: ['warn', 'error'] }],
			eqeqeq: ['error', 'always'],
		},
	},

	// Dashboard — React hooks
	{
		files: ['apps/dashboard/**/*.{ts,tsx}'],
		plugins: {
			'react-hooks': reactHooks,
		},
		rules: {
			...reactHooks.configs.recommended.rules,
		},
	},

	// API — console permitido en backend
	{
		files: ['apps/api/**/*.ts'],
		rules: {
			'no-console': 'off',
		},
	}
);

import tseslint from 'typescript-eslint';

export default tseslint.config(
    {
        ignores: [
            'node_modules/**',
            'vendor/**',
            'public/assets/js/**',
            'coverage/**'
        ]
    },
    ...tseslint.configs.recommended,
    {
        files: ['frontend/src/ts/**/*.ts'],
        rules: {
            '@typescript-eslint/no-explicit-any': 'error',
            '@typescript-eslint/consistent-type-imports': 'error'
        }
    }
);

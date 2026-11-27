module.exports = {
    preset: 'ts-jest',
    testEnvironment: 'node',
    roots: ['<rootDir>/tests/js'],
    testMatch: ['**/*.test.ts'],
    collectCoverageFrom: [
        'frontend/src/ts/**/*.ts',
        '!frontend/src/ts/**/*.d.ts'
    ],
    coverageDirectory: 'coverage',
    clearMocks: true
};

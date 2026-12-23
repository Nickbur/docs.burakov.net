import { defineConfig } from 'vitest/config';

// The docs are Mintlify pages with no code of their own: Vitest covers only the copy check script.
export default defineConfig({
    test: {
        environment: 'node',
        include: ['scripts/**/*.test.mjs'],
        coverage: {
            enabled: true,
            provider: 'v8',
            include: ['scripts/unslop-check.mjs'],
            reporter: ['text-summary'],
            // `build` fails below these.
            thresholds: {
                // Each file on its own as well: a new script without tests fails `build` instead of hiding in the total.
                perFile: { lines: 80, statements: 80, functions: 80, branches: 80 },
                lines: 80,
                statements: 80,
                functions: 80,
                branches: 80,
            },
        },
    },
});

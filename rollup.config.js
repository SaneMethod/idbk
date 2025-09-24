import { nodeResolve } from '@rollup/plugin-node-resolve';
import terser from '@rollup/plugin-terser';

export default [
    {
        input: 'index.js',
        output: {
            file: 'dist/idbk.js',
            format: 'esm'
        },
        plugins: [
            nodeResolve()
        ],
    },
    {
        input:'index.js',
        output: {
            file:'dist/idbk.min.js',
            format:'esm'
        },
        plugins:[
            nodeResolve(),
            terser()
        ]
    },
];

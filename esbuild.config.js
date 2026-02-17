/**
 * esbuild Configuration for Wedding Invitation Website
 * Bundles and optimizes all JavaScript modules for production use
 */

const fs = require('fs');
const path = require('path');

const isProduction = process.env.NODE_ENV === 'production';
const isDevelopment = !isProduction;

/**
 * Main esbuild configuration
 */
const config = {
    entryPoints: ['./js/guest.js'],
    bundle: true,
    outdir: './dist',
    minify: isProduction,
    sourcemap: isDevelopment,
    target: ['es2020'],
    format: 'esm',
    splitting: false,
    logLevel: 'info',
    color: true,
    treeShaking: true,
    loader: {
        '.webp': 'file',
        '.png': 'file',
        '.jpg': 'file',
        '.mp3': 'file',
        '.svg': 'file'
    },
    define: {
        'process.env.NODE_ENV': JSON.stringify(isProduction ? 'production' : 'development')
    }
};

module.exports = config;

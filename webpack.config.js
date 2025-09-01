const path = require('path');
const HtmlPlugin = require('html-webpack-plugin');
const CssPlugin = require('mini-css-extract-plugin');
const CssMinimizerPlugin = require('css-minimizer-webpack-plugin');
const TerserPlugin = require('terser-webpack-plugin');

module.exports = {
    entry: './src/index.js',

    output: {
        path: path.resolve(__dirname, 'build'),
        filename: 'bundle[fullhash].js',
        clean: true, 
    },

    mode: 'production',

    optimization: {
        minimize: true, 
        minimizer: [
            new TerserPlugin(), 
            new CssMinimizerPlugin(), 
        ],
    },

    plugins: [
        new HtmlPlugin({
            template: './src/index.html'
        }),
        new CssPlugin({
            filename: 'style[fullhash].css'
        }),
    ],

    module: {
        rules: [
            {
                test: /\.js$/,
                use: {
                    loader: 'babel-loader'
                }
            },
            {
                test: /\.s?css$/, 
                use: [
                    CssPlugin.loader, 
                    'css-loader',     
                    'sass-loader'     
                ],
            },
        ]
    },

    devServer: {
        port: 5000,
        static: {
            directory: path.join(__dirname, 'build')
        },
        devMiddleware: {
            writeToDisk: true
        },
        open: true
    }
}

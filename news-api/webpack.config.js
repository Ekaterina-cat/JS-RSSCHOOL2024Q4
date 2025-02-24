import * as path from 'path';
import { merge } from 'webpack-merge';
import * as HtmlWebpackPlugin from 'html-webpack-plugin';
import { CleanWebpackPlugin } from 'clean-webpack-plugin';
import * as DotenvWebpackPlugin from 'dotenv-webpack';
import * as ESLintPlugin from 'eslint-webpack-plugin';
import * as CopyWebpackPlugin from 'copy-webpack-plugin';

const baseConfig = {
    entry: path.resolve(__dirname, './src/index.js'),
    mode: 'development',
    module: {
        rules: [
            {
                test: /\.css$/i,
                use: ['style-loader', 'css-loader'],
            },
            { test: /\.ts$/i, use: 'ts-loader' },
            {
                test: /\.(png|svg|jpg|jpeg|gif)$/i,
                type: 'asset/resource',
            },
        ],
    },
    resolve: {
        extensions: ['.js', '.ts'],
    },
    output: {
        filename: 'index.js',
        path: path.resolve(__dirname, './dist'),
        assetModuleFilename: 'assets/[hash][ext]',
    },
    plugins: [
        new DotenvWebpackPlugin(),
        new HtmlWebpackPlugin({
            template: path.resolve(__dirname, './src/index.html'),
            filename: 'index.html',
        }),
        new CleanWebpackPlugin(),
        new ESLintPlugin({ extensions: 'ts' }),
        new CopyWebpackPlugin({
            patterns: [
                {
                    from: path.relative(__dirname, './src/assets'),
                    to: path.relative(__dirname, './assets'),
                },
            ],
        }),
    ],
};

module.exports = ({ mode }) => {
    const isProductionMode = mode === 'prod';
    const envConfig = isProductionMode ? import('./webpack.prod.config') : import('./webpack.dev.config');

    return merge(baseConfig, envConfig);
};

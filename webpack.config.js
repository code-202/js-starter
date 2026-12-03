import path from 'node:path'
import { CleanWebpackPlugin } from 'clean-webpack-plugin';
import MiniCssExtractPlugin from 'mini-css-extract-plugin';
import CssMinimizerPlugin from 'css-minimizer-webpack-plugin';

const __dirname = import.meta.dirname

export default {
    mode: 'production',

    entry: {
        app: './src/js/starter.ts',
    },

    output: {
        // options related to how webpack emits results
        path: path.resolve(__dirname, "public/dist"), // string
        filename: '[name].js',
        libraryTarget: "umd", // universal module definition
        publicPath: '/dist/'
    },

    optimization: {
        minimizer: [
            // Keep webpack's default JS minimizer (Terser) in production
            '...',
            new CssMinimizerPlugin(),
        ],
    },

    // Enable sourcemaps for debugging webpack's output.
    devtool: "source-map",

    resolve: {
        // Add '.ts' and '.tsx' as resolvable extensions.
        extensions: [".ts", ".tsx", ".js"]
    },

    module: {
        rules: [
            {
                test: /\.ts(x?)$/,
                exclude: /node_modules/,
                use: [
                    {
                        loader: 'ts-loader',
                        options: { silent: true }
                    }
                ]
            },
            // All output '.js' files will have any sourcemaps re-processed by 'source-map-loader'.
            {
                enforce: "pre",
                test: /\.js$/,
                loader: "source-map-loader"
            },
            {
                test: /\.css$/i,
                use: [
                    MiniCssExtractPlugin.loader,
                    // Translates CSS into CommonJS
                    { loader: 'css-loader', options: { url: false, sourceMap: true } },
                    // Runs Tailwind (and other PostCSS plugins) on the CSS
                    {
                        loader: 'postcss-loader',
                        options: {
                            postcssOptions: {
                                plugins: ['@tailwindcss/postcss'],
                            },
                        },
                    }
                ],
            }
        ]
    },

    // When importing a module whose path matches one of the following, just
    // assume a corresponding global variable exists and use that instead.
    // This is important because it allows us to avoid bundling all of our
    // dependencies, which allows browsers to cache those libraries between builds.

    plugins: [
        new MiniCssExtractPlugin({
            filename: "[name].css",
            chunkFilename: "[id].css"
        }),
        new CleanWebpackPlugin(),
    ]
};

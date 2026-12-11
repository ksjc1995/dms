const path = require("path");

const fs = require("fs");

const INDEX_HTML = path.resolve(__dirname, "client", "index.html");

// Emits index.html into the output, so the build and the dev server both serve it
class EmitIndexHtmlPlugin {
  apply(compiler) {
    const { Compilation, sources } = compiler.webpack;
    compiler.hooks.thisCompilation.tap("EmitIndexHtmlPlugin", compilation => {
      compilation.fileDependencies.add(INDEX_HTML);
      compilation.hooks.processAssets.tap(
        {
          name: "EmitIndexHtmlPlugin",
          stage: Compilation.PROCESS_ASSETS_STAGE_ADDITIONAL
        },
        () =>
          compilation.emitAsset(
            "index.html",
            new sources.RawSource(fs.readFileSync(INDEX_HTML))
          )
      );
    });
  }
}

module.exports = env => {
  return {
    mode: "development",

    /*  
      Entry point for webpack to build internal dependency graph
      There can be multiple entry points 
      Format : [name]: [path] 
    */

    entry: {
      app: "./client/index.js"
    },

    /*
      Webpack Plugins
    */
    plugins: [new EmitIndexHtmlPlugin()],
    output: {
      filename: "[name].bundle.js",
      path: path.resolve(__dirname, "dist"),
      publicPath:'/',
      clean: true
    },
    module: {
      rules: [
        {
          test: /\.css$/,
          use: ["style-loader", "css-loader"]
        },
        {
          test: /\.js|jsx$/,
          exclude: /node_modules/,
          loader: "babel-loader"
        },
        {
          test: /\.(png|svg|jpg|gif)$/,
          type: "asset/resource"
        },
        {
          test: /\.(woff|woff2|eot|ttf|otf)$/,
          type: "asset/resource"
        }
      ]
    },
    // see error messages in source file not bunled file
    devtool: "inline-source-map",

    // Serving dist with webpack dev server
    devServer: {
      open: true,
      historyApiFallback: true,
    }
  };
};

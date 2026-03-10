module.exports = {
  entry: './js/list.js',
  output: { path: './js/dist', filename: 'bundle.js' },
  externals: {
    // require("jquery") is external and available
    //  on the global var jQuery
    "jquery": "jQuery",
    "react": "React",
    "react-dom": "ReactDOM",
    "drupal": "Drupal"
  },
  module: {
    loaders: [
      {
        include: /\.json$/, 
        loaders: ["json-loader"]
      },
      {
        test: /.jsx?$/,
        loader: 'babel-loader',
        exclude: /node_modules/,
        query: {
          presets: ['es2015', 'react', 'stage-2']
        }
      }
    ]
  },
  resolve: {
    extensions: ['', '.json', '.jsx', '.js']
  }
};

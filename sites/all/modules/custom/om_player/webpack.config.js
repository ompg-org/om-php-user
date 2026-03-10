module.exports = {
  entry: './js/clickable_agendas.js',
  output: { path: './js/dist', filename: 'bundle.js' },
  externals: {
    // require("jquery") is external and available
    //  on the global var jQuery
    "jquery": "jQuery",
    "react": "React",
    "react-dom": "ReactDOM",
    "flux": "Flux",
    "drupal": "Drupal"
  },
  module: {
    loaders: [
      {
        test: /.jsx?$/,
        loader: 'babel-loader',
        exclude: /node_modules/,
        query: {
          presets: ['es2015', 'react']
        }
      }
    ]
  },
};

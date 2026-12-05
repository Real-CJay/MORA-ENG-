export const externalReactRollup = {
  external: ['react', 'react-dom', 'react-dom/client', 'react/jsx-runtime'],
  output: {
    globals: {
      'react': 'MoraReactRuntime.React',
      'react-dom': 'MoraReactRuntime.ReactDOM',
      'react-dom/client': 'MoraReactRuntime.ReactDOMClient',
      'react/jsx-runtime': 'MoraReactRuntime.ReactJSXRuntime'
    }
  }
};

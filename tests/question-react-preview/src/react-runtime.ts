import * as ReactNS from 'react';
import * as ReactDOMNS from 'react-dom';
import * as ReactDOMClientNS from 'react-dom/client';
import * as ReactJSXRuntimeNS from 'react/jsx-runtime';

const withDefault = <T extends object>(mod: T) =>
  Object.freeze(Object.assign({}, mod, { default: (mod as { default?: T }).default ?? mod }));

Object.assign(window, {
  MoraReactRuntime: Object.freeze({
    React: withDefault(ReactNS),
    ReactDOM: withDefault(ReactDOMNS),
    ReactDOMClient: withDefault(ReactDOMClientNS),
    ReactJSXRuntime: withDefault(ReactJSXRuntimeNS)
  })
});

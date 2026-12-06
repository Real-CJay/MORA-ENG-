import type { ComponentType } from 'react';

export type PlaygroundReveal = 'setup-only' | 'explore';

export type PlaygroundPlacement = 'body' | 'explanation' | 'stimulus' | 'option' | 'sandbox';

export type PlaygroundDomain =
  | 'core'
  | 'mechanics'
  | 'math'
  | 'materials'
  | 'fluids'
  | 'electrical'
  | 'cs';

export interface PlaygroundContext {
  placement: PlaygroundPlacement;
  reveal: PlaygroundReveal;
}

export interface PlaygroundDefinition<TConfig = Record<string, any>> {
  kind: string;
  title: string;
  domain: PlaygroundDomain;
  summary?: string;
  defaultReveal?: {
    prompt: PlaygroundReveal;
    explanation: PlaygroundReveal;
  };
  validate: (raw: unknown, ctx?: PlaygroundContext) => TConfig;
  Component: ComponentType<TConfig & { reveal?: PlaygroundReveal; placement?: PlaygroundPlacement }>;
}

export interface PlaygroundMountSpec {
  kind: string;
  config?: unknown;
  placement?: PlaygroundPlacement;
  reveal?: PlaygroundReveal;
}

export interface PlaygroundCatalogItem {
  kind: string;
  domain: PlaygroundDomain;
  loaded: boolean;
  title?: string;
  summary?: string;
}

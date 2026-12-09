import React from 'react';

export type SlideSectionId = 'overview' | 'architecture' | 'security' | 'demo' | 'results';

export interface SlideDefinition {
  pageNumber: number;
  section: SlideSectionId;
  sectionLabel: string;
  shortTitle: string;
  theme: 'dark' | 'light';
  component: React.ComponentType;
}

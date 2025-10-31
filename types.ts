
import React from 'react';

export interface Service {
  icon: React.ReactNode;
  title: string;
  subServices: string[];
}

export interface Project {
  imageUrl: string;
  category: string;
  title: string;
  description: string;
}
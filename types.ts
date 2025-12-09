import React from 'react';

export interface NavItem {
  label: string;
  href: string;
}

export interface Project {
  id: number;
  title: string;
  category: string;
  description: string;
  image: string;
}

export interface Service {
  id: number;
  title: string;
  icon: React.ReactNode;
  description: string;
}

export interface NavProps {
  onNavigate: (page: 'main' | 'idols' | 'redflags' | 'content') => void;
  currentPage: 'main' | 'idols' | 'redflags' | 'content';
}

export interface HomeProps {
  onNavigate: (page: 'main' | 'idols' | 'redflags' | 'content') => void;
}
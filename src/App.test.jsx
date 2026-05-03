import { render, screen } from '@testing-library/react';
import { describe, it, expect } from 'vitest';
import App from './App';

describe('App Component', () => {
  it('renders the navbar with correct title', () => {
    render(<App />);
    const titleElements = screen.getAllByText(/DemocraLearn/i);
    expect(titleElements.length).toBeGreaterThan(0);
  });

  it('renders the Hero section', () => {
    render(<App />);
    const heroHeading = screen.getByText(/Empowering Voices Through/i);
    expect(heroHeading).not.toBeNull();
  });

  it('renders FAQ section', () => {
    render(<App />);
    const faqHeading = screen.getByText(/Frequently Asked Questions/i);
    expect(faqHeading).not.toBeNull();
  });
});

import { render, screen } from '@testing-library/react';
import { expect, test } from 'vitest';
import { AuthLayout } from './AuthLayout';

test('renders the supplied form content', () => {
  render(<AuthLayout bannerSrc="/banner.png" bannerAlt="Banner"><button>Submit form</button></AuthLayout>);
  expect(screen.getByRole('button', { name: 'Submit form' })).toBeVisible();
});

test('uses the banner supplied by the page', () => {
  render(<AuthLayout bannerSrc="/custom-banner.png" bannerAlt="Custom banner">Form</AuthLayout>);
  expect(screen.getByRole('img', { name: 'Custom banner' })).toHaveAttribute('src', '/custom-banner.png');
});

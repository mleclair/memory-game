import { fireEvent, render, screen } from '@testing-library/react';
import { expect, test } from 'vitest';
import App from './App';

test('shows the game picker before starting a game', () => {
  render(<App />);

  expect(screen.getByRole('heading', { name: 'Remember' })).toBeInTheDocument();
  expect(screen.getByRole('button', { name: 'Penguin' })).toBeInTheDocument();
  expect(screen.getByRole('button', { name: 'Forgotten' })).toBeInTheDocument();
  expect(screen.queryByRole('option', { name: 'Penguin' })).not.toBeInTheDocument();
});

test('starts the selected game from the picker', async () => {
  render(<App />);

  fireEvent.click(screen.getByRole('button', { name: 'Penguin' }));

  expect(screen.getByRole('option', { name: 'Penguin' })).toBeInTheDocument();
  expect(screen.queryByRole('heading', { name: 'Remember' })).not.toBeInTheDocument();
  expect(screen.queryByRole('button', { name: 'Back to game selection' })).not.toBeInTheDocument();

  fireEvent.click(screen.getByText('Total Pairs'));
  const backButton = screen.getByRole('button', { name: 'Back to game selection' });
  fireEvent.click(backButton);

  expect(await screen.findByRole('heading', { name: 'Remember' })).toBeInTheDocument();
});

test('browser back returns to the game picker', async () => {
  render(<App />);

  fireEvent.click(screen.getByRole('button', { name: 'Penguin' }));
  expect(screen.getByRole('option', { name: 'Penguin' })).toBeInTheDocument();

  window.history.back();

  expect(await screen.findByRole('heading', { name: 'Remember' })).toBeInTheDocument();
});

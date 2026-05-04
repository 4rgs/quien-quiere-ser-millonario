import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import EntryScreen from '../components/EntryScreen';

describe('EntryScreen', () => {
  it('should render title', () => {
    render(<EntryScreen onStartGame={vi.fn()} />);
    expect(screen.getByText(/¿QUIÉN QUIERE SER MILLONARIO?/i)).toBeInTheDocument();
  });

  it('should disable button when input is empty', () => {
    render(<EntryScreen onStartGame={vi.fn()} />);
    const button = screen.getByRole('button', { name: /comenzar/i });
    expect(button).toBeDisabled();
  });

  it('should enable button when typing name', () => {
    render(<EntryScreen onStartGame={vi.fn()} />);
    const input = screen.getByLabelText(/ingresa tu nombre/i);
    fireEvent.change(input, { target: { value: 'Juan' } });
    const button = screen.getByRole('button', { name: /comenzar/i });
    expect(button).not.toBeDisabled();
  });

  it('should call onStartGame with player name', () => {
    const mockStart = vi.fn();
    render(<EntryScreen onStartGame={mockStart} />);
    const input = screen.getByLabelText(/ingresa tu nombre/i);
    fireEvent.change(input, { target: { value: 'Juan' } });
    const button = screen.getByRole('button', { name: /comenzar/i });
    fireEvent.click(button);
    expect(mockStart).toHaveBeenCalledWith('Juan');
  });
});

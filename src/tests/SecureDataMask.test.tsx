import { render, screen, act } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import SecureDataMask from '../components/SecureDataMask';

const mockProps = {
  value: '1234-5678-9012',
  maskedValue: 'XXXX-XXXX-9012',
  label: 'Aadhaar number',
};

describe('SecureDataMask', () => {
  beforeEach(() => {
    jest.useFakeTimers();
  });

  afterEach(() => {
    act(() => {
      jest.runOnlyPendingTimers();
    });
    jest.useRealTimers();
  });

  it('renders the masked value by default', () => {
    render(<SecureDataMask {...mockProps} />);

    expect(screen.getByTestId('masked-value')).toHaveTextContent('XXXX-XXXX-9012');
    expect(screen.queryByText('1234-5678-9012')).not.toBeInTheDocument();
  });

  it('shows the reveal button with correct aria attributes', () => {
    render(<SecureDataMask {...mockProps} />);

    const button = screen.getByRole('button', { name: /reveal aadhaar number/i });
    expect(button).toHaveAttribute('aria-pressed', 'false');
    expect(button).toHaveTextContent('Tap to Reveal');
  });

  it('reveals the full value when clicking the button', () => {
    render(<SecureDataMask {...mockProps} />);

    const button = screen.getByRole('button', { name: /reveal aadhaar number/i });
    userEvent.click(button);

    expect(screen.getByTestId('masked-value')).toHaveTextContent('1234-5678-9012');
    expect(screen.getByRole('button', { name: /hide aadhaar number/i }))
      .toHaveAttribute('aria-pressed', 'true');
  });

  it('announces state changes via aria-live region', () => {
    render(<SecureDataMask {...mockProps} />);

    expect(screen.getByTestId('announce')).toHaveTextContent('Data hidden');

    userEvent.click(screen.getByRole('button'));
    expect(screen.getByTestId('announce')).toHaveTextContent('Data revealed');
  });

  it('automatically re-masks the value after 10 seconds', () => {
    render(<SecureDataMask {...mockProps} />);

    userEvent.click(screen.getByRole('button'));
    expect(screen.getByTestId('masked-value')).toHaveTextContent('1234-5678-9012');

    act(() => {
      jest.advanceTimersByTime(10_000);
    });

    expect(screen.getByTestId('masked-value')).toHaveTextContent('XXXX-XXXX-9012');
    expect(screen.queryByText('1234-5678-9012')).not.toBeInTheDocument();
  });

  it('does not re-mask before the 10 second timeout', () => {
    render(<SecureDataMask {...mockProps} />);

    userEvent.click(screen.getByRole('button'));

    act(() => {
      jest.advanceTimersByTime(9_999);
    });

    expect(screen.getByTestId('masked-value')).toHaveTextContent('1234-5678-9012');
  });

  it('hides immediately when clicking the button again', () => {
    render(<SecureDataMask {...mockProps} />);

    const button = screen.getByRole('button');
    userEvent.click(button);
    expect(screen.getByTestId('masked-value')).toHaveTextContent('1234-5678-9012');

    userEvent.click(button);
    expect(screen.getByTestId('masked-value')).toHaveTextContent('XXXX-XXXX-9012');
  });

  it('clears the timeout on unmount to prevent memory leaks', () => {
    const clearTimeoutSpy = jest.spyOn(global, 'clearTimeout');
    const { unmount } = render(<SecureDataMask {...mockProps} />);

    userEvent.click(screen.getByRole('button'));
    unmount();

    expect(clearTimeoutSpy).toHaveBeenCalled();
    clearTimeoutSpy.mockRestore();
  });
});

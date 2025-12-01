import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import SignIn from '@/components/login-form';
import { signIn } from '@/lib/auth-client';
import { useRouter } from 'next/navigation';

// Mock dependencies
jest.mock('@/lib/auth-client', () => ({
  signIn: {
    email: jest.fn(),
  },
}));

jest.mock('next/navigation', () => ({
  useRouter: jest.fn(),
}));

jest.mock('sonner', () => ({
  toast: {
    success: jest.fn(),
    error: jest.fn(),
  },
}));

describe('LoginForm Component', () => {
  const mockPush = jest.fn();
  const mockSignIn = signIn.email as jest.MockedFunction<any>;

  beforeEach(() => {
    jest.clearAllMocks();
    (useRouter as jest.Mock).mockReturnValue({
      push: mockPush,
    });
  });

  it('renders login form with all fields', () => {
    render(<SignIn />);

    expect(screen.getByLabelText(/email/i)).toBeInTheDocument();
    expect(screen.getByLabelText(/password/i)).toBeInTheDocument();
    expect(screen.getByRole('button', { name: /login/i })).toBeInTheDocument();
    expect(screen.getByLabelText(/remember me/i)).toBeInTheDocument();
  });

  it('allows user to type in email and password fields', async () => {
    const user = userEvent.setup();
    render(<SignIn />);

    const emailInput = screen.getByLabelText(/email/i) as HTMLInputElement;
    const passwordInput = screen.getByLabelText(/password/i) as HTMLInputElement;

    await user.type(emailInput, 'test@example.com');
    await user.type(passwordInput, 'password123');

    expect(emailInput.value).toBe('test@example.com');
    expect(passwordInput.value).toBe('password123');
  });

  it('toggles remember me checkbox', async () => {
    const user = userEvent.setup();
    render(<SignIn />);

    const checkbox = screen.getByLabelText(/remember me/i);
    await user.click(checkbox);

    expect(checkbox).toBeChecked();
  });

  it('has submit button', async () => {
    render(<SignIn />);

    const submitButton = screen.getByRole('button', { name: /login/i });
    expect(submitButton).toBeInTheDocument();
    expect(submitButton).toHaveAttribute('type', 'submit');
  });

  it('calls signIn with correct parameters on form submission', async () => {
    const user = userEvent.setup();
    mockSignIn.mockResolvedValue({ data: {}, error: null });

    render(<SignIn />);

    const emailInput = screen.getByLabelText(/email/i);
    const passwordInput = screen.getByLabelText(/password/i);
    const submitButton = screen.getByRole('button', { name: /login/i });

    await user.type(emailInput, 'test@example.com');
    await user.type(passwordInput, 'password123');
    await user.click(submitButton);

    await waitFor(() => {
      expect(mockSignIn).toHaveBeenCalledWith(
        expect.objectContaining({
          email: 'test@example.com',
          password: 'password123',
          rememberMe: false,
          callbackURL: '/dashboard',
        }),
        expect.any(Object)
      );
    });
  });

  it('validates empty fields', async () => {
    const user = userEvent.setup();
    render(<SignIn />);

    const submitButton = screen.getByRole('button', { name: /login/i });
    await user.click(submitButton);

    // Email and password inputs should have required attribute
    const emailInput = screen.getByLabelText(/email/i);
    expect(emailInput).toBeRequired();
  });
});

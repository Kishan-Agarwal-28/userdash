import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import SignUp from '@/components/signup-form';
import { signUp } from '@/lib/auth-client';
import { useRouter } from 'next/navigation';
import { toast } from 'sonner';

// Mock dependencies
jest.mock('@/lib/auth-client', () => ({
  signUp: {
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

describe('SignupForm Component', () => {
  const mockPush = jest.fn();
  const mockSignUp = signUp.email as jest.MockedFunction<any>;

  beforeEach(() => {
    jest.clearAllMocks();
    (useRouter as jest.Mock).mockReturnValue({
      push: mockPush,
    });
  });

  it('renders signup form with all required fields', () => {
    render(<SignUp />);

    expect(screen.getByLabelText(/first name/i)).toBeInTheDocument();
    expect(screen.getByLabelText(/last name/i)).toBeInTheDocument();
    expect(screen.getByLabelText(/^email$/i)).toBeInTheDocument();
    expect(screen.getByLabelText(/^password$/i)).toBeInTheDocument();
    expect(screen.getByLabelText(/confirm password/i)).toBeInTheDocument();
    expect(screen.getByRole('button', { name: /create an account/i })).toBeInTheDocument();
  });

  it('allows user to fill in all form fields', async () => {
    const user = userEvent.setup();
    render(<SignUp />);

    await user.type(screen.getByLabelText(/first name/i), 'John');
    await user.type(screen.getByLabelText(/last name/i), 'Doe');
    await user.type(screen.getByLabelText(/^email$/i), 'john@example.com');
    await user.type(screen.getByLabelText(/^password$/i), 'password123');
    await user.type(screen.getByLabelText(/confirm password/i), 'password123');

    expect((screen.getByLabelText(/first name/i) as HTMLInputElement).value).toBe('John');
    expect((screen.getByLabelText(/last name/i) as HTMLInputElement).value).toBe('Doe');
    expect((screen.getByLabelText(/^email$/i) as HTMLInputElement).value).toBe('john@example.com');
  });

  it('handles image upload', async () => {
    const user = userEvent.setup();
    render(<SignUp />);

    const file = new File(['dummy content'], 'test.png', { type: 'image/png' });
    const input = screen.getByLabelText(/profile image/i);

    await user.upload(input, file);

    expect(input.files?.[0]).toBe(file);
    expect(input.files?.length).toBe(1);
  });

  it('has submit button with correct text', () => {
    render(<SignUp />);

    const submitButton = screen.getByRole('button', { name: /create an account/i });
    expect(submitButton).toBeInTheDocument();
    expect(submitButton).toHaveAttribute('type', 'submit');
  });

  it('renders password confirmation field', () => {
    render(<SignUp />);
    
    expect(screen.getByLabelText(/confirm password/i)).toBeInTheDocument();
  });
});

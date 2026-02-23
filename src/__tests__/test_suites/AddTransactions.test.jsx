import { render, screen, fireEvent, waitFor, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import App from '../../components/App';
import { vi } from 'vitest';

describe('Add Transactions', () => {
  test('adds new transaction to frontend and calls POST request', async () => {
    const user = userEvent.setup();

    const initialTransactions = [
      {
        id: 1,
        date: '2019-12-01',
        description: 'Paycheck from Bob\'s Burgers',
        category: 'Income',
        amount: 1000
      }
    ];

    const newTransaction = {
      id: 2,
      date: '2023-01-01',
      description: 'New Transaction',
      category: 'Test',
      amount: 50
    };

    // Mock fetch for GET
    global.fetch = vi.fn()
      .mockImplementationOnce(() => Promise.resolve({
        json: () => Promise.resolve(initialTransactions),
        ok: true,
        status: 200
      }))
      .mockImplementationOnce(() => Promise.resolve({
        json: () => Promise.resolve(newTransaction),
        ok: true,
        status: 200
      }));

    render(<App />);

    // Wait for initial transactions to load
    await screen.findByText('Paycheck from Bob\'s Burgers');

    // Fill the form
    const dateInput = screen.getAllByDisplayValue('').find(input => input.type === 'date');
    const descriptionInput = screen.getByPlaceholderText('Description');
    const categoryInput = screen.getByPlaceholderText('Category');
    const amountInput = screen.getByPlaceholderText('Amount');
    const submitButton = screen.getByRole('button', { name: /add transaction/i });

    await user.type(dateInput, '2023-01-01');
    await user.type(descriptionInput, 'New Transaction');
    await user.type(categoryInput, 'Test');
    await user.type(amountInput, '50');

    await user.click(submitButton);

    // Check if new transaction is added
    expect(await screen.findByText('New Transaction')).toBeInTheDocument();

    // Check if POST was called
    expect(global.fetch).toHaveBeenCalledWith('http://localhost:6001/transactions', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({
        date: '2023-01-01',
        description: 'New Transaction',
        category: 'Test',
        amount: '50'
      })
    });
  });
});
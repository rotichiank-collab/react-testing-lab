import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import App from '../../components/App';

describe('Search and Sort Transactions', () => {
  test('filters transactions based on search input', async () => {
    const user = userEvent.setup();

    const mockTransactions = [
      {
        id: 1,
        date: '2019-12-01',
        description: 'Paycheck from Bob\'s Burgers',
        category: 'Income',
        amount: 1000
      },
      {
        id: 2,
        date: '2019-12-01',
        description: 'South by Southwest Quinoa Bowl at Fresh & Co',
        category: 'Food',
        amount: -10.55
      },
      {
        id: 3,
        date: '2019-12-02',
        description: 'Chipotle',
        category: 'Food',
        amount: -17.59
      }
    ];

    global.setFetchResponse(mockTransactions);

    render(<App />);

    // Wait for transactions to load
    await screen.findByText('Paycheck from Bob\'s Burgers');
    await screen.findByText('South by Southwest Quinoa Bowl at Fresh & Co');
    await screen.findByText('Chipotle');

    // Type in search
    const searchInput = screen.getByPlaceholderText('Search your Recent Transactions');
    await user.type(searchInput, 'Chipotle');

    // Check that only Chipotle is shown
    expect(screen.getByText('Chipotle')).toBeInTheDocument();
    expect(screen.queryByText('Paycheck from Bob\'s Burgers')).not.toBeInTheDocument();
    expect(screen.queryByText('South by Southwest Quinoa Bowl at Fresh & Co')).not.toBeInTheDocument();
  });

  test('sorts transactions based on sort selection', async () => {
    const user = userEvent.setup();

    const mockTransactions = [
      {
        id: 1,
        date: '2019-12-01',
        description: 'Paycheck from Bob\'s Burgers',
        category: 'Income',
        amount: 1000
      },
      {
        id: 2,
        date: '2019-12-01',
        description: 'South by Southwest Quinoa Bowl at Fresh & Co',
        category: 'Food',
        amount: -10.55
      },
      {
        id: 3,
        date: '2019-12-02',
        description: 'Chipotle',
        category: 'Food',
        amount: -17.59
      }
    ];

    global.setFetchResponse(mockTransactions);

    render(<App />);

    // Wait for transactions to load
    await screen.findByText('Paycheck from Bob\'s Burgers');

    // Select sort by description
    const sortSelect = screen.getByRole('combobox');
    await user.selectOptions(sortSelect, 'description');

    // Check the order (assuming sorted alphabetically)
    const rows = screen.getAllByRole('row');
    // First row is header, then transactions
    expect(rows[1]).toHaveTextContent('Chipotle');
    expect(rows[2]).toHaveTextContent('Paycheck from Bob\'s Burgers');
    expect(rows[3]).toHaveTextContent('South by Southwest Quinoa Bowl at Fresh & Co');
  });
});
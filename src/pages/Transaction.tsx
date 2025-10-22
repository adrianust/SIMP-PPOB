import { useEffect } from 'react';
import { Plus, Minus } from 'lucide-react';
import Layout from '../components/Layout';
import ProfileHeader from '../components/ProfileHeader';
import { useAppDispatch, useAppSelector } from '../store/hooks';
import { fetchTransactionHistory, resetTransactions } from '../store/slices/transactionSlice';

export default function Transaction() {
  const dispatch = useAppDispatch();
  const { transactions, loading, hasMore, offset } = useAppSelector((state) => state.transaction);

  useEffect(() => {
    dispatch(resetTransactions());
    dispatch(fetchTransactionHistory({ offset: 0, limit: 5 }));
  }, [dispatch]);

  const loadMore = () => {
    if (!loading && hasMore) {
      dispatch(fetchTransactionHistory({ offset, limit: 5 }));
    }
  };

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('id-ID', {
      day: 'numeric',
      month: 'long',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    });
  };

  return (
    <Layout>
      <ProfileHeader />

      <div>
        <h2 className="text-xl font-bold mb-6">Semua Transaksi</h2>

        <div className="space-y-4">
          {transactions.map((transaction) => (
            <div
              key={transaction.invoice_number}
              className="border border-gray-200 rounded-lg p-4 flex justify-between items-center"
            >
              <div className="flex-1">
                <div className="flex items-start justify-between mb-1">
                  <div className="flex items-center space-x-2">
                    {transaction.transaction_type === 'TOPUP' ? (
                      <Plus className="w-5 h-5 text-green-600" />
                    ) : (
                      <Minus className="w-5 h-5 text-red-600" />
                    )}
                    <span
                      className={`text-2xl font-bold ${
                        transaction.transaction_type === 'TOPUP' ? 'text-green-600' : 'text-red-600'
                      }`}
                    >
                      {transaction.transaction_type === 'TOPUP' ? '+' : '-'} Rp{' '}
                      {transaction.total_amount.toLocaleString('id-ID')}
                    </span>
                  </div>
                </div>
                <p className="text-xs text-gray-500">{formatDate(transaction.created_on)}</p>
              </div>
              <div className="text-right">
                <p className="text-sm text-gray-700">{transaction.description}</p>
              </div>
            </div>
          ))}

          {transactions.length === 0 && !loading && (
            <div className="text-center py-12 text-gray-500">
              <p>Maaf tidak ada history transaksi saat ini</p>
            </div>
          )}

          {hasMore && transactions.length > 0 && (
            <button
              onClick={loadMore}
              disabled={loading}
              className="w-full text-red-600 font-semibold py-3 hover:bg-red-50 rounded-lg transition-colors disabled:text-gray-400"
            >
              {loading ? 'Loading...' : 'Show more'}
            </button>
          )}
        </div>
      </div>
    </Layout>
  );
}

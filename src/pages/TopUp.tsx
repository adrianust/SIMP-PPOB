import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Layout from '../components/Layout';
import ProfileHeader from '../components/ProfileHeader';
import { useAppDispatch, useAppSelector } from '../store/hooks';
import { topUp } from '../store/slices/transactionSlice';
import { fetchBalance } from '../store/slices/transactionSlice';

export default function TopUp() {
  const navigate = useNavigate();
  const dispatch = useAppDispatch();
  const { loading, error } = useAppSelector((state) => state.transaction);

  const [amount, setAmount] = useState('');
  const [showModal, setShowModal] = useState(false);
  const [success, setSuccess] = useState(false);

  const presetAmounts = [10000, 20000, 50000, 100000, 250000, 500000];

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!amount || parseInt(amount) < 10000) {
      return;
    }
    setShowModal(true);
  };

  const handleConfirm = async () => {
    const result = await dispatch(topUp({ top_up_amount: parseInt(amount) }));
    if (topUp.fulfilled.match(result)) {
      setSuccess(true);
      dispatch(fetchBalance());
      setTimeout(() => {
        setShowModal(false);
        setSuccess(false);
        setAmount('');
        navigate('/dashboard');
      }, 2000);
    }
  };

  return (
    <Layout>
      <ProfileHeader />

      <div className="max-w-2xl">
        <div className="mb-8">
          <p className="text-sm text-gray-600 mb-2">Silahkan masukkan</p>
          <h2 className="text-2xl font-bold">Nominal Top Up</h2>
        </div>

        {error && (
          <div className="mb-4 p-3 bg-red-50 border border-red-200 text-red-700 rounded-lg text-sm">
            {error}
          </div>
        )}

        <div className="grid grid-cols-2 gap-8">
          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="relative">
              <input
                type="number"
                value={amount}
                onChange={(e) => setAmount(e.target.value)}
                placeholder="masukkan nominal Top Up"
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-red-500 focus:border-transparent"
                min="10000"
                required
              />
            </div>

            <button
              type="submit"
              disabled={loading || !amount || parseInt(amount) < 10000}
              className="w-full bg-red-600 text-white py-3 rounded-lg font-semibold hover:bg-red-700 transition-colors disabled:bg-gray-400"
            >
              Top Up
            </button>
          </form>

          <div className="grid grid-cols-3 gap-3">
            {presetAmounts.map((preset) => (
              <button
                key={preset}
                onClick={() => setAmount(preset.toString())}
                className="border border-gray-300 py-3 rounded-lg font-medium hover:border-red-500 hover:text-red-600 transition-colors text-sm"
              >
                Rp {preset.toLocaleString('id-ID')}
              </button>
            ))}
          </div>
        </div>
      </div>

      {showModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-lg p-8 max-w-md w-full mx-4 text-center">
            {!success ? (
              <>
                <div className="mb-6">
                  <div className="w-16 h-16 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-4">
                    <span className="text-3xl">💰</span>
                  </div>
                  <p className="text-sm text-gray-600 mb-2">Anda yakin untuk Top Up sebesar</p>
                  <p className="text-2xl font-bold">Rp {parseInt(amount).toLocaleString('id-ID')} ?</p>
                </div>
                <div className="space-y-3">
                  <button
                    onClick={handleConfirm}
                    disabled={loading}
                    className="w-full bg-red-600 text-white py-3 rounded-lg font-semibold hover:bg-red-700 transition-colors disabled:bg-gray-400"
                  >
                    {loading ? 'Processing...' : 'Ya, lanjutkan Top Up'}
                  </button>
                  <button
                    onClick={() => setShowModal(false)}
                    className="w-full text-red-600 py-3 rounded-lg font-semibold hover:bg-red-50 transition-colors"
                  >
                    Batalkan
                  </button>
                </div>
              </>
            ) : (
              <div>
                <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <span className="text-3xl">✓</span>
                </div>
                <p className="text-sm text-gray-600 mb-2">Top Up sebesar</p>
                <p className="text-2xl font-bold mb-2">Rp {parseInt(amount).toLocaleString('id-ID')}</p>
                <p className="text-sm text-gray-600">berhasil!</p>
              </div>
            )}
          </div>
        </div>
      )}
    </Layout>
  );
}

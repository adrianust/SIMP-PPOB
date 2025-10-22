import { useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import Layout from '../components/Layout';
import ProfileHeader from '../components/ProfileHeader';
import { useAppDispatch, useAppSelector } from '../store/hooks';
import { createTransaction } from '../store/slices/transactionSlice';
import { fetchBalance } from '../store/slices/transactionSlice';

export default function Payment() {
  const location = useLocation();
  const navigate = useNavigate();
  const dispatch = useAppDispatch();
  const { loading, error } = useAppSelector((state) => state.transaction);

  const service = location.state?.service;

  const [showModal, setShowModal] = useState(false);
  const [success, setSuccess] = useState(false);

  if (!service) {
    navigate('/dashboard');
    return null;
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setShowModal(true);
  };

  const handleConfirm = async () => {
    const result = await dispatch(createTransaction({ service_code: service.service_code }));
    if (createTransaction.fulfilled.match(result)) {
      setSuccess(true);
      dispatch(fetchBalance());
      setTimeout(() => {
        setShowModal(false);
        setSuccess(false);
        navigate('/dashboard');
      }, 2000);
    }
  };

  return (
    <Layout>
      <ProfileHeader />

      <div className="max-w-2xl">
        <div className="mb-8">
          <p className="text-sm text-gray-600 mb-2">Pembayaran</p>
          <div className="flex items-center space-x-3">
            <img src={service.service_icon} alt={service.service_name} className="w-8 h-8" />
            <h2 className="text-2xl font-bold">{service.service_name}</h2>
          </div>
        </div>

        {error && (
          <div className="mb-4 p-3 bg-red-50 border border-red-200 text-red-700 rounded-lg text-sm">
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="relative">
            <input
              type="text"
              value={`Rp ${service.service_tariff.toLocaleString('id-ID')}`}
              readOnly
              className="w-full px-4 py-3 border border-gray-300 rounded-lg bg-gray-50"
            />
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full bg-red-600 text-white py-3 rounded-lg font-semibold hover:bg-red-700 transition-colors disabled:bg-gray-400"
          >
            Bayar
          </button>
        </form>
      </div>

      {showModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-lg p-8 max-w-md w-full mx-4 text-center">
            {!success ? (
              <>
                <div className="mb-6">
                  <div className="w-16 h-16 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-4">
                    <img src={service.service_icon} alt={service.service_name} className="w-8 h-8" />
                  </div>
                  <p className="text-sm text-gray-600 mb-2">Bayar {service.service_name} sebesar</p>
                  <p className="text-2xl font-bold">Rp {service.service_tariff.toLocaleString('id-ID')} ?</p>
                </div>
                <div className="space-y-3">
                  <button
                    onClick={handleConfirm}
                    disabled={loading}
                    className="w-full bg-red-600 text-white py-3 rounded-lg font-semibold hover:bg-red-700 transition-colors disabled:bg-gray-400"
                  >
                    {loading ? 'Processing...' : 'Ya, lanjutkan Bayar'}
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
                <p className="text-sm text-gray-600 mb-2">Pembayaran {service.service_name} sebesar</p>
                <p className="text-2xl font-bold mb-2">Rp {service.service_tariff.toLocaleString('id-ID')}</p>
                <p className="text-sm text-gray-600">berhasil!</p>
              </div>
            )}
          </div>
        </div>
      )}
    </Layout>
  );
}

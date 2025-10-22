import { useEffect } from 'react';
import { User } from 'lucide-react';
import { useAppDispatch, useAppSelector } from '../store/hooks';
import { fetchProfile } from '../store/slices/profileSlice';
import { fetchBalance } from '../store/slices/transactionSlice';

export default function ProfileHeader() {
  const dispatch = useAppDispatch();
  const { first_name, last_name, profile_image } = useAppSelector((state) => state.profile);
  const { balance } = useAppSelector((state) => state.transaction);

  useEffect(() => {
    dispatch(fetchProfile());
    dispatch(fetchBalance());
  }, [dispatch]);

  return (
    <div className="grid grid-cols-2 gap-8 mb-12">
      <div>
        <div className="flex items-center space-x-4 mb-4">
          <div className="w-16 h-16 bg-gray-200 rounded-full flex items-center justify-center overflow-hidden">
            {profile_image && !profile_image.includes('null') ? (
              <img src={profile_image} alt="Profile" className="w-full h-full object-cover" />
            ) : (
              <User className="w-8 h-8 text-gray-400" />
            )}
          </div>
          <div>
            <p className="text-sm text-gray-600">Selamat datang,</p>
            <h2 className="text-2xl font-bold">{`${first_name} ${last_name}`}</h2>
          </div>
        </div>
      </div>

      <div className="bg-gradient-to-br from-red-500 to-red-700 rounded-2xl p-6 text-white">
        <p className="text-sm mb-2">Saldo anda</p>
        <h3 className="text-3xl font-bold mb-1">
          Rp {balance.toLocaleString('id-ID')}
        </h3>
      </div>
    </div>
  );
}

import { useState, useEffect, useRef } from 'react';
import { User, Mail, Edit2, X } from 'lucide-react';
import Layout from '../components/Layout';
import { useAppDispatch, useAppSelector } from '../store/hooks';
import { fetchProfile, updateProfile, updateProfileImage } from '../store/slices/profileSlice';
import { logout } from '../store/slices/authSlice';
import { useNavigate } from 'react-router-dom';

export default function Account() {
  const dispatch = useAppDispatch();
  const navigate = useNavigate();
  const { email, first_name, last_name, profile_image, loading } = useAppSelector(
    (state) => state.profile
  );

  const [isEditing, setIsEditing] = useState(false);
  const [formData, setFormData] = useState({
    first_name: '',
    last_name: '',
  });
  const fileInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    dispatch(fetchProfile());
  }, [dispatch]);

  useEffect(() => {
    setFormData({
      first_name,
      last_name,
    });
  }, [first_name, last_name]);

  const handleImageClick = () => {
    if (isEditing) {
      fileInputRef.current?.click();
    }
  };

  const handleImageChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      if (file.size > 100 * 1024) {
        alert('Ukuran file maksimal 100KB');
        return;
      }
      await dispatch(updateProfileImage(file));
      dispatch(fetchProfile());
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const result = await dispatch(updateProfile(formData));
    if (updateProfile.fulfilled.match(result)) {
      setIsEditing(false);
      dispatch(fetchProfile());
    }
  };

  const handleLogout = () => {
    dispatch(logout());
    navigate('/login');
  };

  return (
    <Layout>
      <div className="max-w-2xl mx-auto">
        <div className="text-center mb-8">
          <div className="relative inline-block mb-4">
            <div className="w-32 h-32 bg-gray-200 rounded-full flex items-center justify-center overflow-hidden">
              {profile_image && !profile_image.includes('null') ? (
                <img src={profile_image} alt="Profile" className="w-full h-full object-cover" />
              ) : (
                <User className="w-16 h-16 text-gray-400" />
              )}
            </div>
            {isEditing && (
              <button
                onClick={handleImageClick}
                className="absolute bottom-0 right-0 w-10 h-10 bg-white border-2 border-gray-300 rounded-full flex items-center justify-center hover:bg-gray-50"
              >
                <Edit2 className="w-5 h-5 text-gray-600" />
              </button>
            )}
            <input
              ref={fileInputRef}
              type="file"
              accept="image/jpeg,image/png"
              onChange={handleImageChange}
              className="hidden"
            />
          </div>
          <h2 className="text-3xl font-bold">{`${first_name} ${last_name}`}</h2>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="relative">
            <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
            <input
              type="email"
              value={email}
              readOnly
              className="w-full pl-12 pr-4 py-3 border border-gray-300 rounded-lg bg-gray-50"
            />
          </div>

          <div className="relative">
            <User className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
            <input
              type="text"
              name="first_name"
              value={formData.first_name}
              onChange={(e) => setFormData({ ...formData, first_name: e.target.value })}
              readOnly={!isEditing}
              className={`w-full pl-12 pr-4 py-3 border border-gray-300 rounded-lg ${
                !isEditing ? 'bg-gray-50' : ''
              }`}
              placeholder="nama depan"
            />
          </div>

          <div className="relative">
            <User className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
            <input
              type="text"
              name="last_name"
              value={formData.last_name}
              onChange={(e) => setFormData({ ...formData, last_name: e.target.value })}
              readOnly={!isEditing}
              className={`w-full pl-12 pr-4 py-3 border border-gray-300 rounded-lg ${
                !isEditing ? 'bg-gray-50' : ''
              }`}
              placeholder="nama belakang"
            />
          </div>

          {isEditing ? (
            <div className="space-y-3">
              <button
                type="submit"
                disabled={loading}
                className="w-full bg-red-600 text-white py-3 rounded-lg font-semibold hover:bg-red-700 transition-colors disabled:bg-gray-400"
              >
                {loading ? 'Menyimpan...' : 'Simpan'}
              </button>
              <button
                type="button"
                onClick={() => {
                  setIsEditing(false);
                  setFormData({ first_name, last_name });
                }}
                className="w-full border border-red-600 text-red-600 py-3 rounded-lg font-semibold hover:bg-red-50 transition-colors"
              >
                Batalkan
              </button>
            </div>
          ) : (
            <div className="space-y-3">
              <button
                type="button"
                onClick={() => setIsEditing(true)}
                className="w-full border border-red-600 text-red-600 py-3 rounded-lg font-semibold hover:bg-red-50 transition-colors"
              >
                Edit Profile
              </button>
              <button
                type="button"
                onClick={handleLogout}
                className="w-full bg-red-600 text-white py-3 rounded-lg font-semibold hover:bg-red-700 transition-colors"
              >
                Logout
              </button>
            </div>
          )}
        </form>
      </div>
    </Layout>
  );
}

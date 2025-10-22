import { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import Layout from '../components/Layout';
import ProfileHeader from '../components/ProfileHeader';
import { useAppDispatch, useAppSelector } from '../store/hooks';
import { fetchServices, fetchBanners } from '../store/slices/servicesSlice';

export default function Dashboard() {
  const navigate = useNavigate();
  const dispatch = useAppDispatch();
  const { services, banners } = useAppSelector((state) => state.services);

  useEffect(() => {
    dispatch(fetchServices());
    dispatch(fetchBanners());
  }, [dispatch]);

  const handleServiceClick = (service: any) => {
    navigate('/payment', { state: { service } });
  };

  return (
    <Layout>
      <ProfileHeader />

      <div className="mb-12">
        <div className="grid grid-cols-6 gap-6">
          {services.map((service) => (
            <button
              key={service.service_code}
              onClick={() => handleServiceClick(service)}
              className="flex flex-col items-center space-y-2 hover:opacity-80 transition-opacity"
            >
              <div className="w-16 h-16 rounded-lg overflow-hidden">
                <img
                  src={service.service_icon}
                  alt={service.service_name}
                  className="w-full h-full object-contain"
                />
              </div>
              <span className="text-xs text-center">{service.service_name}</span>
            </button>
          ))}
        </div>
      </div>

      <div>
        <h3 className="text-sm font-semibold mb-4">Temukan promo menarik</h3>
        <div className="flex space-x-6 overflow-x-auto pb-4">
          {banners.map((banner, index) => (
            <div key={index} className="flex-shrink-0">
              <img
                src={banner.banner_image}
                alt={banner.banner_name}
                className="w-80 h-40 object-cover rounded-lg"
              />
            </div>
          ))}
        </div>
      </div>
    </Layout>
  );
}

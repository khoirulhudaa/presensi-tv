// hooks/useTVData.ts
import { useQuery } from '@tanstack/react-query';
import axios from 'axios';

const BASE_URL_SCHOOL = 'https://be-school.kiraproject.id';

export const useSchoolProfile = (schoolId: string) => {
  return useQuery({
    queryKey: ['schoolProfile', schoolId],
    queryFn: async () => {
      const res = await axios.get(`${BASE_URL_SCHOOL}/profileSekolah`, {
        params: { schoolId },
      });
      return res.data.data;
    },
    enabled: !!schoolId,
    staleTime: 1000 * 60 * 60, // Data profil jarang berubah, simpan 1 jam
  });
};

export const useYoutubeSettings = (schoolId: string) => {
  return useQuery({
    queryKey: ['youtubeSettings', schoolId],
    queryFn: async () => {
      const res = await axios.get(`https://be-perpus.kiraproject.id/setting?schoolId=${schoolId}`);
      
      const getYoutubeId = (url: string) => {
        const regExp = /^.*(youtu.be\/|v\/|embed\/|watch\?v=|&v=)([^#&?]*).*/;
        const match = url.match(regExp);
        return match && match[2].length === 11 ? match[2] : null;
      };

      const data = res.data.data;
      return [data.urlYoutube1, data.urlYoutube2, data.urlYoutube3]
        .map(getYoutubeId)
        .filter((id): id is string => id !== null);
    },
    enabled: !!schoolId,
  });
};

export const useWeather = () => {
  return useQuery({
    queryKey: ['weather'],
    queryFn: async () => {
      const res = await axios.get('https://api.open-meteo.com/v1/forecast', {
        params: { latitude: -6.2, longitude: 106.8, current: 'temperature_2m,weather_code' },
      });
      return {
        temp: Math.round(res.data.current.temperature_2m),
        iconCode: res.data.current.weather_code,
      };
    },
    refetchInterval: 1000 * 60 * 30, // Update cuaca tiap 30 menit
  });
};
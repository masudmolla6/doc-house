import React from 'react'
import useAuth from './useAuth';
import useAxiosSecure from './useAxiosSecure';
import { useQuery } from '@tanstack/react-query';

const useMyData = () => {
      const { user } = useAuth();
      const axiosSecure = useAxiosSecure();

      const {
        data: myData,
        isLoading,
        isError,
        error,
      } = useQuery({
        queryKey: [user?.email, "myData"],
        queryFn: async () => {
          const res = await axiosSecure.get(`/users/${user.email}`);
          return res.data;
        },
        enabled: !!user?.email,
      });
  return [myData, isLoading, isError, error];
}

export default useMyData
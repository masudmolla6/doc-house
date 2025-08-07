import React from 'react'
import useAxiosPublic from './useAxiosPublic'
import { useQuery } from '@tanstack/react-query';

const useBookings = () => {
    const axiosPublic=useAxiosPublic();
    const {data:bookings=[], isLoading:loading, refetch}=useQuery({
        queryKey:["bookings"],
        queryFn:async()=>{
            const res = await axiosPublic.get("/appointment");
            return res.data;
        }
    })
    return [bookings, loading, refetch];
}

export default useBookings
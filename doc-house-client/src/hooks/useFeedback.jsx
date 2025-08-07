import React from 'react'
import useAxiosPublic from './useAxiosPublic'
import { useQuery } from '@tanstack/react-query';

const useFeedback = () => {
    const axiosPublic=useAxiosPublic();

    const {data:feedbacks=[], refetch, isLoading:loading}=useQuery({
        queryKey:["feedbacks"],
        queryFn:async()=>{
            const res = await axiosPublic.get("/feedback");
            return res.data;
        }
    })

    return [feedbacks, refetch, loading];
  
}

export default useFeedback
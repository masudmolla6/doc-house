import React from 'react'
import { Helmet } from 'react-helmet-async';
import Banner from '../Banner/Banner';
import Services from '../../Services/Services';
import Doctors from '../Doctors/Doctors';
import PatientFeedback from '../PatientFeedback/PatientFeedback';
import PatientTestimonials from '../PatientTestimonials/PatientTestimonials';

const Home = () => {
  return (
    <div>
      <Helmet>
        <title>Doc House | Home</title>
      </Helmet>
      <Banner/>
      <Services/>
      <Doctors/>
      <PatientTestimonials></PatientTestimonials>
      <PatientFeedback></PatientFeedback>
    </div>
  );
}

export default Home
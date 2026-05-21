import React from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";
import { Link } from "react-router";

const Card = ({ title, movies = [] }) => {
  return (
    <div className="text-white md:px-4">
      <h2 className="pt-10 pb-5 text-lg font-medium">{title}</h2>
      
      <Swiper slidesPerView={"auto"} spaceBetween={10} className="mySwiper">
        {movies.map((item) => (
          <SwiperSlide key={item.id} className="max-w-72">
            <Link to={`/movie/${item.id}`}>
              <img 
                src={`https://image.tmdb.org/t/p/w500/${item.backdrop_path}`}
                alt={item.title} 
                className="h-44 w-full object-cover object-center"
              />
              <p className="text-center pt-2">{item.original_title}</p>
            </Link>
          </SwiperSlide>
        ))}
      </Swiper>
    </div>
  );
};

export default Card;
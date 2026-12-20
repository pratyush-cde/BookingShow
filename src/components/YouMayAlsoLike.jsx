import React from "react";
import { useNavigate } from "react-router-dom";
import { dummyShowsData } from "../assets/assets";
import MovieCard from "./movieCard";

const YouMayAlsoLike = ({ currentMovieId }) => {
  const navigate = useNavigate();
  const movies = dummyShowsData.filter((movie) => movie._id !== currentMovieId).slice(0, 4);

  return (
    <section>
      <p className="text-lg font-medium mt-20 mb-8">You May Also Like</p>
      <div className="flex flex-wrap max-sm:justify-center gap-8">
        {movies.map((movie) => (
          <MovieCard key={movie._id} movie={movie} />
        ))}
      </div>
      <div className="flex justify-center mt-20">
        <button
          onClick={() => {
            navigate("/movies");
            window.scrollTo(0, 0);
          }}
          className="px-10 py-3 text-sm bg-primary hover:bg-primary-dull transition rounded-md font-medium cursor-pointer"
        >
          Show more
        </button>
      </div>
    </section>
  );
};

export default YouMayAlsoLike;

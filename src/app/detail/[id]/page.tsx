"use client";

import { useMovieById, useMovieCredits } from "@/hooks/useMovie";
import React from "react";
import DetailPage from "./components/DetailPage";

interface DetailProps {
  params: Promise<{ id: number }>;
}

const Detail: React.FC<DetailProps> = ({ params }) => {
  const { id: productId } = React.use(params);

  const { data: DataMovie, isLoading: loadingMovie } = useMovieById(productId);

  const {
    data: dataCredits,
    isLoading: loadingCredits,
    error,
  } = useMovieCredits(productId);

  if (loadingCredits) return <p>Loading...</p>;
  if (error) return <p>Failed to load credits.</p>;

  const topCast = dataCredits?.cast?.slice(0, 3) || [];
  const topCrew = dataCredits?.crew?.slice(0, 3) || [];

  return (
    <div>
      {loadingMovie ? (
        <>Loading Movie..</>
      ) : (
        DataMovie && (
          <DetailPage movie={DataMovie} topCast={topCast} topCrew={topCrew} />
        )
      )}
    </div>
  );
};

export default Detail;

import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { supabase } from "../lib/supabase";

export default function Hospital() {
  const { id } = useParams();

  const [hospital, setHospital] =
    useState<any>(null);
  const [reviews, setReviews] =
    useState<any[]>([]);

  const [rating, setRating] =
    useState("");

  const [comment, setComment] =
    useState("");

  useEffect(() => {
    fetchHospital();
  }, []);

  async function fetchHospital() {
    const [reviews, setReviews] =
      useState<any[]>([]);
    const { data } = await supabase
      .from("hospitals")
      .select("*")
      .eq("id", id)
      .single();

    setHospital(data);
    const { data: reviewData } =
    await supabase
    .from("reviews")
    .select("*")
    .eq("hospital_id", id);

setReviews(reviewData || []);
  }

  async function submitReview() {
    const {
      data: { user },
    } = await supabase.auth.getUser();

    if (!user) {
      alert("Login required");
      return;
    }

    const { error } =
      await supabase
        .from("reviews")
        .insert({
          hospital_id: id,
          user_id: user.id,
          rating: Number(rating),
          comment,
        });

    if (error) {
      alert(error.message);
    } else {
      alert("Review Added");
    }
  }

  if (!hospital) {
    return <p>Loading...</p>;
  }

  return (
    <div style={{ padding: "20px" }}>
      <h1>{hospital.name}</h1>

      <p>
        Address:
        {hospital.address}
      </p>

      <p>
        City:
        {hospital.city}
      </p>

      <p>
        Phone:
        {hospital.phone}
      </p>

      <p>
        Specialty:
        {hospital.specialty}
      </p>

      <p>
        {hospital.description}
      </p>

      <hr />

      <h2>Leave Review</h2>

      <input
        placeholder="Rating 1-5"
        value={rating}
        onChange={(e) =>
          setRating(e.target.value)
        }
      />

      <br />
      <br />

      <textarea
        placeholder="Comment"
        value={comment}
        onChange={(e) =>
          setComment(e.target.value)
        }
      />

      <br />
      <br />

      <button onClick={submitReview}>
        Submit Review
      </button>
      <hr />

    <h2>Reviews</h2>

     {reviews.map((review) => (
    <div key={review.id}>
    <strong>
      {review.rating} ★
    </strong>

    <p>{review.comment}</p>

    <hr />
  </div>
))}
    </div>
    
  );
}
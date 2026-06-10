import { useEffect, useState } from "react";
import { supabase } from "../lib/supabase";
import { Link } from "react-router-dom";
import Papa from "papaparse";

export default function Home() {
  const [hospitals, setHospitals] = useState<any[]>([]);
  const [search, setSearch] = useState("");

  useEffect(() => {
    fetchHospitals();
  }, []);

  async function fetchHospitals() {
    const { data } = await supabase
      .from("hospitals")
      .select("*")
      .order("created_at", {
        ascending: false,
      });

    setHospitals(data || []);
  }

  function exportCSV() {
    const csv = Papa.unparse(hospitals);

    const blob = new Blob([csv], {
      type: "text/csv;charset=utf-8;",
    });

    const url = URL.createObjectURL(blob);

    const link = document.createElement("a");

    link.href = url;

    link.download = `hospitals-${
      new Date().toISOString().split("T")[0]
    }.csv`;

    link.click();
  }

  function copyLink() {
    navigator.clipboard.writeText(
      window.location.href
    );

    alert("Link copied!");
  }

  const filtered = hospitals.filter(
    (hospital) =>
      hospital.name
        ?.toLowerCase()
        .includes(search.toLowerCase()) ||

      hospital.city
        ?.toLowerCase()
        .includes(search.toLowerCase()) ||

      hospital.specialty
        ?.toLowerCase()
        .includes(search.toLowerCase())
  );

  return (
    <div
      style={{
        padding: "20px",
        maxWidth: "900px",
        margin: "0 auto",
      }}
    >
      <h1>🏥 Carefinder</h1>

      <div>
        <a href="/login">
          <button>
            Login
          </button>
        </a>

        <a href="/admin">
          <button
            style={{
              marginLeft: "10px",
            }}
          >
            Admin Dashboard
          </button>
        </a>
      </div>

      <br />

      <input
        placeholder="Search by hospital, city or specialty..."
        value={search}
        onChange={(e) =>
          setSearch(e.target.value)
        }
        style={{
          width: "300px",
          padding: "10px",
        }}
      />

      <button
        onClick={exportCSV}
        style={{
          marginLeft: "10px",
        }}
      >
        Export CSV
      </button>

      <button
        onClick={copyLink}
        style={{
          marginLeft: "10px",
        }}
      >
        Share Search
      </button>

      <hr />

      {filtered.length === 0 ? (
        <p>
          No hospitals found.
        </p>
      ) : (
        filtered.map((hospital) => (
          <div
            key={hospital.id}
            style={{
              border: "1px solid #ddd",
              padding: "15px",
              marginBottom: "15px",
              borderRadius: "8px",
            }}
          >
            <h3>{hospital.name}</h3>

            <p>
              <strong>City:</strong>{" "}
              {hospital.city}
            </p>

            <p>
              <strong>Specialty:</strong>{" "}
              {hospital.specialty}
            </p>

            <Link
              to={`/hospital/${hospital.id}`}
            >
              View Details
            </Link>
          </div>
        ))
      )}
    </div>
  );
}
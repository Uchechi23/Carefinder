import { useState } from "react";
import { supabase } from "../lib/supabase";

export default function Admin() {
  const [name, setName] =
    useState("");

  const [address, setAddress] =
    useState("");

  const [city, setCity] =
    useState("");

  const [phone, setPhone] =
    useState("");

  const [specialty, setSpecialty] =
    useState("");

  const [description, setDescription] =
    useState("");

  async function createHospital() {
    const { error } =
      await supabase
        .from("hospitals")
        .insert({
          name,
          address,
          city,
          phone,
          specialty,
          description,
        });

    if (error) {
      alert(error.message);
    } else {
      alert("Hospital Added");
    }
  }

  return (
    <div>
      <h1>Admin Dashboard</h1>

      <input
        placeholder="Hospital Name"
        value={name}
        onChange={(e) =>
          setName(e.target.value)
        }
      />

      <br />
      <br />

      <input
        placeholder="Address"
        value={address}
        onChange={(e) =>
          setAddress(e.target.value)
        }
      />

      <br />
      <br />

      <input
        placeholder="City"
        value={city}
        onChange={(e) =>
          setCity(e.target.value)
        }
      />

      <br />
      <br />

      <input
        placeholder="Phone"
        value={phone}
        onChange={(e) =>
          setPhone(e.target.value)
        }
      />

      <br />
      <br />

      <input
        placeholder="Specialty"
        value={specialty}
        onChange={(e) =>
          setSpecialty(e.target.value)
        }
      />

      <br />
      <br />

      <textarea
        placeholder="Description"
        value={description}
        onChange={(e) =>
          setDescription(e.target.value)
        }
      />

      <br />
      <br />

      <button onClick={createHospital}>
        Add Hospital
      </button>
    </div>
  );
}
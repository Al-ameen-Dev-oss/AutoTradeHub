
import { useEffect, useState } from "react";
import { supabase } from "../../Services/supabase";

import {
  FaPlus,
  FaEdit,
  FaTrash,
  FaSearch,
} from "react-icons/fa";

import PopUp from "../../Layout/PopUp";

import "../Styles/Cars.css";

function Cars() {
  const [cars, setCars] = useState([]);
  const [search, setSearch] = useState("");

  const [showAdd, setShowAdd] = useState(false);
  const [showDelete, setShowDelete] = useState(false);

  const [editingCar, setEditingCar] = useState(null);
  const [selectedCar, setSelectedCar] = useState(null);

  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  const [carForm, setCarForm] = useState({
    name: "",
    price: "",
    video: "",
  });

  useEffect(() => {
    fetchCars();
  }, []);

  // FETCH CARS
  const fetchCars = async () => {
    setLoading(true);

    const { data, error } = await supabase
      .from("Garage")
      .select("*")
      .order("id");

    if (error) {
      console.error("Error fetching cars:", error);
      alert("Unable to load cars. Please try again.");
      setLoading(false);
      return;
    }

    setCars(data || []);
    setLoading(false);
  };

  // RESET FORM
  const resetForm = () => {
    setCarForm({
      name: "",
      price: "",
      video: "",
    });

    setEditingCar(null);
    setShowAdd(false);
  };

  // OPEN ADD FORM
  const openAddForm = () => {
    setEditingCar(null);

    setCarForm({
      name: "",
      price: "",
      video: "",
    });

    setShowAdd(true);
  };

  // OPEN EDIT FORM
  const openEditForm = (car) => {
    setEditingCar(car);

    setCarForm({
      name: car.name || "",
      price: car.price ?? "",
      video: car.video || "",
    });

    setShowAdd(true);
  };

  // VALIDATE FORM
  const validateForm = () => {
    if (!carForm.name.trim()) {
      alert("Please enter the car name.");
      return false;
    }

    if (
      carForm.price === "" ||
      !Number.isFinite(Number(carForm.price)) ||
      Number(carForm.price) < 0
    ) {
      alert("Please enter a valid car price.");
      return false;
    }

    if (!carForm.video.trim()) {
      alert("Please enter the car video URL.");
      return false;
    }

    try {
      const videoUrl = new URL(carForm.video.trim());

      if (!["http:", "https:"].includes(videoUrl.protocol)) {
        alert("Please enter a valid video URL.");
        return false;
      }
    } catch {
      alert("Please enter a valid video URL.");
      return false;
    }

    return true;
  };

  // ADD CAR
  const addCar = async () => {
    if (!validateForm()) return;

    setSaving(true);

    const { error } = await supabase
      .from("Garage")
      .insert([
        {
          name: carForm.name.trim(),
          price: Number(carForm.price),
          video: carForm.video.trim(),
        },
      ]);

    if (error) {
      console.error("Error adding car:", error);
      alert(error.message);
      setSaving(false);
      return;
    }

    await fetchCars();

    setSaving(false);
    resetForm();
  };

  // UPDATE CAR
  const updateCar = async () => {
    if (!validateForm() || !editingCar) return;

    setSaving(true);

    const { error } = await supabase
      .from("Garage")
      .update({
        name: carForm.name.trim(),
        price: Number(carForm.price),
        video: carForm.video.trim(),
      })
      .eq("id", editingCar.id);

    if (error) {
      console.error("Error updating car:", error);
      alert(error.message);
      setSaving(false);
      return;
    }

    await fetchCars();

    setSaving(false);
    resetForm();
  };

  // DELETE CAR
  const deleteCar = async () => {
    if (!selectedCar) return;

    const { error } = await supabase
      .from("Garage")
      .delete()
      .eq("id", selectedCar.id);

    if (error) {
      console.error("Error deleting car:", error);
      alert(error.message);
      return;
    }

    await fetchCars();

    setShowDelete(false);
    setSelectedCar(null);
  };

  // SEARCH FILTER
  const filteredCars = cars.filter((car) =>
    (car.name || "")
      .toLowerCase()
      .includes(search.toLowerCase().trim())
  );

  return (
    <div className="cars-page">

      {/* HEADER */}
      <div className="cars-header">
        <h1>Cars Management</h1>

        <button
          type="button"
          className="add-car-btn"
          onClick={openAddForm}
        >
          <FaPlus />
          Add Car
        </button>
      </div>

      {/* SEARCH */}
      <div className="search-box">
        <FaSearch />

        <input
          type="text"
          placeholder="Search cars..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
      </div>

      {/* CARS TABLE */}
      <div className="cars-table">
        <table>
          <thead>
            <tr>
              <th>ID</th>
              <th>Name</th>
              <th>Price</th>
              <th>Video</th>
              <th>Actions</th>
            </tr>
          </thead>

          <tbody>
            {loading ? (
              <tr>
                <td colSpan="5">Loading cars...</td>
              </tr>
            ) : filteredCars.length === 0 ? (
              <tr>
                <td colSpan="5">
                  {search
                    ? "No cars match your search."
                    : "No cars available yet."}
                </td>
              </tr>
            ) : (
              filteredCars.map((car) => (
                <tr key={car.id}>
                  <td>{car.id}</td>

                  <td>{car.name || "N/A"}</td>

                  <td>
                    ${Number(car.price || 0).toLocaleString()}
                  </td>

                  <td>
                    {car.video ? (
                      <video
                        src={car.video}
                        controls
                        preload="metadata"
                        width="120"
                      />
                    ) : (
                      "No video"
                    )}
                  </td>

                  <td>
                    <button
                      type="button"
                      className="edit-btn"
                      title="Edit car"
                      onClick={() => openEditForm(car)}
                    >
                      <FaEdit />
                    </button>

                    <button
                      type="button"
                      className="delete-btn"
                      title="Delete car"
                      onClick={() => {
                        setSelectedCar(car);
                        setShowDelete(true);
                      }}
                    >
                      <FaTrash />
                    </button>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>

      {/* ADD / EDIT CAR */}
      {showAdd && (
        <div
          className="popup"
          onClick={(e) => {
            if (e.target === e.currentTarget && !saving) {
              resetForm();
            }
          }}
        >
          <div className="popup-box">
            <h2>
              {editingCar ? "Edit Car" : "Add Car"}
            </h2>

            <input
              type="text"
              placeholder="Car Name"
              value={carForm.name}
              onChange={(e) =>
                setCarForm({
                  ...carForm,
                  name: e.target.value,
                })
              }
            />

            <input
              type="number"
              min="0"
              placeholder="Price"
              value={carForm.price}
              onChange={(e) =>
                setCarForm({
                  ...carForm,
                  price: e.target.value,
                })
              }
            />

            <input
              type="url"
              placeholder="Video URL"
              value={carForm.video}
              onChange={(e) =>
                setCarForm({
                  ...carForm,
                  video: e.target.value,
                })
              }
            />

            <div className="popup-buttons">
              <button
                type="button"
                onClick={resetForm}
                disabled={saving}
              >
                Cancel
              </button>

              <button
                type="button"
                onClick={editingCar ? updateCar : addCar}
                disabled={saving}
              >
                {saving
                  ? "Saving..."
                  : editingCar
                    ? "Update Car"
                    : "Save Car"}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* DELETE CONFIRMATION */}
      <PopUp
        open={showDelete}
        title="Delete Car"
        message={`Are you sure you want to delete ${
          selectedCar?.name || "this car"
        }? This action cannot be undone.`}
        confirmText="Delete"
        cancelText="Cancel"
        onClose={() => {
          setShowDelete(false);
          setSelectedCar(null);
        }}
        onConfirm={deleteCar}
      />

    </div>
  );
}

export default Cars;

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

  const [carForm, setCarForm] = useState({
    name: "",
    price: "",
    video: "",
  });

  useEffect(() => {
    fetchCars();
  }, []);

  const fetchCars = async () => {

    const { data, error } = await supabase
      .from("Garage")
      .select("*")
      .order("id");

    if (!error) {
      setCars(data);
    }

  };

  const addCar = async () => {

    const { error } = await supabase
      .from("Garage")
      .insert([carForm]);

    if (!error) {

      fetchCars();

      setShowAdd(false);

      setCarForm({
        name: "",
        price: "",
        video: "",
      });

    }

  };

  const updateCar = async () => {

    const { error } = await supabase
      .from("Garage")
      .update(carForm)
      .eq("id", editingCar.id);

    if (!error) {

      fetchCars();

      setShowAdd(false);

      setEditingCar(null);

    }

  };

  const deleteCar = async () => {

    const { error } = await supabase
      .from("Garage")
      .delete()
      .eq("id", selectedCar.id);

    if (!error) {

      fetchCars();

      setShowDelete(false);

    }

  };

  const filteredCars = cars.filter((car) =>
    car.name.toLowerCase().includes(search.toLowerCase())
  );
    return (
  <div className="cars-page">

    <div className="cars-header">

      <h1>Cars Management</h1>

      <button
        className="add-car-btn"
        onClick={() => {

          setEditingCar(null);

          setCarForm({
            name: "",
            price: "",
            video: "",
          });

          setShowAdd(true);

        }}
      >
        <FaPlus />
        Add Car
      </button>

    </div>

    <div className="search-box">

      <FaSearch />

      <input
        type="text"
        placeholder="Search cars..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />

    </div>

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

          {filteredCars.map((car) => (

            <tr key={car.id}>

              <td>{car.id}</td>

              <td>{car.name}</td>

              <td>${Number(car.price).toLocaleString()}</td>

              <td>

                <video
                  src={car.video}
                  width="120"
                  controls
                />

              </td>

              <td>

                <button
                  className="edit-btn"
                  onClick={() => {

                    setEditingCar(car);

                    setCarForm({
                      name: car.name,
                      price: car.price,
                      video: car.video,
                    });

                    setShowAdd(true);

                  }}
                >
                  <FaEdit />
                </button>

                <button
                  className="delete-btn"
                  onClick={() => {

                    setSelectedCar(car);

                    setShowDelete(true);

                  }}
                >
                  <FaTrash />
                </button>

              </td>

            </tr>

          ))}

        </tbody>

      </table>

    </div>

    {/* ADD / EDIT CAR */}

    {showAdd && (

      <div className="popup">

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
            type="text"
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

            <button onClick={() => setShowAdd(false)}>
              Cancel
            </button>

            <button
              onClick={
                editingCar
                  ? updateCar
                  : addCar
              }
            >
              Save
            </button>

          </div>

        </div>

      </div>

    )}

    {/* DELETE POPUP */}

    <PopUp
      open={showDelete}
      title="Delete Car"
      message="Are you sure you want to delete this car?"
      confirmText="Delete"
      cancelText="Cancel"
      onClose={() => setShowDelete(false)}
      onConfirm={deleteCar}
    />

  </div>
);

}

export default Cars;
import { useState } from "react";

const AddHotel = () => {
  const [form, setForm] = useState({
    name: "",
    category: [],
    location: "",
    rating: null,
    reviews: "",
    website: "",
    phoneNumber: "",
    checkInTime: "",
    checkOutTime: "",
    amenities: "",
    priceRange: "",
    reservationsNeeded: false,
    isParkingAvailable: false,
    isWifiAvailable: false,
    isPoolAvailable: false,
    isSpaAvailable: false,
    isRestaurantAvailable: false,
    photos: "",
  });

  const onChangeHandler = (e) => {
    const { name, type, checked, value, options } = e.target;

    if (type === "checkbox") {
      if (checked) {
        setForm((prev) => {
          return {
            ...prev,
            [name]: e.target.checked,
          };
        });
      } else {
        setForm((prev) => {
          return {
            ...prev,
            [name]: false,
          };
        });
      }
    } else if (name === "category") {
      const selectedValues = Array.from(options)
        .filter((c) => c.selected)
        .map((c) => c.value);

      setForm((prev) => {
        return {
          ...prev,
          [name]: selectedValues,
        };
      });
    } else {
      setForm((prev) => {
        return {
          ...prev,
          [name]: value,
        };
      });
    }
  };

  const formHandler = async (e) => {
    e.preventDefault();

    const correctedForm = {
        ...form, 
        reviews: form.reviews.split(",").map(r => r.trim()),
        amenities: form.amenities.split(",").map(a => a.trim()),
        photos: form.photos.split(",").map(p => p.trim())
    }

    try{

        const response = await fetch('https://hotel-api-server-hazel.vercel.app/hotel', {
            method: "POST",
            headers: {
                "Content-Type" : "application/json",
              
            },
              body: JSON.stringify(correctedForm)
        })

        const data = await response.json()

        if(!response.ok){

            console.log(data)
        }else{
            console.log("Hotel Added", data)
        }



    }catch(error){
        console.log(error)
    }
  };

  return (
    <>
      <h1>Add Hotel</h1>

      <form onSubmit={formHandler}>
        <label>Name:</label> <br />
        <input type="text" name="name" onChange={onChangeHandler} /> <br />{" "}
        <br />
        <label>Category:</label> <br /> <br />
        <select name="category" multiple onChange={onChangeHandler}>
          <option value="">Select Category</option>
          <option value="Luxury">Luxury</option>
          <option value="Budget">Budget</option>
          <option value="Mid-Range">Mid-Range</option>
          <option value="Boutique">Boutique</option>
          <option value="Resort">Resort</option>
          <option value="Other">Other</option>
        </select>{" "}
        <br /> <br />
        <label>Location:</label> <br />
        <input
          type="text"
          name="location"
          onChange={onChangeHandler}
        /> <br /> <br />
        <label>Rating:</label> <br />
        <input
          type="number"
          name="rating"
          onChange={onChangeHandler}
        /> <br /> <br />
        <label>Website:</label> <br />
        <input
          type="text"
          name="website"
          onChange={onChangeHandler}
        /> <br /> <br />
        <label>Phone Number:</label> <br />
        <input type="text" name="phoneNumber" onChange={onChangeHandler} />{" "}
        <br /> <br />
        <label>Check-In Time:</label> <br />
        <input type="text" name="checkInTime" onChange={onChangeHandler} />{" "}
        <br /> <br />
        <label>Check-Out Time:</label> <br />
        <input
          type="text"
          name="checkOutTime"
          onChange={onChangeHandler}
        />{" "}
        <br /> <br />
        <label>Amenities:</label> <br />
        <input
          type="text"
          name="amenities"
          onChange={onChangeHandler}
        /> <br /> <br />
        <label>Price Range:</label> <br /> <br />
        <select name="priceRange" onChange={onChangeHandler}>
          <option value="">Select Category</option>
          <option value="$$ (11-30)">$$ (11-30)</option>
          <option value="$$$ (31-60)">$$$ (31-60)</option>
          <option value="$$$$ (61+)">$$$$ (61+)</option>
          <option value="Other">Other</option>
        </select>{" "}
        <br /> <br />
        <label>Reservation Needed:</label> <br />
        <input
          type="checkbox"
          name="reservationsNeeded"
          onChange={onChangeHandler}
        />
        <br /> <br />
        <label>Parking Available:</label> <br />
        <input
          type="checkbox"
          name="isParkingAvailable"
          onChange={onChangeHandler}
        />
        <br /> <br />
        <label>Wi-Fi:</label> <br />
        <input
          type="checkbox"
          name="isWifiAvailable"
          onChange={onChangeHandler}
        />
        <br /> <br />
        <label>Pool:</label> <br />
        <input
          type="checkbox"
          name="isPoolAvailable"
          onChange={onChangeHandler}
        />
        <br /> <br />
        <label>SPA:</label> <br />
        <input
          type="checkbox"
          name="isSpaAvailable"
          onChange={onChangeHandler}
        />
        <br /> <br />
        <label>Restaurant:</label> <br />
        <input
          type="checkbox"
          name="isRestaurantAvailable"
          onChange={onChangeHandler}
        />
        <br /> <br />
        <label>Photos: </label> <br />
        <input type="text" name="photos" onChange={onChangeHandler} /> <br /> <br />

        <button type="submit">Submit</button>


      </form>


    </>
  );
};

export default AddHotel;

import useFetch from "../useFetch";

const HotelTitle = ({ title }) => {
  const { loading, error, data } = useFetch(
    `https://hotel-api-server-hazel.vercel.app/hotels/${title}`
  );

  console.log(data)

  return (
    <>
      {loading && <p>Loading...</p>}
      {error && <p>Error</p>}

      {data && (
        <div>
          <h1>{data[0].title}</h1>
          <p>
            <b>Loaction: </b>
            {data[0].location}
          </p>
          <p>
            <b>Rating: </b>
            {data[0].rating}
          </p>
          <p>
            <b>Price Range: </b>
            {data[0].priceRange}
          </p>
        </div>
      )}
    </>
  );
};

export default HotelTitle;

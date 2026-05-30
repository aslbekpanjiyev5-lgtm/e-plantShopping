import React from "react";
import { useDispatch } from "react-redux";
import { addItem } from "../redux/CartSlice";

const plantsArray = [
  {
    id: 1,
    name: "Snake Plant",
    price: 25,
    category: "Indoor Plants",
    image:
      "https://images.unsplash.com/photo-1545241047-6083a3684587",
  },
  {
    id: 2,
    name: "Peace Lily",
    price: 30,
    category: "Indoor Plants",
    image:
      "https://images.unsplash.com/photo-1501004318641-b39e6451bec6",
  },
  {
    id: 3,
    name: "Aloe Vera",
    price: 20,
    category: "Indoor Plants",
    image:
      "https://images.unsplash.com/photo-1512428813834-c702c7702b78",
  },
  {
    id: 4,
    name: "Cactus",
    price: 18,
    category: "Medicinal Plants",
    image:
      "https://images.unsplash.com/photo-1459411552884-841db9b3cc2a",
  },
  {
    id: 5,
    name: "Tulsi",
    price: 15,
    category: "Medicinal Plants",
    image:
      "https://images.unsplash.com/photo-1466692476868-aef1dfb1e735",
  },
  {
    id: 6,
    name: "Mint Plant",
    price: 12,
    category: "Medicinal Plants",
    image:
      "https://images.unsplash.com/photo-1471193945509-9ad0617afabf",
  },
];

function ProductList() {
  const dispatch = useDispatch();

  const handleAddToCart = (
    plant
  ) => {
    dispatch(addItem(plant));
  };

  const categories = [
    "Indoor Plants",
    "Medicinal Plants",
  ];

  return (
    <div>
      <nav
        style={{
          display: "flex",
          justifyContent:
            "space-between",
          backgroundColor: "green",
          padding: "15px",
          color: "white",
        }}
      >
        <h2>Paradise Nursery</h2>

        <div>
          <a
            href="/"
            style={{
              color: "white",
              marginRight: "15px",
            }}
          >
            Home
          </a>

          <a
            href="/cart"
            style={{
              color: "white",
            }}
          >
            Cart
          </a>
        </div>
      </nav>

      <h1>Our Plants</h1>

      {categories.map((category) => (
        <div key={category}>
          <h2>{category}</h2>

          <div
            style={{
              display: "flex",
              gap: "20px",
              flexWrap: "wrap",
              marginBottom: "30px",
            }}
          >
            {plantsArray
              .filter(
                (plant) =>
                  plant.category ===
                  category
              )
              .map((plant) => (
                <div
                  key={plant.id}
                  style={{
                    border:
                      "1px solid white",
                    padding: "15px",
                    width: "220px",
                  }}
                >
                  <img
                    src={plant.image}
                    alt={plant.name}
                    width="200"
                    height="200"
                  />

                  <h3>{plant.name}</h3>

                  <p>
                    Price: $
                    {plant.price}
                  </p>

                  <button
                    onClick={() =>
                      handleAddToCart(
                        plant
                      )
                    }
                  >
                    Add To Cart
                  </button>
                </div>
              ))}
          </div>
        </div>
      ))}
    </div>
  );
}

export default ProductList;
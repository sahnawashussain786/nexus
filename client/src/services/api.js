const API_URL = import.meta.env.VITE_API_URL || "http://localhost:5000/api";

// Bikes
export const getBikes = async () => {
  const response = await fetch(`${API_URL}/bikes`);
  if (!response.ok) throw new Error("Failed to fetch bikes");
  return response.json();
};

export const getBikeById = async (id) => {
  const response = await fetch(`${API_URL}/bikes/${id}`);
  if (!response.ok) throw new Error("Failed to fetch bike");
  return response.json();
};

// Orders
export const createOrder = async (orderData) => {
  const response = await fetch(`${API_URL}/orders`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(orderData),
  });
  if (!response.ok) throw new Error("Failed to create order");
  return response.json();
};

// Contact
export const submitContact = async (contactData) => {
  const response = await fetch(`${API_URL}/contact`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(contactData),
  });
  if (!response.ok) throw new Error("Failed to submit contact form");
  return response.json();
};

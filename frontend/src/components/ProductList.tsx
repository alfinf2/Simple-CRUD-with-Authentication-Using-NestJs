import { useEffect, useState } from "react";
import { api } from "../services/api";

export default function Dashboard() {
  const [products, setProducts] = useState([]);

  useEffect(() => {
    const fetchData = async () => {
      const token = localStorage.getItem("token");

      const res = await api.get("/products", {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      setProducts(res.data);
    };

    fetchData();
  }, []);

  return (
    <div className="p-10">
      <h1 className="text-2xl font-bold mb-5">Products</h1>

      <div className="grid gap-3">
        {products.map((item: any, i) => (
          <div key={i} className="p-4 border rounded-lg">
            {item.name}
          </div>
        ))}
      </div>
    </div>
  );
}
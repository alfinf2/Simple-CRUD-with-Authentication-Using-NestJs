import { useEffect, useState } from "react";
import { getProducts } from "../services/product";
import { Link } from "react-router-dom";

export default function Products() {
  const [data, setData] = useState<any[]>([]);

  useEffect(() => {
    const fetch = async () => {
      const token = localStorage.getItem("token") || "";
      const res = await getProducts(token);
      setData(res);
    };

    fetch();
  }, []);

  return (
    <div>
      <h1 className="text-xl font-bold mb-4">Products</h1>

      <div className="grid md:grid-cols-3 gap-4">
        {data.map((item, i) => (
          <div key={i} className="bg-white dark:bg-gray-800 p-4 rounded shadow">
            <h2 className="font-bold">{item.title}</h2>
            <Link to={`/products/${item._id}`}>
              <div className="p-4 border rounded">{item.title}</div>
            </Link>
          </div>
        ))}
      </div>
    </div>
  );
}

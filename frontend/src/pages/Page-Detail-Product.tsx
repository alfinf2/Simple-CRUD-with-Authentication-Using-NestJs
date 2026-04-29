import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { getProductById } from "../services/product";
import { Link } from "react-router-dom";

export default function ProductDetail() {
  const { id } = useParams();
  const [product, setProduct] = useState<any>(null);

  useEffect(() => {
    const fetch = async () => {
      const token = localStorage.getItem("token") || "";
      const data = await getProductById(id!, token);
      setProduct(data);
    };

    fetch();
  }, [id]);

  if (!product) return <p>Loading...</p>;

  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold">{product.title}</h1>
      <p className="text-gray-500">{product.slug}</p>
      <p className="mt-4">{product.description}</p>
      <Link to={`/products`} >
      <div className="p-4 border rounded">Kembali</div>
      </Link>
    </div>
  );
}
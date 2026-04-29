import { useEffect, useState } from "react";
import { getArticles } from "../services/article";
import { Link } from "react-router-dom";

export default function Articles() {
  const [data, setData] = useState<any[]>([]);

  useEffect(() => {
    const fetch = async () => {
      const token = localStorage.getItem("token") || "";
      const res = await getArticles(token);
      setData(res);
    };

    fetch();
  }, []);

  return (
    <div>
      <h1 className="text-xl font-bold mb-4">Articles</h1>

      <div className="space-y-3">
        {data.map((item, i) => (
          <div key={i} className="p-4 bg-white dark:bg-gray-800 rounded shadow">
            <h2 className="font-bold">{item.title}</h2>
            <p>{item.description}</p>
            <Link to={`/articles/${item._id}`}>
            <div className="p-4 border rounded">{item.title}</div>
            </Link>
          </div>
        ))}
      </div>
    </div>
  );
}
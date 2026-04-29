import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { Link } from "react-router-dom";
import { getArticleById } from "../services/article";

export default function ArticleDetail() {
  const { id } = useParams();
  const [articles, setArticle] = useState<any>(null);

  useEffect(() => {
    const fetch = async () => {
      const token = localStorage.getItem("token") || "";
      const data = await getArticleById(id!, token);
      setArticle(data);
    };

    fetch();
  }, [id]);

  if (!articles) return <p>Loading...</p>;

  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold">{articles.title} * {articles.author}</h1>
      <p className="text-gray-500">{articles.body}</p>
      <p className="mt-4">{articles.description}</p>
      <Link to={`/articles`} >
      <div className="p-4 border rounded">Kembali</div>
      </Link>
    </div>
  );
}
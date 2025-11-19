import { useEffect, useState } from "react";
import { useLoaderData, useParams } from "react-router";
import NewsCard from "../NewsCard";

const CategoryNews = () => {
  const { id } = useParams();
  const data = useLoaderData();
  const [cateGoryNews, setCateGoryNews] = useState([]);
  //console.log(data);
  useEffect(() => {
    if (id == "0") {
      setCateGoryNews(data);
      return;
    } else if (id == "1") {
      const filterNews = data.filter(
        (news) => (news.others.is_today_pick = true)
      );

      setCateGoryNews(filterNews);
    } else {
      const filterNews = data.filter((news) => news.category_id === Number(id));

      setCateGoryNews(filterNews);
    }
  }, [data, id]);

  return (
    <div className="text-center">
      <h1 className="font-bold">
        CatEgory <span className="text-red-500">{cateGoryNews.length}</span>{" "}
        News
      </h1>

      <div className="grid grid-cols-1 gap-5">
        {cateGoryNews.map((news) => (
          <NewsCard key={news.id} news={news} />
        ))}
      </div>
    </div>
  );
};

export default CategoryNews;

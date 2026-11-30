import MainPagesTitle from "../shared/components/mainPagesTitle/MainPagesTitle";
import { useParams } from "react-router";
import RelatedNewsSlider from "../features/newsDetail/components/relatedNewsSlider/RelatedNewsSlider.jsx";
import NewsDetailData from "../features/newsDetail/components/newsDetailData/NewsDetailData.jsx";
import { useState } from "react";
import { useEffect } from "react";
import useGetFromServer from "../shared/hooks/api/useGetFromServer.js";

const baseUrl = "https://fe-api.hexorix.net";

const NewsDetail = () => {
  const { id } = useParams();
  const [newsData, setNewsData] = useState({});
  const { getFromServer } = useGetFromServer(baseUrl);

  useEffect(() => {
    const getNewsDataFromServer = async () => {
      setNewsData({});
      const response = await getFromServer(`/News/${id}`);
      setNewsData(response.data?.detailsNewsDto);
    };
    getNewsDataFromServer();
  }, [id]);
  const data = [
    { name: "صفحه اصلی  > ", link: "/" },
    { name: "اخبار >", link: "/news" },
    { name: newsData.title, link: `/news/${id}` },
  ];
  return (
    <div className="bg-background flex flex-col justify-center items-center w-full">
      <MainPagesTitle navigationData={data} title={newsData.title} />
      <div className="mt-10 flex gap-10 flex-col w-full items-center">
        <div className="h-fit w-[calc(100%-90px)]">
          <NewsDetailData newsData={newsData} setNewsData={setNewsData} />
        </div>
        
        <RelatedNewsSlider />
      </div>
    </div>
  );
};

export default NewsDetail;

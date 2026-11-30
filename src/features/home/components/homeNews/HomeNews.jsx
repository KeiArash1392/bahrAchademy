import HomeNewsCard from "./components/HomeNewsCard";
import useGetFromServer from "../../../../shared/hooks/api/useGetFromServer";
import { useEffect, useState } from "react";
import Skeleton from "react-loading-skeleton";
import "react-loading-skeleton/dist/skeleton.css";
import Titl from "react-parallax-tilt";

const baseUrl = "https://fe-api.hexorix.net";

const HomeNews = () => {
  const { getFromServer } = useGetFromServer(baseUrl);
  const [response, setResponse] = useState(Array.from({ length: 6 }));
  useEffect(() => {
    const getNews = async () => {
      const response = await getFromServer("/News?RowsOfPage=6");
      setResponse(response.data?.news);
    };
    getNews();
  }, []);
  return (
    <div className="w-full h-fit flex items-center flex-col mb-30">
      <h3 className="font-Estedad-VF font-bold text-[32px] text-text3 mt-26 text-center">
        اخبار و مقالات
      </h3>
      <p className="font-Estedad-VF font-regular text-[24px] text-text6 mt-4 mb-8 text-center">
        با تازه‌ترین اخبار و مقالات برنامه‌نویسی به‌روز بمانید
      </p>
      <div className="w-[calc(100%-80px)] h-fit flex flex-wrap gap-8 justify-center">
        {response.map((news) =>
          news?.id ? (
            <HomeNewsCard key={news?.id} data={news} />
          ) : (
            <Titl
              className="w-fit"
              tiltMaxAngleX={15}
              tiltMaxAngleY={15}
              perspective={1000}
              transitionSpeed={1500}
            >
              <div style={{ width: "431px", height: "fit-content" }} className="max-[482px]:w-[90vw]">
                <Skeleton
                  count={1}
                  width="100%"
                  height={"366px"}
                  borderRadius={"20px"}
                />
              </div>
            </Titl>
          ),
        )}
      </div>
    </div>
  );
};

export default HomeNews;

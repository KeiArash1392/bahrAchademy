import Slider from "../../../../shared/components/slider/Slider.jsx";
import MainNewsCard from "../../../../shared/components/mainNewsCard/MainNewsCard.jsx"
import { useEffect, useState } from "react";
import useGetFromServer from "../../../../shared/hooks/api/useGetFromServer.js";

const baseUrl = "https://fe-api.hexorix.net";

const RelatedNewsSlider = () => {
  const [topNews, setTopNews] = useState(undefined);
  const { getFromServer } = useGetFromServer(baseUrl);

  useEffect(() => {
    const getTopNewsFromServer = async () => {
      const response = await getFromServer("/News?RowsOfPage=10");
      setTopNews(response.data?.news);
    };
    getTopNewsFromServer();
  }, []);

  return (
    <div className="w-full h-fit flex items-center flex-col mb-18">
      <Slider
        title={"اخبار مرتبط"}
        data={topNews}
        idName={"id"}
        card={(item) => <MainNewsCard data={item} />}
      />
    </div>
  );
};

export default RelatedNewsSlider;

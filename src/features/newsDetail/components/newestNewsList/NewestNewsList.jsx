import { useEffect, useState } from "react";
import useGetFromServer from "../../../../shared/hooks/api/useGetFromServer";
import LittleNewsCard from "../../../../shared/components/littleNewsCard/LittleNewsCard";
import Skeleton from "react-loading-skeleton";
import "react-loading-skeleton/dist/skeleton.css";

const baseUrl = "https://fe-api.hexorix.net";

export const NewestNewsList = () => {
  const [newestNews, setNewestNews] = useState(Array.from({ length: 6 }));
  const { getFromServer } = useGetFromServer(baseUrl);
  useEffect(() => {
    const getNewestNewsFromServer = async () => {
      const response = await getFromServer(`/News?RowsOfPage=6`);
      setNewestNews(response.data?.news);
    };
    getNewestNewsFromServer();
  }, []);
  return (
    <div className="w-full h-fit py-3 shadow-[0_2px_5px_0_#00000026] rounded-[25px] bg-surface flex justify-center items-center">
      <div className="w-[calc(100%-32px)] h-full">
        <h3 className="font-Estedad-VF font-bold text-[18px] text-text2">
          جدید ترین اخبار
        </h3>
        <div className="w-full h-fit">
          {newestNews.map((item) =>
            item?.id ? (
              <LittleNewsCard
                image={item?.currentImageAddress}
                title={item?.title}
                authorName={item?.addUserFullName}
                date={item?.updateDate}
                id={item?.id}
              />
            ) : (
              <div
                style={{
                  width: "100%",
                  height: "fit-content",
                  marginTop: "18px",
                }}
              >
                <Skeleton
                  count={1}
                  width="100%"
                  height={"108px"}
                  borderRadius={"20px"}
                />
              </div>
            ),
          )}
        </div>
      </div>
    </div>
  );
};

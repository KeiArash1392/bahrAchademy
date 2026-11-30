import { useEffect, useState } from "react";
import MainPagesTitle from "../shared/components/mainPagesTitle/MainPagesTitle";
import SortBar from "../shared/components/sortBar/SortBar";
import useGetFromServer from "../shared/hooks/api/useGetFromServer";
import PageNumberBar from "../shared/components/filter/components/PageNumberBar";
import NewsFilter from "../features/news/components/newsFilter/NewsFilter";
import NewsList from "../features/news/components/newsList/NewsList";

const baseUrl = "https://fe-api.hexorix.net";


const News = () => {
  const data = [
    { name: "صفحه اصلی  > ", link: "/" },
    { name: " اخبار", link: "/news" },
  ];

  const [normalSort, setNormalSort] = useState(true);
  const [newsCount, setNewsCount] = useState(12);
  const [newestSort, setNewestSort] = useState(null);
  const [searchText, setSearchText] = useState(null);
  const [pageNumber, setPageNumber] = useState(1);
  const [serverResponse, setServerResponse] = useState({});
  const [newsCategoryId, setNewsCategoryId] = useState(null);

  const { getFromServer } = useGetFromServer(baseUrl);

  useEffect(() => {
    const getNewsFromServer = async () => {
      const response = await getFromServer(
        `/News?${newsCount ? `RowsOfPage=${newsCount}&` : ""}${
          newestSort ? `SortingCol=LastUpdate&SortType=DESC&` : ""
        }${searchText ? `Query=${searchText}&` : ""}${
          newsCategoryId ? `NewsCategoryId=${newsCategoryId}&` : ""
        }${pageNumber ? `PageNumber=${pageNumber}` : ""}`,
      );

      setServerResponse(response.data);
    };

    getNewsFromServer();
  }, [newsCount, newestSort, searchText, newsCategoryId, pageNumber]);
  return (
    <div className="bg-background flex flex-col justify-center items-center w-full">
      <MainPagesTitle navigationData={data} title={"اخبار و مقالات"} />
      <div className="mt-10 flex gap-10 w-[calc(100%-90px)] max-[978px]:flex-col">
        <div className="min-w-71 h-fit max-[380px]:w-[calc(100vw-90px)] max-[380px]:min-w-0">
          <NewsFilter
            setSearchText={setSearchText}
            searchText={searchText}
            newsCategoryId={newsCategoryId}
            setNewsCategoryId={setNewsCategoryId}
          />
        </div>
        <div className="w-261 h-fit flex flex-col min-w-0 gap-6 max-[978px]:w-full items-center">
          <SortBar
            showSortNormal={normalSort}
            showSortOnChange={() => {
              setNormalSort(!normalSort);
            }}
            setCourseCount={setNewsCount}
            courseCount={newsCount}
            newestSort={newestSort}
            setNewestSort={setNewestSort}
          />
          <NewsList
            data={serverResponse?.news ? serverResponse?.news : undefined}
            normalSort={normalSort}
          />
          {/* change it dynamic to when I have my api!!!!! */}
          <PageNumberBar
            pageNumber={pageNumber}
            setPageNumber={setPageNumber}
            pageAmount={5}
          />
        </div>
      </div>
    </div>
  );
};

export default News;

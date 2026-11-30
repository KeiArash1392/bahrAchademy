import { useEffect, useState } from "react";
import FilterCheckBoxCard from "../../../../shared/components/filter/components/FilterCheckBoxCard";
import FilterSearchBox from "../../../../shared/components/filter/components/FilterSearchBox";
import useGetFromServer from "../../../../shared/hooks/api/useGetFromServer.js";

const baseUrl = "https://fe-api.hexorix.net";

const NewsFilter = ({
  searchText,
  setSearchText,
  newsCategoryId,
  setNewsCategoryId,
}) => {
  const { getFromServer } = useGetFromServer(baseUrl);
  const [newsCategoryList, setNewsCategoryList] = useState(Array.from({length:3}));

  useEffect(() => {
    const getNewsCategoryList = async () => {
      const response = await getFromServer("/News/GetListNewsCategory");
      setNewsCategoryList(
        response.data.map((newsCategory) => ({
          id: newsCategory.id,
          name: newsCategory.categoryName,
        })),
      );
    };
    getNewsCategoryList();
  }, []);
  return (
    <div className="flex flex-col gap-9">
      <FilterSearchBox setSearchText={setSearchText} searchText={searchText} />
      <FilterCheckBoxCard
        title={"دسته بندی ها"}
        radioName={"newsCategory"}
        setParameterId={setNewsCategoryId}
        parameter={newsCategoryList}
        parameterId={newsCategoryId}
      />
    </div>
  );
};

export default NewsFilter;

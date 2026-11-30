import searchIcon from "../assets/searchIcon.png";

const FilterSearchBox = ({ setSearchText,searchText, withOutEffect = false }) => {
  return (
    <div className={`${withOutEffect? "h-full border border-[#EAEAEA]" : "shadow-[0_2px_5px_0_#00000026] h-11.5"} w-full bg-surface rounded-[15px] flex items-center justify-between`}>
      <input
        className="outline-none font-Estedad-VF font-regular text-[16px] placeholder:text-text-muted mr-4 w-[calc(100%-16px)]"
        placeholder="جستجو ..."
        type="text"
        value={searchText}
        onChange={(e) => setSearchText(e.target.value)}
      />
      <img src={searchIcon} className="w-4 h-4 ml-4" />
    </div>
  );
};

export default FilterSearchBox;

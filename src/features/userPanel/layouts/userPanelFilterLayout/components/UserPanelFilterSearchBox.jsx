import searchIcon from "../assets/search.png";

const UserPanelFilterSearchBox = ({ searchValue, setSearchValue }) => {
  return (
    <div className="w-109.75 h-12 relative">
      <input
        type="text"
        className="w-full h-full placeholder:font-Estedad-VF placeholder:text-[16px] placeholder:text-text-muted placeholder:font-regular rounded-2xl text-text2 pr-4 bg-surface border border-[#EAEAEA] outline-none"
        placeholder="جستجو ..."
        value={searchValue}
        onChange={(e) => {
          setSearchValue(e.currentTarget.value);
        }}
      />
      <img
        className="absolute left-4 top-[calc(50%-8px)] w-4 h-4"
        src={searchIcon}
      />
    </div>
  );
};

export default UserPanelFilterSearchBox;

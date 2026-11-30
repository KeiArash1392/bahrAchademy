import { Link } from "react-router";
import newsInitialValue from "../../../assets/imageInitialValue.png"

const LittleNewsCard = ({ image, title, authorName, date, id }) => {
  const dateAndTime = new Date(date);

  const formatedDate = dateAndTime.toLocaleDateString("fa-IR", {
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
    timeZone: "UTC",
    numberingSystem: "latn",
  });
  const replaceBaseUrl = (url) => {
    if (!url) return "";
    return url.replace(
      "http://87.107.5.212:3001",
      "https://fe-api.hexorix.net",
    );
  };
  return (
    <Link to={`/news/${id}`} className="">
      <div className="w-98.25 max-[1165px]:w-71.5 max-[975px]:w-[calc(100%)] h-27 rounded-[20px] border border-[#EAEAEA] flex justify-center items-center mt-4.5 max-[425px]:h-fit">
        <div className="w-[calc(100%-15px)] h-[calc(100%-15px)] flex items-center gap-2 max-[425px]:flex-col max-[425px]:py-2.5">
          <img src={replaceBaseUrl(image) || newsInitialValue} onError={(e)=>{
            e.currentTarget.onerror = false;
            e.currentTarget.src = newsInitialValue;
          }}  className="w-23 h-23 rounded-xl" />
          <div
            className="flex-1 h-[calc(100%-10px)] flex flex-col justify-between max-[425px]:w-[calc(100%-15px)]"
            dir="rtl"
          >
            <h3 className="font-Estedad-VF font-bold text-[14px] text-text2 text-justify">
              {title}
            </h3>
            <div className="w-full h-fit flex justify-between mt-1.5 gap-1">
              <span className="font-Estedad-VF font-regular text-[12px] text-text-muted">
                {authorName}
              </span>
              <span className="font-Estedad-VF font-regular text-[12px] text-text-muted">
                {formatedDate}
              </span>
            </div>
          </div>
        </div>
      </div>
    </Link>
  );
};

export default LittleNewsCard;

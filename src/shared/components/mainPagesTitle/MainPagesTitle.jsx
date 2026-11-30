import { Link } from "react-router";
import Skeleton from "react-loading-skeleton";
import "react-loading-skeleton/dist/skeleton.css";
const MainPagesTitle = ({ navigationData, title, amount }) => {
  return (
    <div className="w-full h-fit flex justify-center items-end pt-27.5">
      <div className="flex flex-col items-center justify-center gap-5">
        <div className="flex gap-1 max-[392px]:hidden items-center">
          {navigationData.map((data) =>
            data.name ? (
              <Link
                to={data.link}
                className="font-Estedad-VF font-regular text-[14px] text-text3 text-center"
              >
                {data.name}
              </Link>
            ) : (
              <div style={{ width: "200px", height: "fit-content", marginLeft:"10px" }}>
                <Skeleton
                  count={1}
                  width="100%"
                  height={"25px"}
                  borderRadius={"20px"}
                />
              </div>
            ),
          )}
        </div>
        <div className="flex justify-center items-center gap-2.5 flex-wrap">
          {title ? (
            <h3 className="font-Estedad-VF font-bold text-[32px] text-text2 text-center">
              {title}
            </h3>
          ) : (
            <div style={{ width: "500px", height: "fit-content" }}>
              <Skeleton
                count={1}
                width="100%"
                height={"50px"}
                borderRadius={"20px"}
              />
            </div>
          )}

          {amount ? (
            <span className="font-Estedad-VF font-regular text-[16px] text-text-muted">
              ({amount} نتیجه)
            </span>
          ) : (
            ""
          )}
        </div>
      </div>
    </div>
  );
};

export default MainPagesTitle;

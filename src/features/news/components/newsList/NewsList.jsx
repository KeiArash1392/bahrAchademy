import MainNewsCard from "../../../../shared/components/mainNewsCard/MainNewsCard";
import Skeleton from "react-loading-skeleton";
import "react-loading-skeleton/dist/skeleton.css";

const NewsList = ({ data = Array.from({ length: 12 }), normalSort }) => {
  return (
    <div
      className={`${normalSort ? "gap-3" : "gap-9"} w-full flex flex-wrap justify-center items-center`}
      dir="ltr"
    >
      {data.map((card) =>
        card?.id ? (
          <MainNewsCard data={card} normalSort={normalSort} />
        ) : (
          <div style={{ width: "350px", height: "fit-content" }}>
            <Skeleton
              key={card?.id}
              count={1}
              width="100%"
              height={"434px"}
              borderRadius={"20px"}
            />
          </div>
        ),
      )}
    </div>
  );
};

export default NewsList;

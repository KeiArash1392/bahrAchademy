import FeatureList from "../features/home/components/featureList/FeatureList";
import IntroBanner from "../features/home/components/introBanner/IntroBanner";
import HomeCourseSlider from "../features/home/components/homeCourseSlider/HomeCourseSlider";
import SecondFeatureList from "../features/home/components/secondFeatureList/SecondFeatureList";
import HomeTeacherSlider from "../features/home/components/homeTeacherSlider/HomeTeacherSlider";
import SecondBanner from "../features/home/components/secondBanner/SecondBanner";
import HomeNews from "../features/home/components/homeNews/HomeNews";

const Home = () => {
  return (
    <div>
      <IntroBanner />
      <FeatureList />
      <HomeCourseSlider />
      <SecondFeatureList />
      <HomeTeacherSlider />
      <SecondBanner />
      <HomeNews />
    </div>
  );
};

export default Home;

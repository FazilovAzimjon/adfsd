import SecionBarndForPageHome from "../components1/SecionBarndForPageHome";
import Section0ForPageHome from "../components1/Section0ForPageHome";
import PromoBanner from "../components1/Section1ForPageHome";
import Section2ForPageHome from "../components1/Section2ForPageHome";
import Section3forPageHome from "../components1/Section3forPageHome";
import SectionFooterForPageHome from "../components1/SectionFooterForPageHome";
import SectionPrevForPageHome from "../components1/SectionPrevForPageHome";
import SectionProductForPageHome from "../components1/SectionProductForPAgeHome";


const PageHome = () => {
  return (
    <div>
      <Section0ForPageHome />
      <Section3forPageHome />
      <SecionBarndForPageHome/>
      <SectionProductForPageHome/>
      <PromoBanner />
      <SectionPrevForPageHome/>
      <Section2ForPageHome />
      <SectionFooterForPageHome/>
    </div>
  );
};

export default PageHome;
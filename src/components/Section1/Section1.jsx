import Navbar from "./Navbar";
import Page1Content from "./Page1Content";

const Section1 = (props) => {
  return (
    <section>
      <Navbar />
      <Page1Content user={props.user} />
    </section>
  );
};

export default Section1;

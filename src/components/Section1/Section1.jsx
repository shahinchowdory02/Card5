import Navbar from "./Navbar";
import Page1Content from "./Page1Content";

const Section1 = (props) => {
  console.log();
  return (
    <section>
      <Navbar />
      <Page1Content users={props.users} />
    </section>
  );
};

export default Section1;

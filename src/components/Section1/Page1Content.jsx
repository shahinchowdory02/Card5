import LeftContent from "../Section1/LeftContent";
import RightContent from "../Section1/RightContent";

const Page1Content = (props) => {
  return (
    <div className="flex gap-16 items-center h-[85vh]">
      <LeftContent />
      <RightContent users={props.users} />
    </div>
  );
};

export default Page1Content;

import RightCardContent from "./RightCardContent";

const RightCard = (props) => {
  return (
    <article className="relative h-full shrink-0 w-80 overflow-hidden rounded-4xl">
      {/* Image */}
      <img
        className="h-full w-full object-cover rounded-4xl"
        src={props.img}
        alt="Business team"
      />
      {/* Gradient Overlay */}
      <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/20 to-transparent" />

      {/* Card Content */}
      <RightCardContent color={props.color} id={props.id} tag={props.tag} />
    </article>
  );
};

export default RightCard;

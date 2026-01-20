import RightCardContent from "./RightCardContent";

const RightCard = () => {
  return (
    <article className="relative h-full shrink-0 w-80 overflow-hidden rounded-4xl">
      {/* Image */}
      <img
        className="h-full w-full object-cover rounded-4xl"
        src="https://plus.unsplash.com/premium_photo-1661749996118-799eff98b27d?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
        alt="Business team"
      />
      {/* Gradient Overlay */}
      <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/20 to-transparent" />

      {/* Card Content */}
      <RightCardContent />
    </article>
  );
};

export default RightCard;

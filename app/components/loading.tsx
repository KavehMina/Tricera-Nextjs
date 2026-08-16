import "@/app/styles/globals.css";

type prop = {
  isLoading: boolean;
};
const Loading = ({ isLoading }: prop) => {
  return (
    <>
      {isLoading ? (
        <div className="loader"></div>
      ) : (
        <div className="loader-filler"></div>
      )}
    </>
  );
};

export default Loading;

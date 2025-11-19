import { FaFacebook, FaInstagram, FaTwitter } from "react-icons/fa";

const FindUs = () => {
  return (
    <div>
      <h1 className="bg-base-100 font-bold">Find Us </h1>
      <div>
        <div className="join join-vertical  w-full">
          <button className="btn join-item bg-base-100 border-0 justify-start">
            <FaFacebook size={24} /> Facebook
          </button>
          <button className="btn join-item bg-base-100 border-0 justify-start">
            <FaTwitter size={24} /> Twiter
          </button>
          <button className="btn join-item bg-base-100 border-0 justify-start">
            <FaInstagram size={24} /> Instragram
          </button>
        </div>
      </div>
    </div>
  );
};

export default FindUs;

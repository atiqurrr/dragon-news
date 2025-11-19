import { format } from "date-fns";
import logo from "../../assets/logo.png";

const Header = () => {
  const date = new Date();
  return (
    <div className="flex mt-5 justify-center flex-col items-center">
      <img className="w-[400px]" src={logo} alt="" />
      <p className="text-accent">Journalism Without Fear or Favour </p>

      <p>{format(new Date(), "EEEE, MMMM, dd, yyyy")}</p>
    </div>
  );
};

export default Header;

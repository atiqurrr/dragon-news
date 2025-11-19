import classImage from "../../assets/class.png";
import plagroundImage from "../../assets/playground.png";
import swimingImage from "../../assets/swimming.png";

const QZone = () => {
  return (
    <div className="bg-base-200 p-3 ">
      <h1 className="font-bold mb-5">Qzone</h1>
      <div className="space-y-5">
        <img src={swimingImage} alt="" />
        <img src={classImage} alt="" />
        <img src={plagroundImage} alt="" />
      </div>
    </div>
  );
};

export default QZone;

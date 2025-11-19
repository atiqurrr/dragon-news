import { Suspense } from "react";
import Catecoryes from "./Catecoryes";
import FindUs from "./FindUs";
const data = (
  <>
    <span className="loading bg-green-500 loading-bars loading-xl"></span>
  </>
);

const LeftAside = () => {
  return (
    <div>
      <Suspense fallback={data}>
        <Catecoryes />
      </Suspense>

     
    </div>
  );
};

export default LeftAside;

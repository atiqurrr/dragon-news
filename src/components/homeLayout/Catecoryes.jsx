import { use } from "react";
import { NavLink } from "react-router";

const categortePromise = fetch("/categories.json").then((res) => res.json());

const Catecoryes = () => {
  const categoryes = use(categortePromise);
  return (
    <div>
      <h1 className="font-extrabold">All Categoryes {categoryes.length} </h1>

      <div className="grid grid-cols-1 mt-5 gap-3">
        {categoryes.map((category) => {
          return (
            <NavLink
              to={`/category/${category.id}`}
              className="btn bg-base-100 border-0 hover:bg-base-200 font-semibold"
              key={category.id}
            >
              {category.name}
            </NavLink>
          );
        })}
      </div>
    </div>
  );
};

export default Catecoryes;

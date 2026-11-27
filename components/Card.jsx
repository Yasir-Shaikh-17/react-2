import React from "react";

const Card = ({name, course, age, city}) => {
  return (
    <>
      <div className="card border flex flex-col w-120 rounded transition-all ease-in-out">
        <h1 className="bg-blue-300 p-2 rounded-t text-xl font-bold">{name}</h1>
        <div className="p-2 rounded-b flex flex-col gap-1">
          <div className="flex items-center gap-2">
            <p className="font-bold">Course: </p>
            <p>{course}</p>
          </div>

          <div className="flex items-center gap-2">
            <p className="font-bold">Age: </p>
            <p>{age}</p>
          </div>

          <div className="flex items-center gap-2">
            <p className="font-bold">City: </p>
            <p>{city}</p>
          </div>


        </div>
      </div>
    </>
  );
};

export default Card;

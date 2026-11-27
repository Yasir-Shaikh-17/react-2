import React from "react";
import Card from "../components/Card";

const students = [
  {
    id: 1,
    name: "Ali Khan",
    age: 18,
    course: "Web Development",
    city: "Karachi",
  },
  {
    id: 2,
    name: "Sara Ahmed",
    age: 20,
    course: "Graphic Design",
    city: "Lahore",
  },
  {
    id: 3,
    name: "Ahmed Raza",
    age: 19,
    course: "React JS",
    city: "Islamabad",
  },
  {
    id: 4,
    name: "Ayesha Malik",
    age: 21,
    course: "Web Development",
    city: "Karachi",
  },
];

const App = () => {
  return (
    <>
      <div className="flex justify-center items-center bg-blue-300 h-[15vh]">
        <h1 className="text-4xl sm:text-6xl text-blue-950 font-bold">Student Directory</h1>
      </div>

      <div className="cardContainer flex flex-wrap content-center justify-center items-center h-[85vh] gap-4 px-10 transition-all ease-in-out">
        {students.map((e, ind)=>{
          return <Card key={ind} name={e.name} course={e.course} age={e.age} city={e.city} />
        })}
      </div>
    </>
  );
};

export default App;

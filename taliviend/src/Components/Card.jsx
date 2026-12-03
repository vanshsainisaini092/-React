import React from "react";

function Card(props) {
  return (
    <div className="max-w-sm w-full p-6 rounded-xl shadow-xl bg-black border border-zinc-800 hover:border-white transition-all duration-300 hover:scale-105 group">

      <div className="relative overflow-hidden rounded-lg mb-6">
        <img
          src="https://imgs.search.brave.com/Ezne-Lu3kflBPxAUy1Kflx-ii3JMSrjSDmmV81G0gFc/rs:fit:500:0:1:0/g:ce/aHR0cHM6Ly9tZWRp/YS5nZXR0eWltYWdl/cy5jb20vaWQvMTU5/MjEzNDEyNy9waG90/by9zZW91bC1zb3V0/aC1rb3JlYS15b29u/YS1vZi1zb3V0aC1r/b3JlYW4tZ2lybC1n/cm91cC1naXJscy1n/ZW5lcmF0aW9uLWlz/LXNlZW4tYXQtdGhl/LWVzdGVlLmpwZz9z/PTYxMng2MTImdz0w/Jms9MjAmYz1ENzF2/YWQ2NXJDSExGQTRp/ZEdjOGp5WmYwRmp0/Q3p1OG9WM3ZZMjEz/UEt3PQ"
          className="object-cover w-full h-48 transition-transform duration-300 group-hover:scale-110"
        />
      </div>

      <span className="inline-block px-3 py-1 text-xs font-medium uppercase bg-white text-black rounded-full mb-3">
        {props.username}
      </span>

      <h2 className="text-xl font-bold text-white mb-2">
        Modern Design Solutions
      </h2>

      <p className="text-gray-400 text-sm mb-6">
        Discover cutting-edge design patterns and UI components.
      </p>

      <button className="px-4 py-2 bg-white text-black rounded-lg hover:bg-gray-200">
        {props.btn}
      </button>

    </div>
  );
}

export default Card;
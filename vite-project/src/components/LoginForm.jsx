import { useState } from "react";

function LoginForm() {
  const [logInData, setLogInData] = useState({
    userName: "",
    password: "",
    isEmployee: false,
    gender: "",
    country: "Egypt",
    description: "",
  });

  function handleSubmit(e) {
    e.preventDefault();
    console.log(logInData);
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="shadow-xl p-5 w-120 bg-white mt-18 max-w-full mx-auto flex flex-col gap-4 rounded-lg"
    >
      <div className="flex flex-col gap-1.5">
        <label className="text-xl font-bold cursor-pointer" htmlFor="userName">
          User Name:
        </label>
        <input
          className="p-1 text-xl border-2 border-gray-400 rounded-md"
          type="text"
          id="userName"
          value={logInData.userName}
          onChange={(e) => setLogInData({ ...logInData, userName: e.target.value })}
        />
      </div>

      <div className="flex flex-col gap-1.5">
        <label className="text-xl font-bold cursor-pointer" htmlFor="password">
          Password:
        </label>
        <input
          className="p-1 text-xl border-2 border-gray-400 rounded-md"
          type="password"
          id="password"
          value={logInData.password}
          onChange={(e) => setLogInData({ ...logInData, password: e.target.value })}
        />
      </div>

      <div className="flex items-center gap-2">
        <input
          className="w-5 h-5 cursor-pointer"
          type="checkbox"
          id="isEmployee"
          checked={logInData.isEmployee}
          onChange={(e) => setLogInData({ ...logInData, isEmployee: e.target.checked })}
        />
        <label className="text-xl font-bold cursor-pointer" htmlFor="isEmployee">
          Are you an employee?
        </label>
      </div>

      <div className="flex flex-col gap-1.5">
        <span className="text-xl font-bold">Gender:</span>
        <div className="flex items-center gap-4">
          <label className="text-lg flex items-center gap-1.5 cursor-pointer">
            <input
              type="radio"
              name="gender"
              value="Male"
              checked={logInData.gender === "Male"}
              onChange={(e) => setLogInData({ ...logInData, gender: e.target.value })}
            />
            Male
          </label>

          <label className="text-lg flex items-center gap-1.5 cursor-pointer">
            <input
              type="radio"
              name="gender"
              value="Female"
              checked={logInData.gender === "Female"}
              onChange={(e) => setLogInData({ ...logInData, gender: e.target.value })}
            />
            Female
          </label>
        </div>
      </div>

      <div className="flex flex-col gap-1.5">
        <label className="text-xl font-bold cursor-pointer" htmlFor="country">
          Country:
        </label>
        <select
          id="country"
          className="p-1 text-xl border-2 border-gray-400 rounded-md"
          value={logInData.country}
          onChange={(e) => setLogInData({ ...logInData, country: e.target.value })}
        >
          <option value="Egypt">Egypt</option>
          <option value="Italy">Italy</option>
          <option value="England">England</option>
        </select>
      </div>

      <div className="flex flex-col gap-1.5">
        <label className="text-xl font-bold cursor-pointer" htmlFor="description">
          Description:
        </label>
        <textarea
          id="description"
          rows="3"
          className="p-2 text-xl border-2 border-gray-400 rounded-md"
          value={logInData.description}
          onChange={(e) => setLogInData({ ...logInData, description: e.target.value })}
          placeholder="Write something.."
        />
      </div>

      <button className="bg-black text-white text-xl font-bold py-2 rounded cursor-pointer">
        Login
      </button>
    </form>
  );
}

export default LoginForm;

import { useEffect, useState } from "react";
import MainLayout from "../layouts/MainLayout";
import { useWorkout } from "../context/WorkoutContext";

function Profile() {
  const { workouts } = useWorkout();

  const [profile, setProfile] = useState(() => {
    const saved = localStorage.getItem("profile");

    return saved
      ? JSON.parse(saved)
      : {
          name: "",
          age: "",
          gender: "Male",
          height: "",
        };
  });

  useEffect(() => {
    localStorage.setItem("profile", JSON.stringify(profile));
  }, [profile]);

  const handleChange = (e) => {
    setProfile({
      ...profile,
      [e.target.name]: e.target.value,
    });
  };

  // Current Weight from latest workout
  const currentWeight =
    workouts.length > 0 &&
    workouts[workouts.length - 1].weight
      ? Number(workouts[workouts.length - 1].weight)
      : null;

  // BMI
  const bmi =
    profile.height && currentWeight
      ? (
          currentWeight /
          Math.pow(Number(profile.height) / 100, 2)
        ).toFixed(1)
      : null;

  let bmiStatus = "-";

  if (bmi) {
    if (bmi < 18.5) bmiStatus = "Underweight";
    else if (bmi < 25) bmiStatus = "Healthy";
    else if (bmi < 30) bmiStatus = "Overweight";
    else bmiStatus = "Obese";
  }

  // Profile Completion
  const fields = [
    profile.name,
    profile.age,
    profile.gender,
    profile.height,
  ];

  const completed = fields.filter(Boolean).length;

  const completion = Math.round(
    (completed / fields.length) * 100
  );

  return (
    <MainLayout>
      <h1 className="text-4xl font-bold text-slate-700 mb-8">
        My Profile
      </h1>

      <div className="grid grid-cols-1 xl:grid-cols-3 gap-8">

        {/* Left */}

        <div className="xl:col-span-2 bg-white rounded-2xl shadow-md p-8">

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">

            <input
              type="text"
              name="name"
              placeholder="Full Name"
              value={profile.name}
              onChange={handleChange}
              className="border rounded-lg p-3"
            />

            <input
              type="number"
              name="age"
              placeholder="Age"
              value={profile.age}
              onChange={handleChange}
              className="border rounded-lg p-3"
            />

            <select
              name="gender"
              value={profile.gender}
              onChange={handleChange}
              className="border rounded-lg p-3"
            >
              <option>Male</option>
              <option>Female</option>
            </select>

            <input
              type="number"
              name="height"
              placeholder="Height (cm)"
              value={profile.height}
              onChange={handleChange}
              className="border rounded-lg p-3"
            />

          </div>

        </div>

        {/* Right */}

        <div className="bg-white rounded-2xl shadow-md p-8">

          <div className="flex flex-col items-center">

            <div className="w-28 h-28 rounded-full bg-blue-100 flex items-center justify-center text-5xl">
              👤
            </div>

            <h2 className="text-2xl font-bold mt-4">
              {profile.name || "Your Name"}
            </h2>

            <p className="text-gray-500">
              Fitness Member
            </p>

          </div>

          <div className="mt-8">

            <h3 className="font-semibold mb-3">
              Profile Completion
            </h3>

            <div className="w-full bg-gray-200 rounded-full h-3">

              <div
                className="bg-blue-600 h-3 rounded-full transition-all duration-700"
                style={{
                  width: `${completion}%`,
                }}
              />

            </div>

            <p className="mt-2 text-sm text-gray-500">
              {completion}% Completed
            </p>

          </div>

          <div className="mt-8 space-y-4">

            <div className="flex justify-between">
              <span>BMI</span>
              <strong>{bmi || "-"}</strong>
            </div>

            <div className="flex justify-between">
              <span>Status</span>
              <strong>{bmiStatus}</strong>
            </div>

            <div className="flex justify-between">
              <span>Current Weight</span>
              <strong>
                {currentWeight
                  ? `${currentWeight} kg`
                  : "-"}
              </strong>
            </div>

            <div className="flex justify-between">
              <span>Height</span>
              <strong>
                {profile.height || "-"} cm
              </strong>
            </div>

          </div>

        </div>

      </div>

      {/* Summary */}

      <div className="bg-white rounded-2xl shadow-md p-8 mt-8">

        <h2 className="text-2xl font-semibold mb-6">
          Fitness Summary
        </h2>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">

          <div>

            <p className="text-gray-500">
              Age
            </p>

            <h3 className="text-3xl font-bold">
              {profile.age || "-"}
            </h3>

          </div>

          <div>

            <p className="text-gray-500">
              Gender
            </p>

            <h3 className="text-3xl font-bold">
              {profile.gender}
            </h3>

          </div>

          <div>

            <p className="text-gray-500">
              BMI
            </p>

            <h3 className="text-3xl font-bold">
              {bmi || "-"}
            </h3>

          </div>

          <div>

            <p className="text-gray-500">
              Fitness Status
            </p>

            <h3 className="text-2xl font-bold text-green-600">
              {bmiStatus}
            </h3>

          </div>

        </div>

      </div>

    </MainLayout>
  );
}

export default Profile;
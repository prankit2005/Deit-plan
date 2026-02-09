import React, { useState } from "react";
import { useLocation } from "react-router-dom";


const TargetForm = () => {

       const location = useLocation();
       const bodyType = new URLSearchParams(location.search).get("bodyType")

    const[ form,setForm]= useState({
        currentWeight:"",
        targetWeight:"",
        calory:"",
        food:"",

    })

    const handleChange = (e)=>{
        setForm({...form,[e.target.name]:e.target.value});
    }
    const handleSubmit = async(e) =>{
        e.preventDefult();

      try{
          const promt = `
        Generate a 7 days personalized diet and exercise plan,for below specications:
        
        Body type = ${bodyType}
        Current Weight =${form.currentWeight}
        Targeted Weight =${form.targetWeight}
        Calories per day =${form.calory}
        Food preference type=${form.food}
        Include rest days accordingly
        Return the result in json format with two keys dietPLan and ExerciePlan`


        const res = await fetch("https://generativelanguage.googleapis.com/v1beta/models/gemini-pro:generateContent?key="+import.meta.env.GEMINI_API_KEY)
      }
         catch(err){
            console.error("Error happened", err.message);
         }
    }
    return(
    <div className="min-h-screen bg-linear-to-br from-yellow-50 to-white flex justify-center items-center px-4">
     
     <div className="max-w-mdnw-full bg-white shadow-2xl rounded-xl p-8">
       
       <h1 className="text-3xl text-gray-800">Set your Fitness Target</h1>
       <form className="flex flex-col gap-5">
        <div>
            <form className="flex flex-col gap-5" onSubmit={handleSubmit}></form>
            <label className="text-gray-600 font-semibold text-md">Current Weight</label>
            <input type="number"
            className="px-4 py-2 rounded-xl border outline-none focus:ring focus-ring-blue-600 w-full"
            name="currentWeight"
            value={form.currentWeight}
            onChange={handleChange}
            required
            />
        </div>
        <div>
            <label className="text-gray-600 font-semibold text-md">Target Weight</label>
            <input type="number"
            className="px-4 py-2 rounded-xl border outline-none focus:ring focus-ring-blue-600 w-full"
            name="targetWeight"
            value={form.targetWeight}
            onChange={handleChange}
            required
            />
        </div>
        <div>
            <label className="text-gray-600 font-semibold text-md">Calories per day</label>
            <input type="number"
            className="px-4 py-2 rounded-xl  border outline-none focus:ring focus-ring-blue-600 w-full"
            name="targetWeight"
            value={form.calory}
            onChange={handleChange}
            required
            />
        </div>

        <div>
                        <label className='text-gray-600 font-semibold text-md'>Diet Type:</label>
                        <select name="food" value={form.food} className='px-4 py-2 rounded-xl mt-2 border outline-none focus:ring-blue-600 w-full'>
                            <option value="veg">Veg</option>
                            <option value="non-veg">Non-veg</option>
                        </select>
                    </div>
                    <button type="submit" className='px-4 py-5  bg-yellow-500 rounded-xl shadow-2xl font-semibold mt-2 hover:bg-yellow-600 transition-all'>

                    </button>
       </form>

     </div>

    </div>
    );
}
export default TargetForm;
import React, { useState, useEffect } from "react"
import axios from "axios";

function Main() {
    const [courses, setCourses] = useState([]); // tableau pour toutes les données
    const [error, setError] = useState("");

    useEffect(() => {
        axios.get("https://xarala.co/api/v1/course/")
            .then((response) => {
                console.log(response.data); // voir la structure exacte
                setCourses(response.data); // stocker toutes les données
            })
            .catch((err) => {
                console.error("Erreur lors de la récupération :", err);
                setError("Une erreur est survenue.");
            });
    }, []);

    return (
        <div className="pt-24 p-6">
            {/* Boutons */}
            <div className="flex gap-4 mb-6">
                <button className="rounded-2xl bg-[black] text-white px-4 py-2">Tout</button>
                <button className="rounded-2xl border px-4 py-2"> web et mobile</button>
                <button className="rounded-2xl border px-4 py-2"> IA</button>
            </div>

            {/* Affichage des erreurs */}
            {error && <p className="text-red-500">{error}</p>}

            {/* Liste des cards */}
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
    {courses.map((course) => (
        <div key={course.id} className="border rounded-lg shadow p-4">
            <img
                src={course.thumbnail|| "https://via.placeholder.com/300"}
                alt={course.title}
                className="w-full h-40 object-cover rounded"
            />
            <h2 className="text-lg font-bold mt-2">{course.title}</h2>
            <p className="text-sm text-gray-600">
                {course.description || "Aucune description disponible"}
            </p>
            <p className="flex items-center justify-between">
                0,00 Fcfa 
                <span>
                    <button className="rounded-2xl bg-[#f60] px-4 py-2 ">voir</button>
                </span>
            </p>
        </div>
    ))}
</div>

        </div>
    );
}
export default Main
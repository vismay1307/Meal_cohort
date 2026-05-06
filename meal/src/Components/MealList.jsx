import { useState, useEffect } from 'react'

const MealList = () => {
  const [meals, setMeals] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchMeals = async () => {
      try {
        const res = await fetch("https://api.freeapi.app/api/v1/public/meals");
        const data = await res.json();
        setMeals(data.data.data);
      } catch (err) {
        console.log(err);
      } finally {
        setLoading(false);
      }
    };
    fetchMeals();
  }, []);

  if (loading) {
    return (
      <div className="min-h-screen bg-[#0f0f13] p-8">
        <div className="flex items-center gap-3 mb-8">
          <div className="w-9 h-9 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center text-base">🍽</div>
          <h1 className="text-xl font-semibold text-white">Meal list</h1>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {[...Array(6)].map((_, i) => (
            <div key={i} className="bg-white/5 border border-white/8 rounded-2xl overflow-hidden animate-pulse">
              <div className="h-44 bg-white/8" />
              <div className="p-4 space-y-2">
                <div className="h-3.5 bg-white/10 rounded-full w-3/5" />
                <div className="h-3 bg-white/8 rounded-full w-full" />
                <div className="h-3 bg-white/8 rounded-full w-4/5" />
              </div>
            </div>
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#0f0f13] p-8">
      {/* Header */}
      <div className="flex items-center gap-3 mb-8">
        <div className="w-9 h-9 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center text-base">🍽</div>
        <h1 className="text-xl font-semibold text-white">Meal list</h1>
        <span className="ml-auto text-xs text-slate-500 bg-white/5 border border-white/8 rounded-full px-3 py-1">
          {meals.length} recipes
        </span>
      </div>

      {/* Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {meals.map((meal) => (
          <div
            key={meal.idMeal}
            className="group bg-white/5 border border-white/8 rounded-2xl overflow-hidden 
                       hover:border-white/20 hover:-translate-y-0.5 transition-all duration-200"
          >
            {/* Image */}
            <div className="relative overflow-hidden h-44">
              <img
                src={meal.strMealThumb}
                alt={meal.strMeal}
                className="w-full h-full object-cover group-hover:scale-[1.04] transition-transform duration-300"
              />
              {/* Badges over image */}
              <div className="absolute top-2.5 left-2.5 flex gap-1.5 flex-wrap">
                <span className="text-[11px] font-medium px-2.5 py-1 rounded-full
                                 bg-white/15 text-white border border-white/25 backdrop-blur-sm">
                  {meal.strCategory}
                </span>
                <span className="text-[11px] font-medium px-2.5 py-1 rounded-full
                                 bg-black/50 text-white/90 border border-white/15 backdrop-blur-sm">
                  {meal.strArea}
                </span>
              </div>
            </div>

            {/* Body */}
            <div className="p-4">
              <h2 className="text-white font-medium text-[15px] leading-snug mb-2">
                {meal.strMeal}
              </h2>
              <p className="text-slate-500 text-xs leading-relaxed line-clamp-3 mb-4">
                {meal.strInstructions}
              </p>

              {/* Footer */}
              {meal.strYoutube && (
                <div className="border-t border-white/5 pt-3">
                  <a
                    href={meal.strYoutube}
                    target="_blank"
                    rel="noreferrer"
                    className="flex items-center gap-2 text-xs text-indigo-400 hover:text-indigo-300 transition-colors w-fit"
                  >
                    <span className="w-5 h-5 rounded-full bg-indigo-500/15 flex items-center justify-center">
                      <svg className="w-2.5 h-2.5 fill-indigo-400 ml-px" viewBox="0 0 10 10">
                        <polygon points="3,2 8,5 3,8" />
                      </svg>
                    </span>
                    Watch recipe
                  </a>
                </div>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default MealList;

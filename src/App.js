import RecipeTable from "./components/RecipeTable";
import SearchRecipes from "./components/SearchRecipes";
import "./App.css";

function App() {
    return (
    <div className="p-4 app-container">
      <h1>🍲 Recipe Collection</h1>
      <SearchRecipes />
      <RecipeTable />
       
    </div>
  );
}

export default App;

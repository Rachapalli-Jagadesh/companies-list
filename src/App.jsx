
import { CompaniesProvider } from "./contexts/CompaniesContext";
import FilterBar from "./components/FilterBar";
import CompanyTable from "./components/CompanyTable";
import Pagination from "./components/Pagination";


export default function App() {
  return (
    <CompaniesProvider>
      <div className="p-6 max-w-5xl mx-auto">
        <h1 className="text-4xl font-bold mt-5 mb-10 text-center">Companies List</h1>
        <FilterBar />
        <CompanyTable />
        <Pagination />
      </div>
    </CompaniesProvider>
  );
}

